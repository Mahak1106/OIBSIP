import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchSection from "../components/SearchSection";
import CategorySection from "../components/CategorySection";
import PizzaCard from "../components/PizzaCard";
import API from "../services/api";

function Home() {
  const [pizzas, setPizzas] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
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
      toast.error("Unable to load pizzas.");
    } finally {
      setLoading(false);
    }
  };

  const filteredPizzas = pizzas.filter((pizza) => {
    const searchMatch = pizza.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      category === "All" || pizza.category === category;

    return searchMatch && categoryMatch;
  });

  // Loading Screen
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
        <title>PizzaHub | Home</title>
        <meta
          name="description"
          content="Order delicious pizzas online from PizzaHub."
        />
      </Helmet>

      <Navbar />

      <Hero />

      {/* Trust Banner */}

      <div className="container mt-4">
        <div className="alert alert-success text-center shadow-sm">
          🚀 Trusted by 10,000+ Happy Customers
&nbsp; | &nbsp;
⭐ 4.9★ Google Rating
&nbsp; | &nbsp;
🍕 50+ Pizza Varieties
&nbsp; | &nbsp;
🚚 30-Min Delivery
        </div>
      </div>

      <SearchSection
        search={search}
        setSearch={setSearch}
      />

      <CategorySection
        category={category}
        setCategory={setCategory}
      />

      {/* Featured Pizzas */}

      <section className="container py-5">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>

            <h2 className="fw-bold mb-1">
              🍕 Best Selling Pizzas
            </h2>

            <p className="text-muted">
              Choose from our best-selling handcrafted pizzas.
            </p>

          </div>

          <span className="badge bg-danger fs-6">
            {filteredPizzas.length} Items
          </span>

        </div>

        <div className="row">

          {filteredPizzas.length === 0 ? (

            <div className="text-center py-5">

              <h3>🍕 No Matching Pizza Found</h3>

              <p>
                Try searching another pizza or category.
              </p>

            </div>

          ) : (

            filteredPizzas.map((pizza) => (

              <div
                className="col-lg-4 col-md-6 mb-4"
                key={pizza._id}
              >
                <PizzaCard pizza={pizza} />
              </div>

            ))

          )}

        </div>

      </section>

      {/* Offer */}

      <section className="bg-warning py-5">

        <div className="container text-center">

          <h2 className="fw-bold">
            🔥 Flat 30% OFF
          </h2>

          <p className="lead mb-1">
            Use Code <strong>PIZZA30</strong>
          </p>

          <p className="fw-semibold">
            Limited Time Offer • Valid on First Order
          </p>

          <Link
            to="/offers"
            className="btn btn-dark btn-lg mt-3"
          >
            🎁 Explore Offers
          </Link>

        </div>

      </section>

      {/* Why Choose Us */}

      <section className="container py-5">

        <h2 className="text-center fw-bold mb-5">
          Why Choose PizzaHub?
        </h2>

        <div className="row">

          <div className="col-md-4 mb-4">

            <div className="card shadow-lg border-0 h-100 text-center p-4">

              <h1>🚚</h1>

              <h4>Fast Delivery</h4>

              <p>
                Delivered in under 30 minutes.
              </p>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card shadow-lg border-0 h-100 text-center p-4">

              <h1>🍕</h1>

              <h4>Fresh Ingredients</h4>

              <p>
                Prepared using premium ingredients.
              </p>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card shadow-lg border-0 h-100 text-center p-4">

              <h1>⭐</h1>

              <h4>Top Rated</h4>

              <p>
                Thousands of happy customers.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Footer */}

      <footer className="bg-dark text-white">

        <div className="container py-5">

          <div className="row">

            <div className="col-md-4 mb-4">

              <h3>🍕 PizzaHub</h3>

              <p>
                Fresh Pizza • Fast Delivery • Great Taste
              </p>

            </div>

            <div className="col-md-4 mb-4">

              <h5>Quick Links</h5>

              <ul className="list-unstyled">

                <li><Link className="text-white text-decoration-none" to="/">Home</Link></li>
                <li><Link className="text-white text-decoration-none" to="/menu">Menu</Link></li>
                <li><Link className="text-white text-decoration-none" to="/offers">Offers</Link></li>
                <li><Link className="text-white text-decoration-none" to="/contact">Contact</Link></li>

              </ul>

            </div>

            <div className="col-md-4 mb-4">

              <h5>Contact</h5>

              <p>📧 support@pizzahub.com</p>

              <p>📞 +91 9876543210</p>

              <p>📍 Delhi, India</p>

            </div>

          </div>

          <hr />

          <p className="text-center mb-0">
            © 2026 PizzaHub. All Rights Reserved.

Built with ❤️ using MERN Stack.       
 </p>

        </div>

      </footer>

    </>
  );
}

export default Home;