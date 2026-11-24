import React from "react";
import DashboardShell from "../_components/DashboardShell";

const Page = () => {
  return (
    <div className="bg-[#6155F508]">
       <DashboardShell
        title="Inventory Overview"
        instruction="Monitor stock levels, manage sales, and track product availability."
      >
        <h1>TABLE</h1>
      </DashboardShell>
    </div>
  );
};

export default Page;


