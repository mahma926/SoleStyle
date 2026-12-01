import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function AddProduct() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", brand: "", category: "Sneakers", description: "",
    price: "", originalPrice: "", image: "", sizes: "7,8,9", stock: "10"
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const change = (e) => {
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    const price = Number(form.price);
    const originalPrice = form.originalPrice.trim() === "" ? 0 : Number(form.originalPrice);
    const stock = Number(form.stock);
    const sizeValues = form.sizes.split(",").map((value) => value.trim()).filter(Boolean);
    const sizes = sizeValues.map((value) => Number(value));

    if (!form.name.trim() || !form.brand.trim() || !form.image.trim()) {
      setError("Please enter product name, brand, and image URL.");
      return;
    }
    if (!Number.isFinite(price) || price < 0) {
      setError("Price must be a valid number greater than or equal to 0.");
      return;
    }
    if (!Number.isFinite(originalPrice) || originalPrice < 0) {
      setError("Original price must be a valid number greater than or equal to 0.");
      return;
    }
    if (!Number.isInteger(stock) || stock < 0) {
      setError("Stock per size must be a whole number (0 or more).");
      return;
    }
    if (sizes.length === 0 || sizes.some((size) => !Number.isFinite(size) || size <= 0)) {
      setError("Enter valid shoe sizes separated by commas, for example: 7,8,9,10.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      brand: form.brand.trim(),
      category: form.category,
      description: form.description.trim(),
      price,
      originalPrice,
      images: [form.image.trim()],
      sizes: sizes.map((size) => ({ size, stock })),
      colors: ["Black", "White"],
      isFeatured: false,
      isActive: true
    };

    try {
      setSaving(true);
      await api.post("/products", payload);
      navigate("/admin/products", { state: { message: "Product added successfully." } });
    } catch (err) {
      const response = err.response?.data;
      const detail = response?.error || response?.message;
      setError(detail || err.message || "Could not create product. Check that the backend server is running.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <h1>Add Shoe</h1>
        {error && <p className="error" role="alert">{error}</p>}
        {[
          ["name", "Product name", "text"],
          ["brand", "Brand", "text"],
          ["description", "Description", "text"],
          ["price", "Price", "number"],
          ["originalPrice", "Original price", "number"],
          ["image", "Image URL", "url"],
          ["sizes", "Sizes (comma separated)", "text"],
          ["stock", "Stock per size", "number"]
        ].map(([name, label, type]) => (
          <label key={name}>
            {label}
            <input
              name={name}
              type={type}
              min={type === "number" ? "0" : undefined}
              step={type === "number" ? "any" : undefined}
              required={name !== "originalPrice"}
              value={form[name]}
              onChange={change}
            />
          </label>
        ))}
        <label>
          Category
          <select name="category" value={form.category} onChange={change}>
            <option>Sneakers</option>
            <option>Sports</option>
            <option>Casual</option>
            <option>Formal</option>
          </select>
        </label>
        <button className="primary-btn" type="submit" disabled={saving}>
          {saving ? "SAVING..." : "SAVE PRODUCT"}
        </button>
      </form>
    </main>
  );
}
