import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      style={{
        background: "linear-gradient(135deg,#E63946,#B5172F)",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        color: "white",
      }}
    >
      <div className="container">

        <div className="row align-items-center gy-5">

          {/* Left Content */}

          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <span className="badge bg-warning text-dark fs-6 mb-3 px-3 py-2">
              🔥 Hot & Fresh Every Day
            </span>

            <h1 className="display-3 fw-bold hero-title">
              Delicious Pizza
              <br />
              Delivered{" "}
              <span className="text-warning">
                Fast
              </span>
            </h1>

            <p className="lead mt-4">
              Enjoy authentic Italian pizzas prepared using
              fresh ingredients, premium cheese and
              delivered within <strong>30 minutes</strong>.
            </p>

            {/* Trust Indicators */}

            <div className="d-flex flex-wrap gap-3 my-4">

              <span className="badge bg-light text-dark p-2">
                ⭐ 4.9 Rating
              </span>

              <span className="badge bg-light text-dark p-2">
                🚚 30 Min Delivery
              </span>

              <span className="badge bg-light text-dark p-2">
                👨‍🍳 Freshly Prepared
              </span>

            </div>

            {/* Buttons */}

            <div className="d-flex flex-wrap gap-3">

              <Link
                to="/menu"
                className="btn btn-warning btn-lg"
              >
                🍕 Order Now
              </Link>

              <Link
                to="/offers"
                className="btn btn-outline-light btn-lg"
              >
                🎁 View Offers
              </Link>

            </div>

          </motion.div>

          {/* Right Image */}

          <motion.div
            className="col-lg-6 text-center"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900"
              alt="Delicious Pizza"
              className="img-fluid"
              style={{
                maxHeight: "500px",
                borderRadius: "50%",
                objectFit: "cover",
                boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
              }}
            />

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Hero;