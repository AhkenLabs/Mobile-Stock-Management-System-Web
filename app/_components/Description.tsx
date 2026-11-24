import React from "react";

interface DescriptionProps {
  Main: string;
  Instruction: string;
}

function Description({ Main, Instruction }: DescriptionProps) {
  return (
    <div>
      <p className="flex flex-col gap-[10px] opacity-100">
        <span className="font-medium text-[20px] text-[#050135]">{Main}</span>
        <span className="font-medium text-[14px] text-[#AEAEB2]">
          {Instruction}
        </span>
      </p>
    </div>
  );
}

export default Description;
