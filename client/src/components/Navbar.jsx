import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingBag, UserRound, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  const signOut = () => { logout(); navigate("/"); };

  return <header className="navbar">
    <div className="nav-inner">
      <Link to="/" className="logo">SOLE<span>STYLE.</span></Link>
      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/shop?category=Sneakers">Sneakers</NavLink>
        <NavLink to="/shop?category=Sports">Sports</NavLink>
        <NavLink to="/shop?category=Casual">Casual</NavLink>
      </nav>
      <div className="nav-actions">
        {user ? <button onClick={signOut} title="Logout"><LogOut size={19}/></button> : <Link to="/login" title="Customer login"><UserRound size={19}/></Link>}
        {user?.role === "admin" && <Link to="/admin">Admin</Link>}
        <Link to="/cart" className="cart-link"><ShoppingBag size={19}/><span>{items.reduce((n,i)=>n+i.quantity,0)}</span></Link>
      </div>
    </div>
  </header>;
}
