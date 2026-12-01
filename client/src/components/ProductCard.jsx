import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

export default function ProductCard({ product }) {
  return <article className="product-card">
    <Link to={`/product/${product._id}`} className="product-image">
      <img src={product.images?.[0] || "https://placehold.co/600x600?text=SoleStyle"} alt={product.name}/>
      {product.isFeatured && <span className="product-tag">FEATURED</span>}
    </Link>
    <div className="product-info">
      <p className="product-category">{product.category}</p>
      <Link to={`/product/${product._id}`}><h3>{product.name}</h3></Link>
      <p className="product-brand">{product.brand}</p>
      <div className="product-bottom"><strong>₹{product.price.toLocaleString("en-IN")}</strong><Link to={`/product/${product._id}`} aria-label="View product"><Heart size={18}/></Link></div>
    </div>
  </article>;
}
