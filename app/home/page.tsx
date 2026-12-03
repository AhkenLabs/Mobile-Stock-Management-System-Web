import React, { Suspense } from "react";
import fs from "fs/promises";
import path from "path";
import { getUserRole } from "@/lib/role";
import DashboardShell from "../_components/DashboardShell";
import HomePageTable from "../_components/HomePageTable";
import InventoryCard from "../_components/InventoryCard";

interface Product {
  id: string | number;
  name: string;
  Current_Stock: number;
  price?: number;
}

const LOW_STOCK_THRESHOLD = 3;

async function getProducts(): Promise<Product[]> {
  const filePath = path.join(process.cwd(), "data", "products.json");
  const raw = await fs.readFile(filePath, "utf-8");
  const parsed = JSON.parse(raw);

  // Supports either a top-level array [...] or an object { products: [...] }
  return Array.isArray(parsed) ? parsed : parsed.products ?? [];
}

const Page = async () => {
  const role = await getUserRole();
  const products = await getProducts();

  const totalProducts = products.length;
  const availableProducts = products.filter((p) => p.Current_Stock > 0).length;
  const lowStockProducts = products.filter(
    (p) => p.Current_Stock > 0 && p.Current_Stock <= LOW_STOCK_THRESHOLD
  ).length;
  const outOfStockProducts = products.filter((p) => p.Current_Stock === 0).length;

  return (
    <div className="bg-[#6155F508]">
      <Suspense fallback={<div className="p-6">Loading dashboard...</div>}>
      <DashboardShell
        role={role}
        title="Inventory Overview"
        instruction="Monitor stock levels, manage sales, and track product availability."
      >
        <div className="flex flex-col gap-13.75">
          <div className="flex gap-1.25">
            <InventoryCard Count={totalProducts} image="/total.png" Description="Total Products" />
            <InventoryCard Count={availableProducts} image="/current product.png" Description="Available Products" />
            <InventoryCard Count={lowStockProducts} image="/low stock.png" Description="Low Stock Products" />
            <InventoryCard Count={outOfStockProducts} image="/out of stock.png" Description="Out of Stock Products" />
          </div>
          <HomePageTable />
        </div>
      </DashboardShell>
      </Suspense>
    </div>
  );
};

export default Page;