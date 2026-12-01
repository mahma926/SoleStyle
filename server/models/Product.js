import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  brand: { type: String, required: true },
  category: { type: String, enum: ["Sneakers", "Sports", "Casual", "Formal"], required: true },
  description: { type: String, default: "" },
  price: { type: Number, required: true, min: 0 },
  originalPrice: { type: Number, default: 0 },
  images: [{ type: String }],
  sizes: [{ size: Number, stock: { type: Number, default: 0, min: 0 } }],
  colors: [{ type: String }],
  isFeatured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
