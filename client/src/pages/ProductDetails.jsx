import { useEffect,useState } from "react";
import { useParams,useNavigate } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id }=useParams(), navigate=useNavigate();
  const { addItem }=useCart();
  const [product,setProduct]=useState(null),[size,setSize]=useState(""),[error,setError]=useState("");
  useEffect(()=>{api.get(`/products/${id}`).then(r=>setProduct(r.data.product)).catch(()=>setError("Product not found."));},[id]);
  if(error)return <p className="shop-message">{error}</p>;
  if(!product)return <p className="shop-message">Loading product...</p>;
  return <main className="product-details">
    <div className="details-image"><img src={product.images?.[0]} alt={product.name}/></div>
    <div className="details-info"><p className="eyebrow">{product.brand}</p><h1>{product.name}</h1><p>{product.category}</p><h2>₹{product.price.toLocaleString("en-IN")}</h2><p className="details-description">{product.description}</p>
      <h4>SELECT SIZE (UK)</h4><div className="size-grid">{product.sizes.map(s=><button key={s.size} disabled={s.stock<1} className={Number(size)===s.size?"selected-size":""} onClick={()=>setSize(String(s.size))}>{s.size}</button>)}</div>
      <p className="stock-info">{product.sizes.reduce((n,s)=>n+s.stock,0)} pairs available across sizes</p>
      <button className="primary-btn" disabled={!size} onClick={()=>{addItem(product,Number(size));navigate("/cart");}}>ADD TO BAG</button>
      <div className="product-description-extra"><h4>PRODUCT INFORMATION</h4><p>Brand: {product.brand}</p><p>Colors: {product.colors.join(", ")}</p></div>
    </div>
  </main>;
}
