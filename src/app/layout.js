
import { CartProvider } from "./context/CartContext";
import "./globals.css";

export const metadata = {
  title: "THREAD | Fashion Store",
  description: "Discover clothing that fits your everyday style.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
