import React, { Suspense } from "react";
import { getUserRole } from "@/lib/cookie";
import { getProducts } from "@/lib/products";
import DashboardShell from "../_components/DashboardShell";
import HomePageTable from "../_components/HomePageTable";
import InventoryCard from "../_components/InventoryCard";

const LOW_STOCK_THRESHOLD = 3;

async function getStockSummary() {
  const products = await getProducts();

  return {
    totalProducts: products.length,
    availableProducts: products.filter((p) => p.Current_Stock > 0).length,
    lowStockProducts: products.filter(
      (p) => p.Current_Stock > 0 && p.Current_Stock <= LOW_STOCK_THRESHOLD,
    ).length,
    outOfStockProducts: products.filter((p) => p.Current_Stock === 0).length,
  };
}

async function Content() {
  const [role, summary] = await Promise.all([getUserRole(), getStockSummary()]);

  return (
    <DashboardShell
      role={role}
      title="Inventory Overview"
      instruction="Monitor stock levels, manage sales, and track product availability."
    >
      <div className="flex flex-col gap-13.75">
        <div className="flex gap-1.25">
          <InventoryCard
            Count={summary.totalProducts}
            image="/total.png"
            Description="Total Products"
          />
          <InventoryCard
            Count={summary.availableProducts}
            image="/current product.png"
            Description="Available Products"
          />
          <InventoryCard
            Count={summary.lowStockProducts}
            image="/low stock.png"
            Description="Low Stock Products"
          />
          <InventoryCard
            Count={summary.outOfStockProducts}
            image="/out of stock.png"
            Description="Out of Stock Products"
          />
        </div>
        <HomePageTable />
      </div>
    </DashboardShell>
  );
}

function Page() {
  return (
    <div className="bg-[#6155F508]">
      <Suspense fallback={<div className="p-6">Loading dashboard...</div>}>
        <Content />
      </Suspense>
    </div>
  );
}

export default Page;
