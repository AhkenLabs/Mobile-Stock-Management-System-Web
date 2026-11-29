import React from "react";
import DashboardShell from "../_components/DashboardShell";
import HomePageTable from "../_components/HomePageTable";

const Page = () => {
  return (
    <div className="bg-[#6155F508]">
       <DashboardShell
        title="Inventory Overview"
        instruction="Monitor stock levels, manage sales, and track product availability."
      >
        <HomePageTable/>
      </DashboardShell>
    </div>
  );
};

export default Page;


