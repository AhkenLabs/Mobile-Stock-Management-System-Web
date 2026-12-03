"use client";
import { ChangeEvent, FormEvent, Suspense, useState } from "react";
import PopUp from "../_components/popUp";
import DashboardShell from "../_components/DashboardShell";
import InputBox from "../_components/inputbox";
import Table from "../_components/table";
import Managementtable from "../_components/managementtable";
import { getUserRole } from "@/lib/role";

// Add new product button default stage
const isclicked = false;

const Page = async () => {
  const role = await getUserRole();
  // pop-up function
  const [popUp, setPopup] = useState(isclicked);
  function handleToggle() {
    setPopup((prev) => !prev);
  }
  // Product Details
  type ProductFields = {
    Product_name: string;
    Initial_Stock: number;
    Price: string;
  };

  const [fields, setfields] = useState<ProductFields>({
    Product_name: "",
    Initial_Stock: 0,
    Price: "",
  });

  const changeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setfields((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  // Form Submit Handler
  const submitHandler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // send fields to json file with a api key
    const res = await fetch("/api/products", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(fields),
    });

    const result = await res.json();
    console.log(result);
    if (!res.ok) {
      throw new Error(result.error || "Failed to save product");
    }

    setfields({
      Product_name: "",
      Initial_Stock: 0,
      Price: "",
    });

    setPopup(false);
  };

  return (
    <div className="bg-[#6155F508]">
       <Suspense fallback={<div className="p-6">Loading dashboard...</div>}>
      <DashboardShell
        role={role}
        title="Product Management Dashboard"
        instruction="Add, Edit and Delete Products."
        buttonText="Add New Product +"
        onButtonClick={handleToggle} //Add new product button
      >
        {/* Product Table */}
        <Managementtable/>
        {popUp && (
          // product details
          <form onSubmit={submitHandler}>
            <PopUp
              text="Add Product"
              height="441px"
              Title="Add New Product"
              Instruction="Enter the product details to add it to inventory."
              hidepopUp={handleToggle}
            >
              <div className="flex flex-col items-center justify-center gap-8.25">
                <InputBox
                  name="Product_name"
                  type="text"
                  placeholder="Eg:Samsung A15"
                  width="w-[660px]"
                  label="Product Name"
                  value={fields.Product_name}
                  onChange={changeHandler}
                />
                <div className="flex gap-8.25">
                  <InputBox
                    name="Initial_Stock"
                    type="text"
                    placeholder="Eg:12"
                    width="w-[314px]"
                    label="Quantity"
                    value={fields.Initial_Stock}
                    onChange={changeHandler}
                  />
                  <InputBox
                    name="Price"
                    type="text"
                    placeholder="Eg:35000"
                    width="w-[314px]"
                    label="Price"
                    value={fields.Price}
                    onChange={changeHandler}
                  />
                </div>
              </div>
            </PopUp>
          </form>
        )}
      </DashboardShell>
      </Suspense>
    </div>
  );
};

export default Page;
