
import { NextResponse } from "next/server";
import connectDB from "@/app/lib/mongogb";
import Product from "@/app/lib/product";

export async function GET() {
  try {
    await connectDB();

    const products = await Product.find();

    return NextResponse.json({
      success: true,
      products,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Could not fetch products",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();
    const product = await Product.create(body);

    return NextResponse.json(
      {
        success: true,
        product,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Could not add product",
      },
      { status: 500 }
    );
  }
}
