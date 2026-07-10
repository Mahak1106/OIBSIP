import { Routes, Route } from "react-router-dom";
import Inventory from "./pages/Inventory";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import PizzaDetails from "./pages/PizzaDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

import About from "./pages/About";
import Contact from "./pages/Contact";
import Offers from "./pages/Offers";

import AdminDashboard from "./pages/AdminDashboard";
import ManagePizzas from "./pages/ManagePizzas";
import ManageOrders from "./pages/ManageOrders";

import NotFound from "./pages/NotFound";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyEmail from "./pages/VerifyEmail";
import AdminLogin from "./pages/AdminLogin";

function App() {
  return (
    <Routes>

      {/* Public Routes */}

      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/pizza/:id" element={<PizzaDetails />} />
      <Route path="/offers" element={<Offers />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />

      {/* Authentication */}

      <Route path="/login" element={<Login />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/register" element={<Register />} />

      {/* User */}

      <Route path="/profile" element={<Profile />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/orders" element={<Orders />} />

      {/* Admin */}

      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/pizzas" element={<ManagePizzas />} />
      <Route path="/admin/orders" element={<ManageOrders />} />
      <Route path="/admin/inventory" element={<Inventory />} />
           
       {/* 404 */}

      <Route path="*" element={<NotFound />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route
        path="/verify-email/:token"
        element={<VerifyEmail />}
      />
      <Route
        path="/reset-password/:token"
        element={<ResetPassword />}
      />

    </Routes>
  
  
  );
}

export default App;