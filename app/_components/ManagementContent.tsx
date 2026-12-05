"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import type { UserRole } from "@/lib/cookie";
import PopUp from "./popUp";
import DashboardShell from "./DashboardShell";
import InputBox from "./inputbox";
import Managementtable from "./managementtable";

type ProductFields = {
  Product_name: string;
  Initial_Stock: number;
  Price: string;
};

export default function ManagementClient({ role }: { role: UserRole }) {
  const [popUp, setPopup] = useState(false);
  const [fields, setfields] = useState<ProductFields>({
    Product_name: "",
    Initial_Stock: 0,
    Price: "",
  });

  function handleToggle() {
    setPopup((prev) => !prev);
  }

  const changeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setfields((prev) => ({
      ...prev,
      [name]: name === "Initial_Stock" ? Number(value) || 0 : value,
    }));
  };

  const submitHandler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const res = await fetch("/api/products", {
      method: "POST",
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
    <DashboardShell
      role={role}
      title="Product Management Dashboard"
      instruction="Add, Edit and Delete Products."
      buttonText="Add New Product +"
      onButtonClick={handleToggle}
    >
      <Managementtable />
      {popUp && (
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
  );
}
