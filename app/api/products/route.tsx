import { NextResponse } from "next/server";
import {
  CreateProduct,
  DeleteProduct,
  getProducts,
  update,
  type Product,
} from "@/lib/products";

// GET /api/products — Fetch all products
export async function GET() {
  try {
    const products = await getProducts();
    return NextResponse.json(
      {
        status: "success",
        data: products,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to fetch products",
      },
      { status: 500 },
    );
  }
}

// POST /api/products — Create a new product
export async function POST(request: Request) {
  try {
    const body: Product = await request.json();
    const createdProduct = await CreateProduct(body);

    return NextResponse.json(
      {
        status: "success",
        message: "Product created successfully",
        data: createdProduct,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/products error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to create product";

    return NextResponse.json(
      {
        status: "error",
        message,
      },
      { status: 400 },
    );
  }
}

// PUT /api/products — Update an existing product
export async function PUT(request: Request) {
  try {
    const body: Product = await request.json();
    const updatedProduct = await update(body);

    return NextResponse.json(
      {
        status: "success",
        message: "Product updated successfully",
        data: updatedProduct,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("PUT /api/products error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to update product";

    return NextResponse.json(
      {
        status: "error",
        message,
      },
      { status: 400 },
    );
  }
}

// DELETE /api/products — Delete a product by id
export async function DELETE(request: Request) {
  try {
    const body: { id?: string; productId?: string } = await request.json();
    const targetId = body.id ?? body.productId;

    if (!targetId) {
      return NextResponse.json(
        {
          status: "error",
          message: "Product ID is required",
        },
        { status: 400 },
      );
    }

    const deletedProduct = await DeleteProduct(targetId);

    return NextResponse.json(
      {
        status: "success",
        message: "Product deleted successfully",
        data: deletedProduct,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("DELETE /api/products error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to delete product";

    return NextResponse.json(
      {
        status: "error",
        message,
      },
      { status: 400 },
    );
  }
}