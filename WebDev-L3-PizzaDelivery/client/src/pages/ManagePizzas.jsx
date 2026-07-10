import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import API from "../services/api";
import toast from "react-hot-toast";

function ManagePizzas() {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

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

  const deletePizza = async (id) => {
    if (!window.confirm("Are you sure you want to delete this pizza?")) return;

    try {
      await API.delete(`/pizza/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Pizza deleted successfully.");
      loadPizzas();
    } catch (err) {
      console.error(err);
      toast.error("Unable to delete pizza.");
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
        <title>Manage Pizzas | PizzaHub</title>
      </Helmet>

      <Navbar />

      <div className="container py-5">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2 className="fw-bold text-danger">
            🍕 Manage Pizzas
          </h2>

          <span className="badge bg-danger fs-6">
            {pizzas.length} Pizzas
          </span>

        </div>

        {pizzas.length === 0 ? (

          <div className="alert alert-info text-center">
            No pizzas available.
          </div>

        ) : (

          <div className="table-responsive">

            <table className="table table-hover table-bordered align-middle">

              <thead className="table-danger">

                <tr>

                  <th>Name</th>

                  <th>Category</th>

                  <th>Price</th>

                  <th style={{ width: "120px" }}>
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                {pizzas.map((pizza) => (

                  <tr key={pizza._id}>

                    <td className="fw-semibold">
                      {pizza.name}
                    </td>

                    <td>
                      {pizza.category}
                    </td>

                    <td className="text-success fw-bold">
                      ₹ {pizza.price}
                    </td>

                    <td>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deletePizza(pizza._id)}
                      >
                        🗑 Delete
                      </button>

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

export default ManagePizzas;