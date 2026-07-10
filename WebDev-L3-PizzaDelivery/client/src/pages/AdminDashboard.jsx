import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar";
import API from "../services/api";
import toast from "react-hot-toast";

import {
  FaPizzaSlice,
  FaClipboardList,
  FaChartLine,
  FaUserShield,
} from "react-icons/fa";

function AdminDashboard() {
  const [stats, setStats] = useState({
  totalUsers: 0,
  totalPizzas: 0,
  totalOrders: 0,
  totalRevenue: 0,
  bestSellingPizza: null,
  lowStockPizzas: [],
});
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/admin/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats(res.data);

    } catch (err) {
      console.error(err);
      toast.error("Unable to load dashboard");
    }
  };

  return (
    <>
      <Helmet>
        <title>Admin Dashboard | PizzaHub</title>
      </Helmet>

      <Navbar />

      {/* Hero */}
      <section
        className="text-white py-5"
        style={{
          background: "linear-gradient(135deg,#E63946,#B5172F)",
        }}
      >
        <div className="container text-center">

          <h1 className="display-5 fw-bold">
            👨‍💼 Admin Dashboard
          </h1>

          <p className="lead">
            Manage pizzas, monitor orders and oversee your store.
          </p>

        </div>
       <div className="container mt-5">

  <div className="row justify-content-center">

    <div className="col-lg-5 col-md-8 col-sm-10">

      <div className="card shadow-lg border-0 text-center p-4">

        <h1 className="mb-3">📦</h1>

        <h3>Inventory</h3>

        <p className="text-muted">
          Manage bases, sauces, cheese and vegetables.
        </p>

        <Link
          to="/admin/inventory"
          className="btn btn-danger mt-3"
        >
          Open
        </Link>

      </div>

    </div>

  </div>

</div>

      </section>

      <div className="container py-5">

        {/* Main Cards */}

        <div className="row">

          <div className="row justify-content-center"></div>

          <div className="col-lg-4 col-md-6 mb-4">
            <div className="card shadow-lg border-0 h-100 text-center p-4">

              <FaPizzaSlice
                size={45}
                className="text-danger mx-auto mb-3"
              />

              <h3>Manage Pizzas</h3>

              <p className="text-muted">
                Add, edit or remove pizzas from the menu.
              </p>

              <Link
                to="/admin/pizzas"
                className="btn btn-danger mt-3"
              >
                Open
              </Link>

            </div>
          </div>

          <div className="col-lg-4 col-md-6 mb-4">
            <div className="card shadow-lg border-0 h-100 text-center p-4">

              <FaClipboardList
                size={45}
                className="text-danger mx-auto mb-3"
              />

              <h3>Manage Orders</h3>

              <p className="text-muted">
                View customer orders and update delivery status.
              </p>

              <Link
                to="/admin/orders"
                className="btn btn-danger mt-3"
              >
                Open
              </Link>

            </div>
          </div>

          <div className="col-lg-4 col-md-6 mb-4">
            <div className="card shadow-lg border-0 h-100 text-center p-4">

              <FaChartLine
                size={45}
                className="text-danger mx-auto mb-3"
              />

              <h3>Store Overview</h3>

              <p className="text-muted">
                Monitor pizzas, orders and system analytics.
              </p>

              <button
                className="btn btn-secondary mt-3"
                disabled
              >
                Coming Soon
              </button>

            </div>
          </div>

        </div>

        {/* Statistics */}

        <div className="row mt-5">

          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card border-0 shadow text-center p-4">

              <FaPizzaSlice
                className="text-danger mx-auto mb-3"
                size={35}
              />

              <h2 className="fw-bold">
                {stats.totalPizzas}
              </h2>

              <p className="mb-0">
                Pizza Varieties
              </p>

            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card border-0 shadow text-center p-4">

              <FaClipboardList
                className="text-danger mx-auto mb-3"
                size={35}
              />

              <h2 className="fw-bold">
                {stats.totalOrders}
              </h2>

              <p className="mb-0">
                Orders Delivered
              </p>

            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card border-0 shadow text-center p-4">

              <FaUserShield
                className="text-danger mx-auto mb-3"
                size={35}
              />

              <h2 className="fw-bold">
                {stats.totalUsers}
              </h2>

              <p className="mb-0">
                Registered Users
              </p>

            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card border-0 shadow text-center p-4">

              <h1>💰</h1>

              <h2 className="fw-bold">
                ₹ {stats.totalRevenue.toFixed(2)}
              </h2>

              <p className="mb-0">
                Total Revenue
              </p>

            </div>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">

  <div className="card border-0 shadow text-center p-4">

    <h1>🏆</h1>

    <h5 className="fw-bold">
      Best Selling Pizza
    </h5>

    {stats.bestSellingPizza ? (
      <>
        <h4 className="text-danger mt-3">
          🍕 {stats.bestSellingPizza.name}
        </h4>

        <p className="mb-0">
          Sold: {stats.bestSellingPizza.sold}
        </p>
      </>
    ) : (
      <p className="text-muted">
        No orders yet
      </p>
    )}

  </div>

</div>

{/* Low Stock Alert */}

<div className="row mt-4">

  <div className="col-12">

    <div className="card shadow border-0">

      <div className="card-body">

        <h3 className="text-danger mb-3">
          ⚠️ Low Stock Alert
        </h3>

        {stats.lowStockPizzas.length === 0 ? (

          <p className="text-success mb-0">
            ✅ All pizzas have sufficient stock.
          </p>

        ) : (

          <ul className="list-group">

            {stats.lowStockPizzas.map((pizza) => (

              <li
                key={pizza._id}
                className="list-group-item d-flex justify-content-between"
              >
                <strong>{pizza.name}</strong>

                <span className="badge bg-danger">
                  {pizza.stock} left
                </span>

              </li>

            ))}

          </ul>

        )}

      </div>

    </div>

  </div>

</div>

        </div>

      </div>
    </>
  );
}

export default AdminDashboard;