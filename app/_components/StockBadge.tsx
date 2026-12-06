import React from 'react'

interface Stockbadgeprops{
    text:string;
    borderColour:string;
    backgroundColour:string;
    textColour:string;
}

function StockBadge ({text,borderColour,backgroundColour,textColour}:Stockbadgeprops) {
  return (
    <div className={`justify-center items-center w-[161px] h-[26px] font-bold border border-solid rounded-[28px] ${borderColour} ${backgroundColour} ${textColour}`}>
         {text}
    </div>
  )
}

export default StockBadge
