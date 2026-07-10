import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      toast.error("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/login", {
  ...form,
  role: "user",
});
      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
  "user",
  JSON.stringify(res.data.user)
);

      toast.success("Login Successful!");

      navigate("/");

    } catch (err) {
      console.error(err);

      toast.error(
        err.response?.data?.message || "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Login | PizzaHub</title>
      </Helmet>

      <Navbar />

      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-5 col-md-7">

            <div className="card shadow-lg border-0 rounded-4">

              <div className="card-body p-5">

                <div className="text-center mb-4">

                  <h2 className="fw-bold text-danger">
                    Welcome Back 🍕
                  </h2>

                  <p className="text-muted">
                    Login to continue ordering your favourite pizzas.
                  </p>

                </div>

                <form onSubmit={handleLogin}>

                  <div className="mb-3">

                    <label className="form-label">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Enter your email"
                      value={form.email}
                      onChange={handleChange}
                    />

                  </div>

                  <div className="mb-4">

                    <label className="form-label">
                      Password
                    </label>

                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Enter your password"
                      value={form.password}
                      onChange={handleChange}
                    />
                       <div className="text-end mb-3">
  <Link
    to="/forgot-password"
    className="text-danger text-decoration-none"
  >
    Forgot Password?
  </Link>
</div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-danger btn-lg w-100"
                    disabled={loading}
                  >
                    {loading ? "Logging In..." : "Login"}
                  </button>

                </form>

                <p className="text-center mt-4 mb-0">

                  Don't have an account?{" "}

                  <Link
                    to="/register"
                    className="text-danger fw-semibold text-decoration-none"
                  >
                    Register
                  </Link>

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Login;