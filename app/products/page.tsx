import React, { Suspense } from "react";
import { getUserRole } from "@/lib/cookie";
import DashboardShell from "../_components/DashboardShell";
import SalesPageTable from "../_components/SalesPageTable";

async function Content() {
  const role = await getUserRole();
  return (
    <DashboardShell
      role={role}
      title="Sales Dashboard"
      instruction="Manage product sales, returns and stock levels."
    >
      <SalesPageTable />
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
