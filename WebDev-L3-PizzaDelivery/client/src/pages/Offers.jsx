import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Offers() {
  const offers = [
    {
      title: "🎉 Flat 30% OFF",
      description: "Get 30% OFF on your first order.",
      code: "PIZZA30",
      color: "danger",
    },
    {
      title: "🍕 Buy 1 Get 1 Free",
      description: "Available every Friday on selected pizzas.",
      code: "BOGO",
      color: "warning",
    },
    {
      title: "🚚 Free Delivery",
      description: "Enjoy free delivery on orders above ₹699.",
      code: "FREEDEL",
      color: "success",
    },
    {
      title: "🥤 Free Soft Drink",
      description: "Get a complimentary soft drink on orders above ₹999.",
      code: "DRINKFREE",
      color: "primary",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Offers | PizzaHub</title>
      </Helmet>

      <Navbar />

      {/* Hero */}

      <section
        className="text-white py-5"
        style={{
          background:
            "linear-gradient(135deg,#E63946,#B5172F)",
        }}
      >
        <div className="container text-center">

          <h1 className="display-4 fw-bold">
            🎁 Exclusive Offers
          </h1>

          <p className="lead mt-3">
            Save more on every delicious order.
          </p>

        </div>
      </section>

      {/* Offers */}

      <div className="container py-5">

        <div className="row">

          {offers.map((offer, index) => (

            <div
              key={index}
              className="col-lg-3 col-md-6 mb-4"
            >

              <div className="card shadow-lg border-0 h-100">

                <div className="card-body text-center p-4">

                  <h3 className="mb-3">
                    {offer.title}
                  </h3>

                  <p className="text-muted">
                    {offer.description}
                  </p>

                  <span
                    className={`badge bg-${offer.color} fs-6 px-3 py-2`}
                  >
                    {offer.code}
                  </span>

                  <Link
                    to="/menu"
                    className="btn btn-danger w-100 mt-4"
                  >
                    Order Now
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* Extra Banner */}

        <div className="alert alert-warning text-center mt-4 shadow-sm">

          ⏳ Hurry! These offers are valid for a limited time only.

        </div>

      </div>
    </>
  );
}

export default Offers;