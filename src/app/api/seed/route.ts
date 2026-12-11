
import { NextResponse } from "next/server";
import connectDB from "../../lib/mongogb";
import Product from "../../lib/product";

export async function GET() {
  try {
    await connectDB();

    const products = [
      {
        name: "Classic White Oversized Tee",
        price: 699,
        description: "A clean and comfortable oversized white T-shirt.",
        image: "/white-tee.jpg",
        category: "Oversized",
        sizes: ["S", "M", "L", "XL"],
        stock: 20,
      },
      {
        name: "Black Minimal Tee",
        price: 599,
        description: "A timeless black T-shirt for everyday wear.",
        image: "/black-tee.jpg",
        category: "Essentials",
        sizes: ["S", "M", "L", "XL"],
        stock: 20,
      },
      {
        name: "Vintage Graphic Tee",
        price: 799,
        description: "A casual graphic T-shirt with a vintage-inspired look.",
        image: "/graphic-tee.jpg",
        category: "Graphic",
        sizes: ["S", "M", "L", "XL"],
        stock: 15,
      },
      {
        name: "Beige Essential Tee",
        price: 649,
        description: "A versatile beige T-shirt with a minimal design.",
        image: "/beige-tee.jpg",
        category: "Essentials",
        sizes: ["S", "M", "L", "XL"],
        stock: 15,
      },
    ];

    await Product.deleteMany({});
    await Product.insertMany(products);

    return NextResponse.json({
      success: true,
      message: "Products added successfully!",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Failed to add products" },
      { status: 500 }
    );
  }
}
