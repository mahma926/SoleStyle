import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import api from "../services/api";

export default function Shop() {
  const [params] = useSearchParams();
  const [search,setSearch] = useState("");
  const [category,setCategory] = useState(params.get("category") || "");
  const [sort,setSort] = useState("newest");
  const [products,setProducts] = useState([]);
  const [error,setError] = useState("");
  useEffect(()=>{ setCategory(params.get("category") || ""); },[params]);
  useEffect(()=>{
    let active=true;
    api.get("/products",{params:{search,category,sort}})
      .then(r=>{if(active)setProducts(r.data.products);})
      .catch(e=>{if(active)setError(e.response?.data?.message || "Could not load products. Is the backend running?");});
    return ()=>{active=false;};
  },[search,category,sort]);
  return <main className="shop-page">
    <div className="shop-header"><p className="eyebrow">THE SOLESTYLE COLLECTION</p><h1>FIND YOUR PERFECT PAIR.</h1><p>Explore footwear designed for every step.</p></div>
    <div className="shop-controls">
      <input className="search-input" placeholder="Search shoes or brands..." value={search} onChange={e=>setSearch(e.target.value)}/>
      <select value={category} onChange={e=>setCategory(e.target.value)}><option value="">All Categories</option><option>Sneakers</option><option>Sports</option><option>Casual</option><option>Formal</option></select>
      <select value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">Newest First</option><option value="price-low">Price: Low to High</option><option value="price-high">Price: High to Low</option></select>
    </div>
    <p className="shop-results">{products.length} products found</p>
    {error && <p className="error">{error}</p>}
    <div className="product-grid shop-grid">{products.map(p=><ProductCard key={p._id} product={p}/>)}</div>
  </main>;
}
