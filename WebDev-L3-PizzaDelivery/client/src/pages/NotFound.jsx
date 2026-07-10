import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function NotFound() {
  return (
    <>
      <Navbar />

      <div
        className="container text-center"
        style={{ minHeight: "80vh", paddingTop: "100px" }}
      >
        <h1
          className="display-1 fw-bold text-danger"
        >
          404
        </h1>

        <h2 className="mb-3">
          Page Not Found
        </h2>

        <p className="text-muted mb-4">
          The page you are looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="btn btn-danger btn-lg"
        >
          🏠 Back to Home
        </Link>
      </div>
    </>
  );
}

export default NotFound;