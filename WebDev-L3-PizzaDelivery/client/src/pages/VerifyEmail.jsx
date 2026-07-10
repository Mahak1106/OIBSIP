import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";
import toast from "react-hot-toast";

function VerifyEmail() {
  const { token } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    verifyUser();
  }, []);

  const verifyUser = async () => {
    try {
      const res = await API.get(`/auth/verify-email/${token}`);

      toast.success(res.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        "Verification Failed"
      );

    }
  };

  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="row justify-content-center">

          <div className="col-lg-6">

            <div className="card shadow p-5 text-center">

              <h2 className="text-success">
                📧 Verifying Email...
              </h2>

              <p className="mt-3">
                Please wait while we verify your account.
              </p>

            </div>

          </div>

        </div>

      </div>

    </>
  );
}

export default VerifyEmail;