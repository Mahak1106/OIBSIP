import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import toast from "react-hot-toast";

import Navbar from "../components/Navbar";
import PizzaCard from "../components/PizzaCard";
import Loader from "../components/Loader";
import API from "../services/api";

function Menu() {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPizzas();
  }, []);

  const loadPizzas = async () => {
    try {
      const res = await API.get("/pizza");
      setPizzas(res.data.pizzas);
    } catch (err) {
      console.error(err);
      toast.error("Unable to load menu.");
    } finally {
      setLoading(false);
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
        <title>Menu | PizzaHub</title>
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
            🍕 Our Delicious Menu
          </h1>

          <p className="lead mt-3">
            Freshly prepared pizzas with premium ingredients.
          </p>

        </div>
      </section>

      {/* Menu */}

      <div className="container py-5">

        <div className="row">

          {pizzas.length === 0 ? (

            <div className="text-center py-5">

              <h3>No Pizzas Available</h3>

              <p className="text-muted">
                Please check back later.
              </p>

            </div>

          ) : (

            pizzas.map((pizza) => (

              <div
                className="col-lg-4 col-md-6 mb-4"
                key={pizza._id}
              >
                <PizzaCard pizza={pizza} />
              </div>

            ))

          )}

        </div>

      </div>
    </>
  );
}

export default Menu;