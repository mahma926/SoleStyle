import { Link } from "react-router-dom";
export default function AdminDashboard() {
  return <main className="shop-page"><div className="shop-header"><p className="eyebrow">SOLESTYLE MANAGEMENT</p><h1>ADMIN DASHBOARD.</h1><p>Manage your footwear store.</p></div><div className="admin-links"><Link to="/admin/products">Manage Products</Link><Link to="/admin/orders">Manage Orders</Link></div></main>;
}
