
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart, Product } from "../context/CartContext";

interface MongoProduct {
  _id: string;
  id?: string;
  name: string;
  price: number;
  image: string;
}

export default function Shop() {
  const { addToCart, cart } = useCart();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("/api/products");
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error("Could not load products");
        }

        const formattedProducts = data.products.map(
          (product: MongoProduct) => ({
            id: String(product._id || product.id),
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
          })
        );

        setProducts(formattedProducts);
      } catch (err) {
        console.error(err);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <main>
      {/* NAVBAR */}
      <nav className="navbar">
        <Link href="/" className="logo">
          THREAD.
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/cart">Cart ({cartCount})</Link>
        </div>
      </nav>

      {/* SHOP SECTION */}
      <section className="products-section">
        <h1>OUR COLLECTION</h1>

        <p className="section-description">
          Find your style. Discover your everyday essentials.
        </p>

        {loading && <p>Loading products...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && products.length === 0 && (
          <p>No products available right now.</p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="products-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <img
                  src={product.image}
                  alt={product.name}
                />

                <h3>{product.name}</h3>

                <p>₹{product.price}</p>

                <button
                  onClick={() =>
                    addToCart({
                      ...product,
                      quantity: 1,
                    })
                  }
                >
                  ADD TO CART
                </button>
                <Link
  href={`/product/${product.id}`}
  className="shop-btn"
>
  VIEW DETAILS
</Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h2>THREAD.</h2>
        <p>Wear your style. Make your statement.</p>
        <p>© 2026 THREAD. All rights reserved.</p>
      </footer>
    </main>
  );
}
