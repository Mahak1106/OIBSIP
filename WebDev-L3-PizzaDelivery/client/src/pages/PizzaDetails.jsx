import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import toast from "react-hot-toast";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import API from "../services/api";

function PizzaDetails() {
  const { id } = useParams();

  const [pizza, setPizza] = useState(null);
  const [loading, setLoading] = useState(true);

  const [base, setBase] = useState("Thin Crust");
  const [sauce, setSauce] = useState("Tomato");
  const [cheese, setCheese] = useState("Mozzarella");
  const [vegetables, setVegetables] = useState([]);

  const token = localStorage.getItem("token");

  const baseOptions = [
    "Thin Crust",
    "Pan",
    "Stuffed",
    "Cheese Burst",
    "Whole Wheat",
  ];

  const sauceOptions = [
    "Tomato",
    "BBQ",
    "White Sauce",
    "Mexican",
    "Peri Peri",
  ];

  const cheeseOptions = [
    "Mozzarella",
    "Cheddar",
    "Parmesan",
    "Mix Cheese",
  ];

  const vegetableOptions = [
    "Onion",
    "Capsicum",
    "Corn",
    "Olives",
    "Jalapeno",
    "Mushroom",
  ];

  useEffect(() => {
    loadPizza();
  }, []);

  const loadPizza = async () => {
    try {
      const res = await API.get(`/pizza/${id}`);
      setPizza(res.data.pizza);
    } catch (err) {
      toast.error("Unable to load pizza.");
    } finally {
      setLoading(false);
    }
  };

  const totalPrice =
    pizza
      ? pizza.price +
        (base === "Pan" ? 40 : 0) +
        (base === "Stuffed" ? 70 : 0) +
        (base === "Cheese Burst" ? 90 : 0) +
        (base === "Whole Wheat" ? 30 : 0) +
        (cheese === "Cheddar" ? 40 : 0) +
        (cheese === "Parmesan" ? 60 : 0) +
        (cheese === "Mix Cheese" ? 80 : 0) +
        vegetables.length * 25
      : 0;

  const toggleVegetable = (veg) => {
    if (vegetables.includes(veg)) {
      setVegetables(
        vegetables.filter((item) => item !== veg)
      );
    } else {
      setVegetables([...vegetables, veg]);
    }
  };

  const addToCart = async () => {
    if (!token) {
      toast.error("Please login first.");
      return;
    }

    try {
      await API.post(
        "/cart/add",
        {
          pizzaId: pizza._id,
          quantity: 1,
          base,
          sauce,
          cheese,
          vegetables,
          price: totalPrice,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Pizza added to cart");
    } catch (err) {
      toast.error("Unable to add pizza");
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

  if (!pizza) {
    return (
      <>
        <Navbar />
        <div className="container py-5 text-center">
          <h2>Pizza Not Found</h2>
        </div>
      </>
    );
  }
    return (
    <>
      <Helmet>
        <title>{pizza.name} | PizzaHub</title>
      </Helmet>

      <Navbar />

      <div className="container py-5">

        <div className="row">

          <div className="col-lg-6">

            <img
              src={
                pizza.image ||
                "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900"
              }
              alt={pizza.name}
              className="img-fluid rounded-4 shadow"
            />

          </div>

          <div className="col-lg-6">

            <h1 className="fw-bold">
              {pizza.name}
            </h1>

            <p className="text-muted">
              {pizza.description}
            </p>

            <h2 className="text-danger fw-bold mb-4">
              ₹ {totalPrice}
            </h2>

            <hr />

            <h4 className="mb-3">
              Step 1 : Choose Pizza Base
            </h4>

            {baseOptions.map((item) => (

              <div
                className="form-check mb-2"
                key={item}
              >

                <input
                  type="radio"
                  className="form-check-input"
                  name="base"
                  value={item}
                  checked={base === item}
                  onChange={(e) =>
                    setBase(e.target.value)
                  }
                />

                <label className="form-check-label">
                  {item}
                </label>

              </div>

            ))}

            <hr />

            <h4 className="mb-3">
              Step 2 : Choose Sauce
            </h4>

            {sauceOptions.map((item) => (

              <div
                className="form-check mb-2"
                key={item}
              >

                <input
                  type="radio"
                  className="form-check-input"
                  name="sauce"
                  value={item}
                  checked={sauce === item}
                  onChange={(e) =>
                    setSauce(e.target.value)
                  }
                />

                <label className="form-check-label">
                  {item}
                </label>

              </div>

            ))}
                        <hr />

            <h4 className="mb-3">
              Step 3 : Choose Cheese
            </h4>

            {cheeseOptions.map((item) => (

              <div
                className="form-check mb-2"
                key={item}
              >

                <input
                  type="radio"
                  className="form-check-input"
                  name="cheese"
                  value={item}
                  checked={cheese === item}
                  onChange={(e) =>
                    setCheese(e.target.value)
                  }
                />

                <label className="form-check-label">
                  {item}
                </label>

              </div>

            ))}

            <hr />

            <h4 className="mb-3">
              Step 4 : Choose Vegetables
            </h4>

            {vegetableOptions.map((veg) => (

              <div
                className="form-check mb-2"
                key={veg}
              >

                <input
                  type="checkbox"
                  className="form-check-input"
                  id={veg}
                  checked={vegetables.includes(veg)}
                  onChange={() =>
                    toggleVegetable(veg)
                  }
                />

                <label
                  className="form-check-label"
                  htmlFor={veg}
                >
                  {veg}
                </label>

              </div>

            ))}

            <hr />

            <div className="card p-3 bg-light mb-4">

              <h5 className="fw-bold">
                🍕 Order Summary
              </h5>

              <p className="mb-1">
                <strong>Base:</strong> {base}
              </p>

              <p className="mb-1">
                <strong>Sauce:</strong> {sauce}
              </p>

              <p className="mb-1">
                <strong>Cheese:</strong> {cheese}
              </p>

              <p className="mb-1">
                <strong>Vegetables:</strong>{" "}
                {vegetables.length > 0
                  ? vegetables.join(", ")
                  : "None"}
              </p>

              <h4 className="text-danger mt-3">
                ₹ {totalPrice}
              </h4>

            </div>

            <button
              className="btn btn-danger btn-lg w-100"
              onClick={addToCart}
            >
              🛒 Add To Cart
            </button>

          </div>

        </div>

      </div>
          </>
  );
}

export default PizzaDetails;