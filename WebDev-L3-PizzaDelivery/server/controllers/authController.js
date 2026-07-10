const User = require("../models/User");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const transporter = require("../config/mail");

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// ====================== REGISTER ======================
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const user = await User.create({
      name,
      email,
      password,
    });
    // Generate Email Verification Token
const verificationToken = crypto
  .randomBytes(32)
  .toString("hex");

user.emailVerificationToken = crypto
  .createHash("sha256")
  .update(verificationToken)
  .digest("hex");

await user.save();

const verifyURL =
  `${process.env.CLIENT_URL}/verify-email/${verificationToken}`;

await transporter.sendMail({
  from: process.env.EMAIL_USER,
  to: user.email,
  subject: "Verify Your PizzaHub Account",
  html: `
      <h2>Welcome to PizzaHub 🍕</h2>

      <p>Thank you for registering.</p>

      <p>Please click below to verify your email.</p>

      <a href="${verifyURL}">
        Verify Email
      </a>
  `,
});
res.status(201).json({
  success: true,
  message: "Registration successful. Please verify your email before logging in.",
});

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ====================== LOGIN ======================
exports.loginUser = async (req, res) => {
  try {
    const {
  email,
  password,
  role,
} = req.body;

    const user = await User.findOne({ email });
    if (!user) {
  return res.status(401).json({
    success: false,
    message: "Invalid Credentials",
  });
}

if (!user.isVerified) {
  return res.status(401).json({
    success: false,
    message: "Please verify your email first.",
  });
}

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials",
      });
    }
    // Restrict Admin Login
if (role === "admin" && user.role !== "admin") {
  return res.status(403).json({
    success: false,
    message: "Only admins can login here.",
  });
}

// Prevent Admin from using User Login
if (role === "user" && user.role === "admin") {
  return res.status(403).json({
    success: false,
    message: "Please login from Admin Login.",
  });
}

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ====================== FORGOT PASSWORD ======================
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    user.resetPasswordToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

    await user.save();

    const resetURL = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: "PizzaHub Password Reset",
      html: `
        <h2>PizzaHub Password Reset</h2>

        <p>You requested a password reset.</p>

        <p>
          <a href="${resetURL}">
            Click here to reset your password
          </a>
        </p>

        <p>This link expires in 15 minutes.</p>
      `,
    });

    console.log("Email sent:", info.response);

    res.status(200).json({
      success: true,
      message: "Password reset email sent.",
    });
  } catch (error) {
    console.error("Forgot Password Error:");
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ====================== RESET PASSWORD ======================
exports.resetPassword = async (req, res) => {
  try {
    const hashedToken = crypto
      .createHash("sha256")
      .update(req.params.token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: {
        $gt: Date.now(),
      },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired token.",
      });
    }

    user.password = req.body.password;

    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Password reset successful.",
    });
  } catch (error) {
    console.error("Reset Password Error:");
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ====================== GET PROFILE ======================
exports.getProfile = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ====================== VERIFY EMAIL ======================
exports.verifyEmail = async (req, res) => {
  console.log("Verify route hit");
  try {

    const hashedToken = crypto
      .createHash("sha256")
      .update(req.params.token)
      .digest("hex");

    console.log("Token received:", req.params.token);
console.log("Hashed token:", hashedToken);

const user = await User.findOne({
  emailVerificationToken: hashedToken,
});

console.log("User found:", user);

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired verification link.",
      });
    }

    user.isVerified = true;
    user.emailVerificationToken = undefined;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Email verified successfully. You can now log in.",
    });

  } catch (error) {
    console.error("Verify Email Error:");
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// ====================== UPDATE PROFILE ======================
exports.updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    req.user.name = name || req.user.name;
    req.user.email = email || req.user.email;

    await req.user.save();

    res.status(200).json({
      success: true,
      message: "Profile Updated Successfully",
      user: req.user,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
console.log({
  verifyEmail: typeof exports.verifyEmail,
});