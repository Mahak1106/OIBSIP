import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import API from "../services/api";
import toast from "react-hot-toast";

function Profile() {
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await API.get("/auth/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setForm({
        name: res.data.user.name,
        email: res.data.user.email,
      });
    } catch (err) {
      console.error(err);
      toast.error("Unable to load profile.");
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async () => {
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Please fill all fields.");
      return;
    }

    try {
      await API.put(
        "/auth/profile",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Unable to update profile.");
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <Loader />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>My Profile | PizzaHub</title>
      </Helmet>

      <Navbar />

      {/* Hero */}

      <section
        className="text-white py-5"
        style={{
          background: "linear-gradient(135deg,#E63946,#B5172F)",
        }}
      >
        <div className="container text-center">

          <h1 className="display-5 fw-bold">
            👤 My Profile
          </h1>

          <p className="lead">
            Manage your PizzaHub account details.
          </p>

        </div>
      </section>

      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-6">

            <div className="card shadow-lg border-0 rounded-4">

              <div className="card-body p-5">

                <div className="text-center mb-4">

                  <img
                    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    alt="Profile"
                    width="120"
                    className="mb-3"
                  />

                  <h3 className="fw-bold">
                    Welcome Back!
                  </h3>

                </div>

                <div className="mb-3">

                  <label className="form-label fw-semibold">
                    Full Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                  />

                </div>

                <div className="mb-4">

                  <label className="form-label fw-semibold">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    value={form.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value,
                      })
                    }
                  />

                </div>

                <button
                  className="btn btn-danger btn-lg w-100"
                  onClick={updateProfile}
                >
                  💾 Save Changes
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Profile;