import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import API from "../services/api";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet";

function Checkout() {

  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  const [address, setAddress] = useState("");

  const [paymentMethod, setPaymentMethod] =
    useState("Online");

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

    } catch {

      toast.error("Unable to load cart");

    } finally {

      setLoading(false);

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

  const placeOrder = async () => {

    if (!address.trim()) {
      toast.error("Enter Delivery Address");
      return;
    }

    try {

      if (paymentMethod === "Online") {

        const orderRes = await API.post(
          "/orders/create-order",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log(import.meta.env.VITE_RAZORPAY_KEY);

        const options = {

          key: import.meta.env.VITE_RAZORPAY_KEY,

          amount: orderRes.data.order.amount,

          currency: "INR",

          name: "PizzaHub",

          description: "Pizza Order",

          order_id: orderRes.data.order.id,
                    handler: async function (response) {

            try {

              await API.post(
                "/orders/verify-payment",
                response,
                {
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                }
              );

              await API.post(
                "/orders/place",
                {
                  address,
                  paymentMethod,
                },
                {
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                }
              );

              toast.success(
                "Order Placed Successfully 🎉"
              );

              navigate("/orders");

            } catch (err) {

              toast.error(
                "Payment Verification Failed"
              );

            }

          },

          theme: {
            color: "#dc3545",
          },

        };

        const razor = new window.Razorpay(options);

        razor.open();

      } else {

        await API.post(
          "/orders/place",
          {
            address,
            paymentMethod,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        toast.success(
          "Order Placed Successfully 🎉"
        );

        navigate("/orders");

      }

    } catch {

      toast.error("Unable To Place Order");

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
        <title>Checkout | PizzaHub</title>
      </Helmet>

      <Navbar />

      <div className="container py-5">

        <div className="row">

          <div className="col-lg-8">

            <div className="card shadow border-0 p-4">

              <h3 className="fw-bold mb-4">
                Delivery Address
              </h3>

              <textarea
                className="form-control"
                rows="5"
                placeholder="Enter Complete Address..."
                value={address}
                onChange={(e) =>
                  setAddress(e.target.value)
                }
              />

              <h3 className="fw-bold mt-5 mb-3">
                Payment Method
              </h3>

              <div className="form-check">

                <input
                  className="form-check-input"
                  type="radio"
                  checked={
                    paymentMethod === "Online"
                  }
                  onChange={() =>
                    setPaymentMethod("Online")
                  }
                />

                <label className="form-check-label">
                  Razorpay (Online)
                </label>

              </div>

              <div className="form-check mt-2">

                <input
                  className="form-check-input"
                  type="radio"
                  checked={
                    paymentMethod === "COD"
                  }
                  onChange={() =>
                    setPaymentMethod("COD")
                  }
                />

                <label className="form-check-label">
                  Cash On Delivery
                </label>

              </div>
                            <button
                className="btn btn-danger btn-lg w-100 mt-5"
                onClick={placeOrder}
              >
                Place Order
              </button>

            </div>

          </div>

          <div className="col-lg-4">

            <div className="card shadow border-0 p-4">

              <h3 className="fw-bold mb-4">
                Order Summary
              </h3>

              {cart.map((item) => (

                <div
                  key={item._id}
                  className="border-bottom pb-3 mb-3"
                >

                  <h5 className="fw-bold">
                    {item.pizza.name}
                  </h5>

                  <p className="mb-1">
                    <strong>Base:</strong> {item.base}
                  </p>

                  <p className="mb-1">
                    <strong>Sauce:</strong> {item.sauce}
                  </p>

                  <p className="mb-1">
                    <strong>Cheese:</strong> {item.cheese}
                  </p>

                  <p className="mb-1">
                    <strong>Vegetables:</strong>{" "}
                    {item.vegetables.length
                      ? item.vegetables.join(", ")
                      : "None"}
                  </p>

                  <p className="mb-0">
                    Qty : {item.quantity}
                  </p>

                  <h5 className="text-danger mt-2">
                    ₹ {(item.price * item.quantity).toFixed(2)}
                  </h5>

                </div>

              ))}

              <hr />

              <div className="d-flex justify-content-between">

                <span>Subtotal</span>

                <strong>
                  ₹ {subtotal.toFixed(2)}
                </strong>

              </div>

              <div className="d-flex justify-content-between mt-2">

                <span>GST (5%)</span>

                <strong>
                  ₹ {gst.toFixed(2)}
                </strong>

              </div>

              <div className="d-flex justify-content-between mt-2">

                <span>Delivery</span>

                <strong>
                  ₹ {delivery.toFixed(2)}
                </strong>

              </div>

              <hr />

              <div className="d-flex justify-content-between">

                <h4>Total</h4>

                <h4 className="text-danger">
                  ₹ {total.toFixed(2)}
                </h4>

              </div>

            </div>

          </div>

        </div>

      </div>

    </>
  );

}

export default Checkout;