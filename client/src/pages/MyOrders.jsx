import { useEffect,useState } from "react";
import api from "../services/api";

export default function MyOrders() {
  const [orders,setOrders]=useState([]),[error,setError]=useState("");
  useEffect(()=>{api.get("/orders/my-orders").then(r=>setOrders(r.data.orders)).catch(e=>setError(e.response?.data?.message||"Unable to load orders"));},[]);
  return <main className="shop-page"><div className="shop-header"><h1>MY ORDERS.</h1></div>{error&&<p className="error">{error}</p>}{orders.map(o=><div className="order-card" key={o._id}><strong>Order #{o._id.slice(-7)}</strong><span>{o.status}</span><p>₹{o.totalAmount.toLocaleString("en-IN")} · Cash on Delivery</p><p>{o.items.map(i=>`${i.name} (Size ${i.size}) × ${i.quantity}`).join(", ")}</p></div>)}</main>;
}
