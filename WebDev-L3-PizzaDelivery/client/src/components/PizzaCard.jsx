import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaEye,
  FaStar,
} from "react-icons/fa";

import API from "../services/api";

function PizzaCard({ pizza }) {
  const navigate = useNavigate();

  const addToCart = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        toast.error("Please login first");
        navigate("/login");
        return;
      }

      await API.post(
        "/cart/add",
        {
          pizzaId: pizza._id,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Pizza added to cart!");
    } catch (err) {
      console.error(err);
      toast.error("Unable to add pizza.");
    }
  };

  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{ duration: 0.3 }}
      className="card shadow-lg border-0 h-100 overflow-hidden"
      style={{
        borderRadius: "18px",
      }}
    >
      {/* Pizza Image */}

      <div
        style={{
          overflow: "hidden",
        }}
      >
        <img
          src={
            pizza.image ||
            "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900"
          }
          alt={pizza.name}
          className="card-img-top"
          style={{
            height: "230px",
            objectFit: "cover",
            cursor: "pointer",
            transition: "0.4s",
          }}
          onClick={() => navigate(`/pizza/${pizza._id}`)}
        />
      </div>

      <div className="card-body d-flex flex-column">

        {/* Name */}

        <h4
          className="fw-bold"
          style={{
            cursor: "pointer",
          }}
          onClick={() => navigate(`/pizza/${pizza._id}`)}
        >
          {pizza.name}
        </h4>

        {/* Rating */}

        <p className="text-warning mb-2">
          <FaStar /> 4.8 Rating
        </p>

        {/* Description */}

        <p
          className="text-muted"
          style={{
            minHeight: "70px",
          }}
        >
          {pizza.description}
        </p>

        {/* Price */}

        <h4 className="text-danger fw-bold mt-auto">
          ₹ {pizza.price}
        </h4>

        {/* Buttons */}

        <div className="d-grid gap-2 mt-3">

          <button
            className="btn btn-danger"
            onClick={addToCart}
          >
            <FaShoppingCart className="me-2" />
            Add To Cart
          </button>

          <button
            className="btn btn-outline-dark"
            onClick={() =>
              navigate(`/pizza/${pizza._id}`)
            }
          >
            <FaEye className="me-2" />
            View Details
          </button>

        </div>

      </div>
    </motion.div>
  );
}

export default PizzaCard;