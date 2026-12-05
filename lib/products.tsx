import "server-only";
import fs from "fs/promises";
import path from "path";

export interface Product {
  id: string;
  Product_name: string;
  Initial_Stock: number;
  Current_Stock: number;
  Price: number;
  Status?: string;
}
export async function getProducts(): Promise<Product[]> {
  const filePath = path.join(process.cwd(), "data", "products.json");
  const raw = await fs.readFile(filePath, "utf-8");
  const parsed = JSON.parse(raw);

  // Supports either a top-level array [...] or an object { products: [...] }
  return Array.isArray(parsed) ? parsed : parsed.products ?? [];
}
