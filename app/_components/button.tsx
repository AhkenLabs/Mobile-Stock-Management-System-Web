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
}


function Button({
  type = 'button',
  className = '',
  text,
  width = 'w-full',
  backgroundColor = 'bg-[#6155F5]',
  borderColour = 'border-[#6155F5]',
  textColour = 'text-white',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`
        ${width}
        h-10.5
        ${textColour}
        ${backgroundColor}
        ${borderColour}
        hover:bg-[#402bb5]
        hover:border-[#402bb5]
        // border border-[#6155F5]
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

