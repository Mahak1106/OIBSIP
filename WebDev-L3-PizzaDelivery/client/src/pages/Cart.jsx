import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet";
import Loader from "../components/Loader";

function Cart() {

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {

    try {

      const res = await API.get("/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCart(res.data.cart);

    } catch (err) {

      toast.error("Unable to load cart");

    } finally {

      setLoading(false);

    }

  };

  const updateQuantity = async (id, quantity) => {

    if (quantity < 1) return;

    try {

      await API.put(
        `/cart/${id}`,
        { quantity },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchCart();

    } catch {

      toast.error("Unable to update cart");

    }

  };

  const removeItem = async (id) => {

    try {

      await API.delete(`/cart/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Item Removed");

      fetchCart();

    } catch {

      toast.error("Unable to remove item");

    }

  };

  const subtotal = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const gst = subtotal * 0.05;

  const delivery = subtotal > 0 ? 50 : 0;

  const total = subtotal + gst + delivery;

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
        <title>Shopping Cart | PizzaHub</title>
      </Helmet>

      <Navbar />

      <div className="container py-5">

        <h2 className="fw-bold mb-4">
          🛒 Shopping Cart
        </h2>

        {cart.length === 0 ? (
                    <div
            className="text-center py-5"
            style={{ minHeight: "60vh" }}
          >

            <h1 style={{ fontSize: "80px" }}>
              🛒
            </h1>

            <h2 className="fw-bold mt-3">
              Your Cart is Empty
            </h2>

            <p className="text-muted mb-4">
              Add some delicious pizzas to continue.
            </p>

            <Link
              to="/menu"
              className="btn btn-danger btn-lg"
            >
              🍕 Browse Menu
            </Link>

          </div>

        ) : (

          <div className="row">

            <div className="col-lg-8">

              {cart.map((item) => (

                <div
                  key={item._id}
                  className="card shadow-lg border-0 rounded-4 mb-4"
                >

                  <div className="row g-0">

                    <div className="col-md-4">

                      <img
                        src={
                          item.pizza.image ||
                          "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900"
                        }
                        alt={item.pizza.name}
                        className="img-fluid rounded-start"
                        style={{
                          height: "220px",
                          objectFit: "cover",
                        }}
                      />

                    </div>

                    <div className="col-md-8">

                      <div className="card-body">

                        <h3 className="fw-bold">
                          {item.pizza.name}
                        </h3>

                        <p className="text-muted">
                          {item.pizza.description}
                        </p>

                        <div className="row mt-3">

                          <div className="col-md-6">

                            <p>
                              <strong>Base:</strong><br />
                              {item.base}
                            </p>

                            <p>
                              <strong>Sauce:</strong><br />
                              {item.sauce}
                            </p>

                          </div>

                          <div className="col-md-6">

                            <p>
                              <strong>Cheese:</strong><br />
                              {item.cheese}
                            </p>

                            <p>
                              <strong>Vegetables:</strong><br />
                              {item.vegetables.length > 0
                                ? item.vegetables.join(", ")
                                : "None"}
                            </p>

                          </div>

                        </div>

                        <h4 className="text-danger fw-bold mt-3">
                          ₹ {item.price}
                        </h4>

                        <div className="d-flex align-items-center mt-3">

                          <button
                            className="btn btn-outline-danger"
                            onClick={() =>
                              updateQuantity(
                                item._id,
                                item.quantity - 1
                              )
                            }
                          >
                            -
                          </button>

                          <span className="mx-3 fw-bold fs-5">
                            {item.quantity}
                          </span>

                          <button
                            className="btn btn-outline-success"
                            onClick={() =>
                              updateQuantity(
                                item._id,
                                item.quantity + 1
                              )
                            }
                          >
                            +
                          </button>

                          <button
                            className="btn btn-danger ms-auto"
                            onClick={() =>
                              removeItem(item._id)
                            }
                          >
                            🗑 Remove
                          </button>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              ))}
                          </div>

            <div className="col-lg-4">

              <div className="card shadow-lg border-0 rounded-4 p-4">

                <h3 className="fw-bold mb-4">
                  Order Summary
                </h3>

                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <strong>₹ {subtotal.toFixed(2)}</strong>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span>GST (5%)</span>
                  <strong>₹ {gst.toFixed(2)}</strong>
                </div>

                <div className="d-flex justify-content-between mb-3">
                  <span>Delivery Charge</span>
                  <strong>₹ {delivery.toFixed(2)}</strong>
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-4">

                  <h4 className="fw-bold">
                    Total
                  </h4>

                  <h4 className="fw-bold text-danger">
                    ₹ {total.toFixed(2)}
                  </h4>

                </div>

                <Link
                  to="/checkout"
                  className="btn btn-danger btn-lg w-100"
                >
                  Proceed To Checkout
                </Link>

                <Link
                  to="/menu"
                  className="btn btn-outline-secondary w-100 mt-3"
                >
                  Continue Shopping
                </Link>

              </div>

            </div>

          </div>

        )}

      </div>

    </>
  );
}

export default Cart;