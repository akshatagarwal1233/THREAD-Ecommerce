
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCart } from "../../context/CartContext";

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
}

export default function ProductDetails() {
  const params = useParams();
  const id = params.id as string;

  const { addToCart, cart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await fetch(`/api/products/${id}`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error("Product not found");
        }

        setProduct(data.product);
      } catch (err) {
        console.error(err);
        setError("Unable to load this product.");
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchProduct();
  }, [id]);

  return (
    <main>
      <nav className="navbar">
        <Link href="/" className="logo">THREAD.</Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/cart">Cart ({cartCount})</Link>
        </div>
      </nav>

      <section className="products-section">
        {loading && <p>Loading product...</p>}

        {error && <p>{error}</p>}

        {product && (
          <div className="product-details">
            <img
              src={product.image}
              alt={product.name}
              className="details-image"
            />

            <div className="details-info">
              <h1>{product.name}</h1>

              <h2>₹{product.price}</h2>

              <p>
                {product.description ||
                  "A perfect addition to your everyday wardrobe."}
              </p>

              <button
                className="checkout-btn"
                onClick={() =>
                  addToCart({
                    id: product._id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1,
                  })
                }
              >
                ADD TO CART
              </button>

              <p>
                <Link href="/shop">← Back to Shop</Link>
              </p>
            </div>
          </div>
        )}
      </section>

      <footer className="footer">
        <h2>THREAD.</h2>
        <p>Wear your style. Make your statement.</p>
        <p>© 2026 THREAD. All rights reserved.</p>
      </footer>
    </main>
  );
}
