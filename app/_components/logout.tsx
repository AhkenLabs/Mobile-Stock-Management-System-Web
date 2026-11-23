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
    router.replace("/signIn");
  }

  return (
    <div className="w-[158px] h-[121px] absolute left-[57px] top-[71px] z-50 bg-[#FFFFFF] border border-[#6155F5]/22 rounded-[10px] p-3 flex flex-col justify-between shadow-md">
      <p className="w-[140px] h-[45px] flex flex-col">
        <span className="text-[#050135] text-[16px]">{role}</span>
        <span className="text-[#CCCCCC] text-[14px]">{email}</span>
      </p>
      <Button
        onClick={handleLogout}
        type="button"
        width="w-[81px]"
        backgroundColor="bg-[#6155F5]"
        text="Logout"
      />
    </div>
  );
}

export default Logout;
