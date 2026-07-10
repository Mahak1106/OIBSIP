import { useState } from "react";
import { Helmet } from "react-helmet";
import toast from "react-hot-toast";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Navbar from "../components/Navbar";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.message
    ) {
      toast.error("Please fill all fields.");
      return;
    }

    toast.success("Message sent successfully!");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <>
      <Helmet>
        <title>Contact | PizzaHub</title>
      </Helmet>

      <Navbar />

      {/* Hero */}

      <section
        className="text-white py-5"
        style={{
          background:
            "linear-gradient(135deg,#E63946,#B5172F)",
        }}
      >
        <div className="container text-center">

          <h1 className="display-4 fw-bold">
            Contact Us
          </h1>

          <p className="lead">
            We'd love to hear from you.
          </p>

        </div>
      </section>

      <div className="container py-5">

        <div className="row">

          {/* Contact Info */}

          <div className="col-lg-4 mb-4">

            <div className="card shadow border-0 h-100">

              <div className="card-body">

                <h3 className="text-danger mb-4">
                  Get In Touch
                </h3>

                <div className="mb-4">

                  <h5>
                    <FaPhoneAlt className="text-danger me-2" />
                    Phone
                  </h5>

                  <p>+91 9876543210</p>

                </div>

                <div className="mb-4">

                  <h5>
                    <FaEnvelope className="text-danger me-2" />
                    Email
                  </h5>

                  <p>support@pizzahub.com</p>

                </div>

                <div>

                  <h5>
                    <FaMapMarkerAlt className="text-danger me-2" />
                    Address
                  </h5>

                  <p>
                    New Delhi,
                    <br />
                    India
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Contact Form */}

          <div className="col-lg-8">

            <div className="card shadow-lg border-0">

              <div className="card-body p-5">

                <h3 className="fw-bold mb-4">
                  Send us a Message
                </h3>

                <form onSubmit={handleSubmit}>

                  <div className="mb-3">

                    <label className="form-label">
                      Full Name
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                    />

                  </div>

                  <div className="mb-3">

                    <label className="form-label">
                      Email Address
                    </label>

                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                    />

                  </div>

                  <div className="mb-4">

                    <label className="form-label">
                      Message
                    </label>

                    <textarea
                      rows="5"
                      className="form-control"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                    ></textarea>

                  </div>

                  <button
                    type="submit"
                    className="btn btn-danger btn-lg w-100"
                  >
                    Send Message
                  </button>

                </form>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Contact;