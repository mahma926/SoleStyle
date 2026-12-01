import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Checkout() {
  const {items,total,clearCart}=useCart(),{user}=useAuth(),navigate=useNavigate();
  const [form,setForm]=useState({fullName:user?.name||"",phone:"",address:"",city:"",postalCode:""}),[error,setError]=useState("");
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  const submit=async e=>{e.preventDefault();setError("");try{await api.post("/orders",{items:items.map(i=>({product:i.product._id,size:i.size,quantity:i.quantity})),shippingAddress:form});clearCart();navigate("/orders");}catch(err){setError(err.response?.data?.message||"Order failed");}};
  if(!items.length)return <p className="shop-message">Your cart is empty.</p>;
  return <main className="auth-page"><form className="auth-card" onSubmit={submit}><p className="eyebrow">CASH ON DELIVERY</p><h1>Checkout</h1>{error&&<p className="error">{error}</p>}{Object.entries({fullName:"Full name",phone:"Phone",address:"Address",city:"City",postalCode:"Postal code"}).map(([name,label])=><label key={name}>{label}<input name={name} required value={form[name]} onChange={change}/></label>)}<h3>Total: ₹{total.toLocaleString("en-IN")}</h3><p>Payment method: Cash on Delivery</p><button className="primary-btn">PLACE ORDER</button></form></main>;
}
