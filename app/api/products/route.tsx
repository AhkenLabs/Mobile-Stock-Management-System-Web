// app/api/products/route.ts

import { NextResponse } from "next/server";
import { promises as fs } from "fs"; //to reade,write and update the file ,creating new folder
import path from "path";

const filePath = path.join(process.cwd(), "data", "products.json");

type Product = {
  id?:string;
  Product_name: string;
  Initial_Stock: number;
  Current_Stock?: number;
  Price: number;
  Status?: string;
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
    // declared current stock == initail stock when product added
    const product: Product = await request.json();
    const initialQty = Number(product.Initial_Stock);
    const currentQty =
      product.Current_Stock !== undefined && product.Current_Stock !== null
        ? Number(product.Current_Stock)
        : initialQty;

    // Stock status
    function getStockStatus(
      count: number,
    ): "Out of Stock" | "Low Stock" | "In Stock" {
      if (count <= 0) {
        return "Out of Stock";
      }
      if (count < 3) {
        return "Low Stock";
      }
      return "In Stock";
    }
    const derivedStatus =
      product.Status && product.Status.trim() !== ""
        ? product.Status
        : getStockStatus(currentQty);
    if (
      !product.Product_name ||
      product.Initial_Stock === undefined ||
      product.Initial_Stock === null ||
      product.Initial_Stock < 0 ||
      !product.Price
    ) {
      return NextResponse.json(
        {
          status: "error",
          message: "All fields are required",
        },
        { status: 400 },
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

    // Add the new product (with generated id)
    const newProduct = {
      id: crypto.randomUUID(),
      ...product,
    };

    products.push(newProduct);

    // Save all products back into the JSON file
    await fs.writeFile(filePath, JSON.stringify(products, null, 2), "utf-8");

    return NextResponse.json({
      status: "success",
      message: "Product saved successfully",
      data: newProduct,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        status: "error",
        message: "Failed to save product",
      },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  try{
    const body: Product = await request.json();

    if(!body.id){
       return NextResponse.json(
        {status:"error",message:"Product ID is required"},
        {status:400}
       )
    }

    const fileData =await fs.readFile(filePath,"utf-8");
    const products: Record<string,unknown>[] = JSON.parse(fileData);

    const index = products.findIndex((item) =>item.id===body.id);
    if(index===-1){
      return NextResponse.json(
        {status:"error",message:"Product not found"},
        {status:400}
      );
    }

    const updatedProduct = products[index];
    const updatedInitial =
      body.Initial_Stock !== undefined
        ? Number(body.Initial_Stock)
        : Number(updatedProduct.Initial_Stock);
    

     const updatedCurrent =
      body.Current_Stock == updatedProduct.Initial_Stock
        
     
  }catch{

  }
}


export async function DELETE(request: Request) {
  
}
