import React from 'react'
import Description from './Description'
import InputBox from './inputbox'
import Button from './button'

interface popUpProps {
  height?: string;
  children: React.ReactNode;
  Title: string;
  Instruction: string;
  text: string;
}

function PopUp({ height = "100%", children, Title, Instruction, text }: popUpProps) {
  return (
    <div
      style={{ height: height }}
      className="absolute w-[777px] top-[291.5px] left-[601.5px] rotate-0 opacity-100 border border-solid border-[#6155F51A] rounded-[50px] bg-[#FFFFFF] shadow-[inset_0px_4px_4px_0px_#00000040]"
    >
      <div className="absolute top-[46.5px] left-[57.5px] rotate-0 opacity-100">
        <Description Main={Title} Instruction={Instruction} />
      </div>

      {children}

      <div className="absolute top-[353.5px] left-[409px]  flex gap-4.5">

        <Button
          type="button"
          width="w-[116px]"
          text="Cancel"
          backgroundColor="bg-[#00000033]"
          borderColour="border-[#050135]"
          textColour="text-[#050135]"
        />

        <Button
          type="submit"
          width="w-[160px]"
          text={text}
          backgroundColor="bg-[#14AE5C]"
          borderColour="border-[#03991C]"
        />
      </div>

    </div>
  )
}

export default PopUp
