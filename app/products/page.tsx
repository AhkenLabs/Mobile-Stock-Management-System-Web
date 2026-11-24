import React from "react";
import DashboardShell from "../_components/DashboardShell";

const Page = () => {
  return (
    <div className="bg-[#6155F508]">
       <DashboardShell
        title="Sales Dashboard"
        instruction="Manage product sales, returns and stock levels."
      >
        <h1>TABLE</h1>
      </DashboardShell>
    </div>
  );
};

export default Page;

