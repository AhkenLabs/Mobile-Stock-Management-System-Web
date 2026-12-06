"use client";
import React from "react";
import Button from "./button";
import { useRouter } from "next/navigation";

interface LogoutProps {
  role: string;
  email: string;
}

function Logout({ role, email }: LogoutProps) {
  const router = useRouter();

  function handleLogout() {
    router.replace("./");
  }

  return (
    <div className="absolute top-14 right-22 w-39.5 h-31.25 border rounded-[10px] py-4 px-2 flex flex-col gap-[15px] bg-[#FFFFFF] border-1px border-[#6155F538]">
      <p className="w-35 h-11.25 flex flex-col">
        <span className="text-[#050135] text-[16px]">{role}</span>
        <span className="text-[#CCCCCC] text-[14px]">{email}</span>
      </p>
      <Button
        onClick={handleLogout}
        type="button"
        width="w-[140px]"
        backgroundColor="bg-[#6155F5]"
        text="Logout"
      />
    </div>
  );
}

export default Logout;
