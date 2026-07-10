import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";
import toast from "react-hot-toast";

function ResetPassword() {

  const { token } = useParams();

  const navigate = useNavigate();

  const [password, setPassword] = useState("");

  const handleReset = async () => {

    try {

      const res = await API.post(
        `/auth/reset-password/${token}`,
        {
          password,
        }
      );

      toast.success(res.data.message);

      navigate("/login");

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Unable to reset password"
      );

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
                Reset Password
              </h2>

              <input
                type="password"
                className="form-control mb-3"
                placeholder="New Password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />

              <button
                className="btn btn-danger"
                onClick={handleReset}
              >
                Reset Password
              </button>

            </div>

          </div>

        </div>

      </div>

    </>
  );
}

export default ResetPassword;