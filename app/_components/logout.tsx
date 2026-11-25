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
    <div className="absolute top-[71px] left-[57px] w-[158px] h-[125px] border rounded-[10px] py-4 px-2 flex flex-col gap-[15px] bg-[#FFFFFF] border-1px border-[#6155F538]">
      <p className="w-[140px] h-[45px] flex flex-col">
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
