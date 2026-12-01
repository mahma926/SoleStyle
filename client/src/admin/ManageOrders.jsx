import { useEffect,useState } from "react";
import api from "../services/api";

export default function ManageOrders() {
  const [orders,setOrders]=useState([]),[error,setError]=useState("");
  const load=()=>api.get("/orders").then(r=>setOrders(r.data.orders)).catch(e=>setError(e.response?.data?.message||"Could not load orders"));
  useEffect(()=>{load();},[]);
  const update=async(id,status)=>{try{await api.put(`/orders/${id}/status`,{status});load();}catch(e){setError(e.response?.data?.message||"Update failed");}};
  return <main className="shop-page"><div className="shop-header"><h1>MANAGE ORDERS.</h1></div>{error&&<p className="error">{error}</p>}{orders.map(o=><div className="order-card" key={o._id}><strong>{o.user?.name} · ₹{o.totalAmount}</strong><p>{o.status} · {o.paymentMethod}</p><select value={o.status} onChange={e=>update(o._id,e.target.value)}><option>Placed</option><option>Confirmed</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select></div>)}</main>;
}
