"use client";
import { useState } from "react";
import PopUp from "../_components/popUp";
import DashboardShell from "../_components/DashboardShell";
import InputBox from "../_components/inputbox";

const isclicked = false;

const Page = () => {
  const [popUp, setPopup] = useState(isclicked);

  function handleToggle() {
    setPopup((prev) => !prev);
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
        {popUp && (
          <form >
          <PopUp
            text="Add Product"
            height="441px"
            Title="Add New Product"
            Instruction="Enter the product details to add it to inventory."
            hidepopUp={handleToggle}
          >
            <div className="flex flex-col items-center justify-center gap-[33px]">
              <InputBox
                type="text"
                placeholder="Eg:Samsung A15"
                width="w-[660px]"
                label="Product Name"
              />
              <div className="flex gap-[33px]">
                <InputBox
                  type="text"
                  placeholder="Eg:12"
                  width="w-[314px]"
                  label="Quantity"
                />
                <InputBox
                  type="text"
                  placeholder="Eg:35000"
                  width="w-[314px]"
                  label="Price"
                />
              </div>
            </div>
          </PopUp>
        </form>
        )}
      </DashboardShell>
    </div>
  );
};

export default Page;
