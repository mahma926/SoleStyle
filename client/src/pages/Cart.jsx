import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const {items,removeItem,total}=useCart();
  return <main className="shop-page"><div className="shop-header"><p className="eyebrow">YOUR SELECTION</p><h1>SHOPPING BAG.</h1></div>
    {!items.length?<p className="shop-message">Your cart is empty. <Link to="/shop">Continue shopping</Link></p>:<>
      <div className="cart-list">{items.map(i=><div className="cart-row" key={i.product._id+i.size}><img src={i.product.images?.[0]} alt={i.product.name}/><div><h3>{i.product.name}</h3><p>Size: {i.size} · Quantity: {i.quantity}</p><strong>₹{(i.product.price*i.quantity).toLocaleString("en-IN")}</strong></div><button onClick={()=>removeItem(i.product._id,i.size)}>Remove</button></div>)}</div>
      <div className="cart-total"><h2>Total: ₹{total.toLocaleString("en-IN")}</h2><Link className="primary-btn" to="/checkout">PROCEED TO CHECKOUT</Link></div>
    </>}
  </main>;
}
