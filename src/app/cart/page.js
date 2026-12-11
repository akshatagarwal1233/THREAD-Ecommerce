
"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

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

      {/* CART SECTION */}
      <section className="cart-section">
        <h1>YOUR CART</h1>

        {cart.length === 0 ? (
          <div>
            <p>Your cart is currently empty.</p>

            <Link href="/shop" className="shop-btn">
              CONTINUE SHOPPING
            </Link>
          </div>
        ) : (
          <>
            {/* CART ITEMS */}
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-item-details">
                  <h3>{item.name}</h3>

                  <p>₹{item.price}</p>

                  {/* QUANTITY */}
                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity - 1
                        )
                      }
                      disabled={item.quantity === 1}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  {/* REMOVE BUTTON */}
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    REMOVE
                  </button>
                </div>

                <p>
                  ₹{item.price * item.quantity}
                </p>
              </div>
            ))}

            {/* CART TOTAL */}
            <div className="cart-total">
              <h2>Total: ₹{total}</h2>
            </div>

            {/* CHECKOUT BUTTON */}
            <div className="checkout-section">
              <button
                className="checkout-btn"
                onClick={() =>
                  alert("Checkout coming soon!")
                }
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          </>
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
