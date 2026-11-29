import React from "react";
import DashboardShell from "../_components/DashboardShell";
import SalesPageTable from "../_components/SalesPageTable";

const Page = () => {
  return (
    <div className="bg-[#6155F508]">
       <DashboardShell
        title="Sales Dashboard"
        instruction="Manage product sales, returns and stock levels."
      >
        <SalesPageTable/>
      </DashboardShell>
    </div>
  );
};

export default Page;

