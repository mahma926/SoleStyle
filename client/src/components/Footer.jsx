import { Link } from "react-router-dom";
export default function Footer() {
  return <footer className="footer">
    <div className="footer-main">
      <div><h2 className="footer-logo">SOLESTYLE.</h2><p>Step into your style. Discover footwear designed for comfort and confidence.</p></div>
      <div><h4>SHOP</h4><Link to="/shop">All Shoes</Link><Link to="/shop?category=Sneakers">Sneakers</Link><Link to="/shop?category=Sports">Sports</Link></div>
      <div><h4>ACCOUNT</h4><Link to="/login">Customer Login</Link><Link to="/register">Create Account</Link><Link to="/admin-login">Admin Login</Link></div>
    </div>
    <div className="footer-bottom"><span>© 2026 SoleStyle. All rights reserved.</span><span>DESIGNED FOR EVERY STEP.</span></div>
  </footer>;
}
