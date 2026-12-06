"use client";

import React, { useState } from "react";
import NavigationBar from "./navigationBar";
import Description from "./Description";
import Button from "./button";
import InnerFrame from "./InnerFrame";
import AdminButton from "./adminButton";

interface DashboardShellProps {
  initialOpen?: boolean;
  role: "admin" | "staff";
  title: string;
  instruction: string;
  children: React.ReactNode;
  buttonText?: string;
  onButtonClick?: () => void;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
}

function DashboardShell({
  initialOpen = true,
  role,
  title,
  searchQuery,
  onSearchChange,
  instruction,
  children,
  buttonText,
  onButtonClick,
}: DashboardShellProps) {
  const [isOpen, setIsOpen] = useState(initialOpen);

  function handleToggle() {
    setIsOpen((prev) => !prev);
  }

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[#6155F508]">
      <NavigationBar
        role={role}
        width={isOpen ? "267px" : "45px"}
      />

      <div className="flex flex-1 flex-col">
        <div className="flex h-15 w-full items-center gap-10 border-[0.5px] border-[#6155F580] bg-[#FFFFFF66] px-5">
          <button
            className="flex cursor-pointer items-center justify-center bg-transparent h-12 w-12 rounded-[25px] hover:bg-[#cfd0d2]"
            type="button"
            onClick={handleToggle}
          >
            <img
              src={
                isOpen
                  ? "/navigation bar open.png"
                  : "/navigation bar closed.png"
              }
              className="h-9 w-9 shrink-0"
              alt="Toggle Menu"
            />
          </button>

          {/* search bar was here */}
           <li className=" ml-auto flex justify-center">
                    <AdminButton image="./admin.png" text={role === "admin" ? "Admin" : "Staff"} width="161px" />
                  </li>
        </div>

        <InnerFrame>
          <div className="flex flex-col gap-6">
            <Description Main={title} Instruction={instruction} />
            <div>{children}</div>
          </div>

          {buttonText && (
            <div className="mt-6 flex justify-end">
              <Button
                type="submit"
                width="w-[300px]"
                backgroundColor="bg-[#6155F5]"
                borderColour="border-[#6155F5]"
                text={buttonText}
                onClick={onButtonClick}
              />
            </div>
          )}
        </InnerFrame>
      </div>
    </div>
  );
}

export default DashboardShell;