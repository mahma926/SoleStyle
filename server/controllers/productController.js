import Product from "../models/Product.js";

export async function getProducts(req, res) {
  try {
    const { search, category, sort, featured } = req.query;
    const filter = { isActive: true };
    if (category) filter.category = category;
    if (featured === "true") filter.isFeatured = true;
    if (search) filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { brand: { $regex: search, $options: "i" } }
    ];
    const sortOption = sort === "price-low" ? { price: 1 }
      : sort === "price-high" ? { price: -1 } : { createdAt: -1 };
    const products = await Product.find(filter).sort(sortOption);
    res.json({ count: products.length, products });
  } catch (error) {
    res.status(500).json({ message: "Could not load products", error: error.message });
  }
}

export async function getProduct(req, res) {
  const product = await Product.findOne({ _id: req.params.id, isActive: true });
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json({ product });
}

export async function createProduct(req, res) {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ message: "Product created", product });
  } catch (error) {
    console.error("Create product failed:", error);
    res.status(400).json({
      message: "Invalid product data",
      error: error.message,
      details: error.errors
        ? Object.fromEntries(Object.entries(error.errors).map(([field, issue]) => [field, issue.message]))
        : undefined
    });
  }
}

export async function updateProduct(req, res) {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product updated", product });
  } catch (error) {
    res.status(400).json({ message: "Update failed", error: error.message });
  }
}

export async function deleteProduct(req, res) {
  const product = await Product.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json({ message: "Product deactivated" });
}
