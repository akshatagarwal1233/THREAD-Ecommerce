
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
}

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function fetchProducts() {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();

      if (data.success) {
        setProducts(data.products);
      }
    } catch {
      setMessage("Could not load products.");
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function resetForm() {
    setName("");
    setPrice("");
    setImage("");
    setEditingId(null);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const url = editingId
        ? `/api/products/${editingId}`
        : "/api/products";

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          price: Number(price),
          image,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Something went wrong.");
      }

      setMessage(editingId ? "Product updated!" : "Product added!");
      resetForm();
      await fetchProducts();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(product: Product) {
    setName(product.name);
    setPrice(String(product.price));
    setImage(product.image);
    setEditingId(product._id);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not delete product.");
      }

      setMessage("Product deleted!");
      await fetchProducts();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    }
  }

  return (
    <main className="admin-page">
      <nav className="navbar">
        <Link href="/" className="logo">THREAD.</Link>
        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
        </div>
      </nav>

      <section className="products-section">
        <h1>Admin Dashboard</h1>
        <p>Manage your THREAD products here.</p>

        <form onSubmit={handleSubmit} className="admin-form">
          <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>

          <input
            type="text"
            placeholder="Product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            min="1"
            required
          />

          <input
            type="url"
            placeholder="Product image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
          />

          <button type="submit" className="checkout-btn" disabled={loading}>
            {loading
              ? "PLEASE WAIT..."
              : editingId
                ? "UPDATE PRODUCT"
                : "ADD PRODUCT"}
          </button>

          {editingId && (
            <button type="button" onClick={resetForm}>
              CANCEL
            </button>
          )}

          {message && <p>{message}</p>}
        </form>

        <h2>All Products ({products.length})</h2>

        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product._id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>

              <button onClick={() => handleEdit(product)}>
                EDIT
              </button>

              <button onClick={() => handleDelete(product._id)}>
                DELETE
              </button>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <h2>THREAD.</h2>
        <p>Wear your style. Make your statement.</p>
      </footer>
    </main>
  );
}
