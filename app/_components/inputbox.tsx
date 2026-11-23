import React from 'react';

interface InputBoxProps {
  type?: React.HTMLInputTypeAttribute;
  placeholder?: string;
  width?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function InputBox({ type = 'text', placeholder, width,value,onChange }: InputBoxProps) {
  return (
    <div>
      <input type={type} placeholder={placeholder} value={value} onChange={onChange}
      className={`
        ${width}
        h-10.5
        border 050135
        rounded-[10px]
        px-7
        py-2
        bg-[#F7F6FE]
        text-[#050135]
        shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]
        outline-none
        `}
      />
    </div>
  );
}

export default InputBox;
