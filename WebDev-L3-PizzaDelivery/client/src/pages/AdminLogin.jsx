import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet";

function AdminLogin() {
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

    try {
      setLoading(true);

        const res = await API.post("/auth/login", {
  ...form,
  role: "admin",
});
      if (res.data.user.role !== "admin") {
        toast.error("Access Denied. Admin only.");
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      toast.success("Admin Login Successful");

      navigate("/admin/dashboard");

    } catch (err) {
      toast.error(
        err.response?.data?.message ||
        "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Admin Login | PizzaHub</title>
      </Helmet>

      <Navbar />

      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-md-5">

            <div className="card shadow-lg p-5">

              <h2 className="text-center text-danger mb-4">
                👨‍💼 Admin Login
              </h2>

              <form onSubmit={handleLogin}>

                <input
                  type="email"
                  name="email"
                  className="form-control mb-3"
                  placeholder="Admin Email"
                  onChange={handleChange}
                />

                <input
                  type="password"
                  name="password"
                  className="form-control mb-4"
                  placeholder="Password"
                  onChange={handleChange}
                />

                <button
                  className="btn btn-danger w-100"
                  disabled={loading}
                >
                  {loading
                    ? "Logging in..."
                    : "Login as Admin"}
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default AdminLogin;