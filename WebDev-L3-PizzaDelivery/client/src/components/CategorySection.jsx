import { motion } from "framer-motion";
import {
  FaLeaf,
  FaDrumstickBite,
  FaCheese,
  FaPizzaSlice,
  FaPepperHot,
  FaGift,
} from "react-icons/fa";

const categories = [
  { name: "All", icon: <FaPizzaSlice /> },
  { name: "Veg", icon: <FaLeaf /> },
  { name: "Non Veg", icon: <FaDrumstickBite /> },
  { name: "Cheese Burst", icon: <FaCheese /> },
  { name: "Italian", icon: <FaPizzaSlice /> },
  { name: "Spicy", icon: <FaPepperHot /> },
  { name: "Combo", icon: <FaGift /> },
];

function CategorySection({ category, setCategory }) {
  const handleCategory = (cat) => {
    setCategory(cat);

    window.scrollTo({
      top: 700,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-5 bg-light">

      <div className="container">

        <div className="text-center mb-5">

          <h2 className="fw-bold">
            🍕 Browse Categories
          </h2>

          <p className="text-muted">
            Find your favourite pizza in just one click.
          </p>

        </div>

        <div className="row justify-content-center">

          {categories.map((cat) => (

            <motion.div
              key={cat.name}
              whileHover={{
                scale: 1.05,
                y: -5,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="col-lg-2 col-md-3 col-sm-4 col-6 mb-4"
            >

              <div
                onClick={() => handleCategory(cat.name)}
                className={`card h-100 text-center shadow-sm border-0 p-4 ${
                  category === cat.name
                    ? "bg-danger text-white"
                    : ""
                }`}
                style={{
                  cursor: "pointer",
                  borderRadius: "18px",
                  transition: "0.3s ease",
                }}
              >

                <div
                  className="mb-3"
                  style={{
                    fontSize: "2rem",
                  }}
                >
                  {cat.icon}
                </div>

                <h6 className="fw-bold mb-0">
                  {cat.name}
                </h6>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default CategorySection;