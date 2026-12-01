import Order from "../models/Order.js";
import Product from "../models/Product.js";

export async function createOrder(req, res) {
  try {
    const { items, shippingAddress } = req.body;
    if (!Array.isArray(items) || items.length === 0 || !shippingAddress?.fullName || !shippingAddress?.phone || !shippingAddress?.address || !shippingAddress?.city || !shippingAddress?.postalCode) {
      return res.status(400).json({ message: "Order items and complete shipping address are required" });
    }

    let totalAmount = 0;
    const verifiedItems = [];

    for (const item of items) {
      const product = await Product.findOne({ _id: item.product, isActive: true });
      if (!product) return res.status(400).json({ message: "A selected product is unavailable" });
      const sizeEntry = product.sizes.find(s => s.size === Number(item.size));
      const quantity = Number(item.quantity);
      if (!sizeEntry || !Number.isInteger(quantity) || quantity < 1 || sizeEntry.stock < quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${product.name}, size ${item.size}` });
      }
      totalAmount += product.price * quantity;
      verifiedItems.push({
        product: product._id, name: product.name, image: product.images[0] || "",
        size: Number(item.size), quantity, price: product.price
      });
    }

    // Re-check and decrement stock before saving the order.
    for (const item of verifiedItems) {
      const result = await Product.updateOne(
        { _id: item.product, sizes: { $elemMatch: { size: item.size, stock: { $gte: item.quantity } } } },
        { $inc: { "sizes.$.stock": -item.quantity } }
      );
      if (!result.modifiedCount) {
        return res.status(409).json({ message: `Stock changed for ${item.name}. Please refresh your cart.` });
      }
    }

    const order = await Order.create({
      user: req.user._id, items: verifiedItems, shippingAddress,
      totalAmount, paymentMethod: "COD", paymentStatus: "Pending"
    });
    res.status(201).json({ message: "Order placed successfully", order });
  } catch (error) {
    res.status(500).json({ message: "Could not place order", error: error.message });
  }
}

export async function myOrders(req, res) {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ orders });
}

export async function allOrders(req, res) {
  const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
  res.json({ orders });
}

export async function updateOrderStatus(req, res) {
  const allowed = ["Confirmed", "Shipped", "Delivered", "Cancelled"];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: "Invalid order status" });
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ message: "Order not found" });
  res.json({ message: "Order status updated", order });
}
