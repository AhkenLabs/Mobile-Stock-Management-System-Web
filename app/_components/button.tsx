import React from 'react';
// common button
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  text: string;
  width?: string;
  backgroundColor?: string; 
  borderColour?: string; 
  textColour?: string; 
  HoverbackgroundColor?: string; 
  HoverborderColour?: string; 
  Height?:string;
}


function Button({
  type = 'button',
  className = '',
  text,
  width = 'w-full',
  backgroundColor = 'bg-[#6155F5]',
  borderColour = 'border-[#6155F5]',
  HoverbackgroundColor = 'hover:bg-[#402bb5]',
  HoverborderColour = 'hover:border-[#402bb5]',
  textColour = 'text-white',
  Height = "h-10.5",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`
        ${width}
        ${Height}
        ${textColour}
        ${backgroundColor}
        ${borderColour}
       ${HoverbackgroundColor}
       ${HoverborderColour} 
        border
        transition-transform duration-150 hover:scale-[1.02] active:scale-95
        rounded-[10px]
        px-7
        py-2
        shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]
        cursor-pointer
        flex
        text-[14px]
        items-center
        justify-center
        ${className}
      `}
      {...props}
    >
      {text}
      
    </button>
  );
}

export default Button;

