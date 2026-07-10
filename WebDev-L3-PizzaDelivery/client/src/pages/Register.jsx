import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import toast from "react-hot-toast";

import Navbar from "../components/Navbar";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      toast.error("Please fill all fields.");
      return;
    }

    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/register", form);

      toast.success(
  "Registration successful! Please check your email to verify your account."
);

navigate("/login");

    } catch (err) {
      console.error(err);

      toast.error(
        err.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Register | PizzaHub</title>
      </Helmet>

      <Navbar />

      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-5 col-md-7">

            <div className="card shadow-lg border-0 rounded-4">

              <div className="card-body p-5">

                <div className="text-center mb-4">

                  <h2 className="fw-bold text-danger">
                    🍕 Join PizzaHub
                  </h2>

                  <p className="text-muted">
                    Create your account and start ordering delicious pizzas.
                  </p>

                </div>

                <form onSubmit={handleSubmit}>

                  <div className="mb-3">

                    <label className="form-label">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={handleChange}
                    />

                  </div>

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
                      placeholder="Create a password"
                      value={form.password}
                      onChange={handleChange}
                    />

                  </div>

                  <button
                    type="submit"
                    className="btn btn-danger btn-lg w-100"
                    disabled={loading}
                  >
                    {loading
                      ? "Creating Account..."
                      : "Create Account"}
                  </button>

                </form>

                <p className="text-center mt-4 mb-0">

                  Already have an account?{" "}

                  <Link
                    to="/login"
                    className="text-danger fw-semibold text-decoration-none"
                  >
                    Login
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

export default Register;