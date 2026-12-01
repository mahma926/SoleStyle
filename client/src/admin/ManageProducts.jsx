import { useEffect,useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function ManageProducts() {
  const [products,setProducts]=useState([]),[error,setError]=useState("");
  const load=()=>api.get("/products").then(r=>setProducts(r.data.products)).catch(e=>setError(e.response?.data?.message||"Failed to load"));
  useEffect(()=>{load();},[]);
  const remove=async id=>{if(!confirm("Deactivate this product?"))return;try{await api.delete(`/products/${id}`);load();}catch(e){setError(e.response?.data?.message||"Delete failed");}};
  return <main className="shop-page"><div className="section-heading"><h1>MANAGE PRODUCTS</h1><Link className="primary-btn" to="/admin/products/new">ADD PRODUCT</Link></div>{error&&<p className="error">{error}</p>}{products.map(p=><div className="admin-product" key={p._id}><img src={p.images?.[0]} alt=""/><div><strong>{p.name}</strong><p>{p.brand} · ₹{p.price}</p></div><button onClick={()=>remove(p._id)}>Deactivate</button></div>)}</main>;
}
