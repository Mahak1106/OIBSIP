import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import API from "../services/api";
import toast from "react-hot-toast";

function Orders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {

    loadOrders();

    const interval = setInterval(() => {
      loadOrders();
    }, 5000);

    return () => clearInterval(interval);

  }, []);

  const loadOrders = async () => {

    try {

      const res = await API.get("/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(res.data.orders);

    } catch {

      toast.error("Unable to load orders.");

    } finally {

      setLoading(false);

    }

  };

  const progressWidth = (status) => {

    switch (status) {

      case "Pending":
        return 25;

      case "Preparing":
        return 50;

      case "Out For Delivery":
        return 75;

      case "Delivered":
        return 100;

      default:
        return 0;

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
        <title>My Orders | PizzaHub</title>
      </Helmet>

      <Navbar />

      <div className="container py-5">

        <h2 className="fw-bold text-danger mb-4">
          📦 My Orders
        </h2>

        {orders.length === 0 ? (

          <div
            className="text-center py-5"
            style={{ minHeight: "60vh" }}
          >

            <h1 style={{ fontSize: "80px" }}>
              📦
            </h1>

            <h2 className="fw-bold">
              No Orders Yet
            </h2>

            <p className="text-muted">
              Looks like you haven't ordered any pizzas yet.
            </p>

            <Link
              to="/menu"
              className="btn btn-danger btn-lg mt-3"
            >
              🍕 Explore Menu
            </Link>

          </div>

        ) : (

          orders.map((order) => (

            <div
              key={order._id}
              className="card shadow-lg border-0 rounded-4 mb-4"
            >

              <div className="card-body p-4">

                <div className="d-flex justify-content-between align-items-center flex-wrap">

                  <div>

                    <h5 className="fw-bold">
                      Order ID
                    </h5>

                    <small className="text-muted">
                      {order._id}
                    </small>

                  </div>

                  <span
                    className={`badge fs-6 ${
                      order.status === "Delivered"
                        ? "bg-success"
                        : order.status === "Cancelled"
                        ? "bg-danger"
                        : order.status === "Out For Delivery"
                        ? "bg-primary"
                        : order.status === "Preparing"
                        ? "bg-warning text-dark"
                        : "bg-secondary"
                    }`}
                  >
                    {order.status}
                  </span>

                </div>

                <div className="progress mt-4 mb-4" style={{ height: "12px" }}>

                  <div
                    className="progress-bar bg-success"
                    role="progressbar"
                    style={{
                      width: `${progressWidth(order.status)}%`,
                    }}
                  />

                </div>

                <div className="row text-center mb-4">

                  <div className="col">
                    <h4>📥</h4>
                    <small>Received</small>
                  </div>

                  <div className="col">
                    <h4>👨‍🍳</h4>
                    <small>Preparing</small>
                  </div>

                  <div className="col">
                    <h4>🛵</h4>
                    <small>Delivery</small>
                  </div>

                  <div className="col">
                    <h4>✅</h4>
                    <small>Delivered</small>
                  </div>

                </div>

                <hr />
                                {order.items.map((item) => (

                  <div
                    key={item._id}
                    className="card border-0 bg-light mb-3"
                  >

                    <div className="card-body">

                      <div className="d-flex justify-content-between">

                        <div>

                          <h5 className="fw-bold">
                            {item.pizza.name}
                          </h5>

                          <p className="mb-1">
                            <strong>Base :</strong> {item.base}
                          </p>

                          <p className="mb-1">
                            <strong>Sauce :</strong> {item.sauce}
                          </p>

                          <p className="mb-1">
                            <strong>Cheese :</strong> {item.cheese}
                          </p>

                          <p className="mb-1">
                            <strong>Vegetables :</strong>{" "}
                            {item.vegetables.length > 0
                              ? item.vegetables.join(", ")
                              : "None"}
                          </p>

                        </div>

                        <div className="text-end">

                          <h5>
                            Qty : {item.quantity}
                          </h5>

                          <h4 className="text-danger">
                            ₹{" "}
                            {(
                              item.price *
                              item.quantity
                            ).toFixed(2)}
                          </h4>

                        </div>

                      </div>

                    </div>

                  </div>

                ))}

                <hr />

                <div className="row">

                  <div className="col-md-6">

                    <p>
                      <strong>Payment :</strong>{" "}
                      {order.paymentMethod}
                    </p>

                    <p>
                      <strong>Address :</strong><br />
                      {order.address}
                    </p>

                  </div>

                  <div className="col-md-6 text-md-end">

                    <h5>
                      Subtotal :
                      ₹ {order.subtotal.toFixed(2)}
                    </h5>

                    <h5>
                      GST :
                      ₹ {order.gst.toFixed(2)}
                    </h5>

                    <h5>
                      Delivery :
                      ₹ {order.deliveryCharge.toFixed(2)}
                    </h5>

                    <hr />

                    <h3 className="text-danger fw-bold">
                      Total :
                      ₹ {order.total.toFixed(2)}
                    </h3>

                  </div>

                </div>

              </div>

            </div>

          ))

        )}

      </div>

    </>
  );
}

export default Orders;