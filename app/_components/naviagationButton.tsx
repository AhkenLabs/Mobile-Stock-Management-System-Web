"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavigationButtonProps {
  image: string;
  text?: string;
  width?: "45px" | "267px";
  link: string;
}

function NavigationButton({
  image,
  text,
  width = "45px",
  link,
}: NavigationButtonProps) {
  const pathName = usePathname();
  const isActive = link === "/" ? pathName === "/" : pathName.startsWith(link);

  return (
    <Link
      href={link}
      aria-label={text || "Navigation"}
      className={`
        group
        ${width === "45px" ? "w-11.25" : "w-66.75"}
        h-8.75
        border-[0.5px] border-white
        rounded-[10px]
        flex items-center justify-center
        top-35.25 left-1.75 opacity-100
        transition-transform duration-150 hover:scale-[1.02] active:scale-95
        gap-9
        cursor-pointer
        ${
          isActive
            ? "bg-[#6155F51F] shadow-[inset_0px_4px_4px_0px_#00000040]"
            : "bg-[#cdcdef1a] hover:bg-[#6155F51F] hover:shadow-[inset_0px_4px_4px_0px_#00000040]"
        }
      `}
    >
      <img src={image} alt="" className="w-5 h-5" />
      {width === "267px" && text && (
        <span
          className={`w-27.5 h-6 flex items-center opacity-100 font-['Poppins'] font-medium text-[16px] leading-none tracking-normal align-middle ${
            isActive
              ? "text-[#6155F5]"
              : "text-[#050135BD] group-hover:text-[#6155F5]"
          }`}
        >
          {text}
        </span>
      )}
    </Link>
  );
}

export default NavigationButton;