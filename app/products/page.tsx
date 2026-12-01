import React from "react";
import { getUserRole } from "@/lib/role";
import DashboardShell from "../_components/DashboardShell";
import SalesPageTable from "../_components/SalesPageTable";


const role = await getUserRole();
const Page = () => {
  return (
    <div className="bg-[#6155F508]">
       <DashboardShell
        role={role}
        title="Sales Dashboard"
        instruction="Manage product sales, returns and stock levels."
      >
        <SalesPageTable/>
      </DashboardShell>
    </div>
  );
};

export default Page;

