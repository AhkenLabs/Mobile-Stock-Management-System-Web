"use client"
import { useState } from "react";
import DashboardShell from "../_components/DashboardShell";
const isclicked = false
const Page = () => {
  
  const [popUp,setPopup] = useState(isclicked)
  function handleToggle(){
    setPopup(prev => !prev)
  }
  return (
    <div className="bg-[#6155F508]">
       <DashboardShell
        title="Product Management Dashboard"
        instruction="Add, Edit and Delete Products."
        buttonText="Add New Product +"
        onButtonClick={handleToggle}
      >
        <h1>TABLE</h1>
        {popUp &&(
          <h1>Add product</h1>
        )}
      </DashboardShell>
    </div>
  );
};

export default Page;
