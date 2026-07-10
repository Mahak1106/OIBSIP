import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import API from "../services/api";
import toast from "react-hot-toast";

function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const res = await API.get("/orders/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(res.data.orders);
    } catch (err) {
      console.error(err);
      toast.error("Unable to load orders.");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(
        `/orders/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Order status updated.");
      loadOrders();
    } catch (err) {
      console.error(err);
      toast.error("Unable to update order.");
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
        <title>Manage Orders | PizzaHub</title>
      </Helmet>

      <Navbar />

      <div className="container py-5">

        <h2 className="fw-bold text-danger mb-4">
          📦 Manage Orders
        </h2>

        {orders.length === 0 ? (

          <div className="alert alert-info text-center">
            No orders available.
          </div>

        ) : (

          <div className="table-responsive">

            <table className="table table-hover table-bordered align-middle">

              <thead className="table-danger">

                <tr>

                  <th>Customer</th>

                  <th>Total</th>

                  <th>Status</th>

                  <th style={{ width: "250px" }}>
                    Update Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {orders.map((order) => (

                  <tr key={order._id}>

                    <td>
                      {order.user?.name || "Unknown User"}
                    </td>

                    <td>
                      ₹ {order.total}
                    </td>

                    <td>

                      <span
                        className={`badge ${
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

                    </td>

                    <td>

                      <select
                        className="form-select"
                        value={order.status}
                        onChange={(e) =>
                          updateStatus(
                            order._id,
                            e.target.value
                          )
                        }
                      >

                        <option value="Pending">
                          Pending
                        </option>

                        <option value="Preparing">
                          Preparing
                        </option>

                        <option value="Out For Delivery">
                          Out For Delivery
                        </option>

                        <option value="Delivered">
                          Delivered
                        </option>

                        <option value="Cancelled">
                          Cancelled
                        </option>

                      </select>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>
    </>
  );
}

export default ManageOrders;