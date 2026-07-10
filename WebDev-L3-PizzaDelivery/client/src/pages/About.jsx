import Navbar from "../components/Navbar";
import { Helmet } from "react-helmet";
import { FaPizzaSlice, FaTruck, FaLeaf, FaUsers } from "react-icons/fa";

function About() {
  return (
    <>
      <Helmet>
        <title>About | PizzaHub</title>
      </Helmet>

      <Navbar />

      {/* Hero Section */}

      <section
        className="text-white py-5"
        style={{
          background: "linear-gradient(135deg,#E63946,#B5172F)",
        }}
      >
        <div className="container text-center">

          <h1 className="display-4 fw-bold">
            About PizzaHub
          </h1>

          <p className="lead mt-3">
            Serving happiness, one delicious pizza at a time.
          </p>

        </div>
      </section>

      {/* About Content */}

      <section className="container py-5">

        <div className="row align-items-center gy-4">

          <div className="col-lg-6">

            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900"
              className="img-fluid rounded-4 shadow-lg"
              alt="Pizza"
            />

          </div>

          <div className="col-lg-6">

            <h2 className="fw-bold mb-3">
              Our Story
            </h2>

            <p className="text-muted">
              PizzaHub is a modern MERN Stack based pizza delivery platform
              built to provide customers with a fast, secure and seamless
              online food ordering experience.
            </p>

            <p className="text-muted">
              We believe every pizza should be prepared with fresh ingredients,
              premium cheese and authentic recipes to deliver the perfect taste.
            </p>

          </div>

        </div>

      </section>

      {/* Features */}

      <section className="bg-light py-5">

        <div className="container">

          <h2 className="text-center fw-bold mb-5">
            Why Choose PizzaHub?
          </h2>

          <div className="row">

            <div className="col-md-3 mb-4">

              <div className="card shadow border-0 h-100 text-center p-4">

                <FaPizzaSlice
                  className="mx-auto text-danger mb-3"
                  size={40}
                />

                <h5>Fresh Pizza</h5>

                <p className="text-muted">
                  Freshly baked pizzas using premium ingredients.
                </p>

              </div>

            </div>

            <div className="col-md-3 mb-4">

              <div className="card shadow border-0 h-100 text-center p-4">

                <FaTruck
                  className="mx-auto text-danger mb-3"
                  size={40}
                />

                <h5>Fast Delivery</h5>

                <p className="text-muted">
                  Delivered hot & fresh within 30 minutes.
                </p>

              </div>

            </div>

            <div className="col-md-3 mb-4">

              <div className="card shadow border-0 h-100 text-center p-4">

                <FaLeaf
                  className="mx-auto text-danger mb-3"
                  size={40}
                />

                <h5>Fresh Ingredients</h5>

                <p className="text-muted">
                  Only premium vegetables, cheese and sauces.
                </p>

              </div>

            </div>

            <div className="col-md-3 mb-4">

              <div className="card shadow border-0 h-100 text-center p-4">

                <FaUsers
                  className="mx-auto text-danger mb-3"
                  size={40}
                />

                <h5>Happy Customers</h5>

                <p className="text-muted">
                  Trusted by thousands of pizza lovers.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Statistics */}

      <section className="container py-5">

        <div className="row text-center">

          <div className="col-md-3 mb-4">

            <h2 className="text-danger fw-bold">
              10K+
            </h2>

            <p>Happy Customers</p>

          </div>

          <div className="col-md-3 mb-4">

            <h2 className="text-danger fw-bold">
              50+
            </h2>

            <p>Pizza Varieties</p>

          </div>

          <div className="col-md-3 mb-4">

            <h2 className="text-danger fw-bold">
              30 Min
            </h2>

            <p>Average Delivery</p>

          </div>

          <div className="col-md-3 mb-4">

            <h2 className="text-danger fw-bold">
              4.9★
            </h2>

            <p>Customer Rating</p>

          </div>

        </div>

      </section>
    </>
  );
}

export default About;