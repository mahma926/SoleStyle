import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    name: String,
    image: String,
    size: Number,
    quantity: { type: Number, min: 1 },
    price: { type: Number, min: 0 }
  }],
  shippingAddress: {
    fullName: String, phone: String, address: String, city: String, postalCode: String
  },
  totalAmount: { type: Number, required: true, min: 0 },
  paymentMethod: { type: String, enum: ["COD"], default: "COD" },
  paymentStatus: { type: String, default: "Pending" },
  status: { type: String, enum: ["Placed", "Confirmed", "Shipped", "Delivered", "Cancelled"], default: "Placed" }
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
