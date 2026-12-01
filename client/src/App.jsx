import { Routes,Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLogin from "./pages/AdminLogin";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";
import Profile from "./pages/Profile";
import AdminDashboard from "./admin/AdminDashboard";
import ManageProducts from "./admin/ManageProducts";
import AddProduct from "./admin/AddProduct";
import ManageOrders from "./admin/ManageOrders";

export default function App() {
  return <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/shop" element={<Shop/>}/>
      <Route path="/product/:id" element={<ProductDetails/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/admin-login" element={<AdminLogin/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/checkout" element={<ProtectedRoute><Checkout/></ProtectedRoute>}/>
      <Route path="/orders" element={<ProtectedRoute><MyOrders/></ProtectedRoute>}/>
      <Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>}/>
      <Route path="/admin" element={<ProtectedRoute admin><AdminDashboard/></ProtectedRoute>}/>
      <Route path="/admin/products" element={<ProtectedRoute admin><ManageProducts/></ProtectedRoute>}/>
      <Route path="/admin/products/new" element={<ProtectedRoute admin><AddProduct/></ProtectedRoute>}/>
      <Route path="/admin/orders" element={<ProtectedRoute admin><ManageOrders/></ProtectedRoute>}/>
      <Route path="*" element={<div className="not-found"><h1>404</h1><p>Page not found.</p></div>}/>
    </Routes>
    <Footer/>
  </>;
}
