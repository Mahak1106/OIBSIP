import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet";

function Inventory() {
  const [inventory, setInventory] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const res = await API.get("/inventory", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setInventory(res.data.inventory);

    } catch (err) {
      toast.error("Unable to load inventory");
    }
  };

  const updateStock = async (id, stock) => {
    try {
      await API.put(
        `/inventory/${id}`,
        { stock },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Stock Updated");

      fetchInventory();

    } catch (err) {
      toast.error("Update Failed");
    }
  };

  return (
    <>
      <Helmet>
        <title>Inventory | PizzaHub</title>
      </Helmet>

      <Navbar />

      <div className="container py-5">

        <h2 className="fw-bold mb-4">
          📦 Inventory Management
        </h2>

        <table className="table table-bordered table-hover">

          <thead className="table-dark">

            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Update</th>
            </tr>

          </thead>

          <tbody>

            {inventory.map((item) => (

              <tr key={item._id}>

                <td>{item.name}</td>

                <td>{item.category}</td>

                <td>{item.stock}</td>

                <td>

                  <button
                    className="btn btn-warning btn-sm"
                    onClick={() => {

                      const stock = prompt(
                        "Enter New Stock",
                        item.stock
                      );

                      if (stock !== null) {
                        updateStock(
                          item._id,
                          Number(stock)
                        );
                      }

                    }}
                  >
                    Update
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </>
  );
}

export default Inventory;