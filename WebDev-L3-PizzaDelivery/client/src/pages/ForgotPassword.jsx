import { useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import toast from "react-hot-toast";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/forgot-password", {
        email,
      });

      toast.success(res.data.message);

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Unable to send email"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-5">

            <div className="card shadow p-5">

              <h2 className="text-center mb-4">
                Forgot Password
              </h2>

              <p className="text-center text-muted">
                Enter your registered email address.
              </p>

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Email Address"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />

              <button
                className="btn btn-danger"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading
                  ? "Sending..."
                  : "Send Reset Link"}
              </button>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default ForgotPassword;