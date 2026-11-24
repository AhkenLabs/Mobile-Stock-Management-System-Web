"use client";

import React from "react";

interface InnerFrameProps {
  children: React.ReactNode;
}

export default function InnerFrame({ children }: InnerFrameProps) {
  return (
    <div className="flex w-full flex-1 flex-col justify-between px-12 py-[58.5px] lg:px-48">
      <div>{children}</div>
    </div>
  );
}
