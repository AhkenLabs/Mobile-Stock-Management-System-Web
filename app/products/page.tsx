import React, { Suspense } from "react";
import { getUserRole } from "@/lib/role";
import DashboardShell from "../_components/DashboardShell";
import SalesPageTable from "../_components/SalesPageTable";


const Page = async () => {
  const role = await getUserRole();
  return (
    <div className="bg-[#6155F508]">
      <Suspense fallback={<div className="p-6">Loading dashboard...</div>}>
       <DashboardShell
        role={role}
        title="Sales Dashboard"
        instruction="Manage product sales, returns and stock levels."
      >
        <SalesPageTable/>
      </DashboardShell>
      </Suspense>
    </div>
  );
};

export default Page;

