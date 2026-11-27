// app/api/products/route.ts

import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "products.json");

type Product = {
  Product_name: string;
  Quantity: number;
  Price: string;
};

export async function GET() {
  try {
    const fileData = await fs.readFile(filePath, "utf-8");
    const products = JSON.parse(fileData);

    return NextResponse.json({
      status: "success",
      data: products,
    });
  } catch {
    return NextResponse.json({
      status: "success",
      data: [],
    });
  }
}

export async function POST(request: Request) {
  try {
    const product: Product = await request.json();

    if (
      !product.Product_name ||
      !product.Quantity ||
      !product.Price
    ) {
      return NextResponse.json(
        {
          status: "error",
          message: "All fields are required",
        },
        { status: 400 }
      );
    }

    // Create the data folder if it does not exist
    await fs.mkdir(path.dirname(filePath), { recursive: true });

    let products: (Product & { id: string })[] = [];

    // Read existing products, if the JSON file already exists
    try {
      const fileData = await fs.readFile(filePath, "utf-8");
      products = JSON.parse(fileData);
    } catch {
      products = [];
    }

    // Add the new product
    products.push({
      id: crypto.randomUUID(),
      ...product,
    });

    // Save all products back into the JSON file
    await fs.writeFile(
      filePath,
      JSON.stringify(products, null, 2),
      "utf-8"
    );

    return NextResponse.json({
      status: "success",
      message: "Product saved successfully",
      data: product,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        status: "error",
        message: "Failed to save product",
      },
      { status: 500 }
    );
  }
}