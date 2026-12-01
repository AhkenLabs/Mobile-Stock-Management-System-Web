import React from "react";
import { getUserRole } from "@/lib/role";
import DashboardShell from "../_components/DashboardShell";
import HomePageTable from "../_components/HomePageTable";
import InventoryCard from "../_components/InventoryCard";


const Page = async () => {
  const role = await getUserRole();
  

  return (
    <div className="bg-[#6155F508]">
      <DashboardShell
        role={role}
        title="Inventory Overview"
        instruction="Monitor stock levels, manage sales, and track product availability."
      >
        <div className="flex flex-col gap-13.75">
          <div className="flex gap-1.25">
            <InventoryCard Count={2} image="/total.png" Description="Total Products" />
            <InventoryCard Count={2} image="/current product.png" Description="Total Products" />
            <InventoryCard Count={2} image="/low stock.png" Description="Total Products" />
            <InventoryCard Count={2} image="/out of stock.png" Description="Total Products" />
          </div>
          <HomePageTable />
        </div>
      </DashboardShell>
    </div>
  );
};

export default Page;