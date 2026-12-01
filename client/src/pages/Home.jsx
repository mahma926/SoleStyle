import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import api from "../services/api";

const categories = [
  { name:"Sneakers", image:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700" },
  { name:"Sports", image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700" },
  { name:"Casual", image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700" }
];

export default function Home() {
  const [products, setProducts] = useState([]);
  useEffect(() => { api.get("/products", { params:{ featured:true } }).then(r=>setProducts(r.data.products)).catch(console.error); }, []);
  return <main>
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">THE NEW FOOTWEAR COLLECTION</p>
        <h1>WALK YOUR<br/><span>OWN WAY.</span></h1>
        <p className="hero-description">Discover footwear that defines your personality. Premium comfort. Timeless style. Everyday confidence.</p>
        <Link to="/shop" className="primary-btn">EXPLORE COLLECTION <ArrowRight size={18}/></Link>
        <div className="hero-stats"><div><strong>100%</strong><span>Style focused</span></div><div><strong>24/7</strong><span>Online shopping</span></div></div>
      </div>
      <div className="hero-image"><img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200" alt="Featured sneaker"/><div className="image-caption"><span>SOLESTYLE COLLECTION</span><span>01 / 03</span></div></div>
    </section>
    <section className="section">
      <div className="section-heading"><div><p className="eyebrow">FIND YOUR FIT</p><h2>SHOP BY CATEGORY.</h2></div><Link to="/shop" className="text-link">VIEW ALL <ArrowUpRight size={17}/></Link></div>
      <div className="category-grid">{categories.map(c=><Link key={c.name} to={`/shop?category=${c.name}`} className="category-card"><img src={c.image} alt={c.name}/><div className="category-overlay"><h3>{c.name}</h3><ArrowUpRight/></div></Link>)}</div>
    </section>
    <section className="section products-section">
      <div className="section-heading"><div><p className="eyebrow">HANDPICKED FOR YOU</p><h2>BEST SELLERS.</h2></div><Link to="/shop" className="text-link">SHOP ALL <ArrowUpRight size={17}/></Link></div>
      {products.length ? <div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p._id} product={p}/>)}</div> : <p className="muted">Start the backend and seed the database to display products.</p>}
    </section>
    <section className="promo-section"><div><p className="eyebrow">YOUR STYLE. YOUR RULES.</p><h2>MAKE EVERY<br/>STEP COUNT.</h2><p>Find the perfect pair for every moment of your life.</p><Link to="/shop" className="white-btn">DISCOVER MORE <ArrowRight size={18}/></Link></div></section>
  </main>;
}
