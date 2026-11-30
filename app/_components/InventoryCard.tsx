import React from 'react'

interface inventoryProps{
    Count: number;
    Description: string;
    image:string;
}
function InventoryCard ({image,Description,Count}:inventoryProps) {
  return (
    <div className="flex items-center gap-4 w-full h-[105px] px-5 rounded-[20px] bg-white border-[0.5px] border-[#6155F5]/50  transition-transform duration-150 hover:scale-[1.02] active:scale-95 hover:bg-[#ebeaf9]">
  <img src={image} alt={Description} className="w-13 h-13 object-contain rounder-[10px]" />
  <div className="flex flex-col items-center">
    <h1 className="font-semibold text-[24px] text-[#050135] leading-none tracking-[0%] align-middle">{Count}</h1>
    <h3 className="font-semibold text-[14px] text-[#050135] opacity-[0.5] leading-none tracking-[0%] align-middle">{Description}</h3>
  </div>
</div>   
  );
}

export default InventoryCard
