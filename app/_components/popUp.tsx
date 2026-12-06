import React from 'react'
import Description from './Description'
import InputBox from './inputbox'
import Button from './button'

interface popUpProps {
  height?: string;
  children?: React.ReactNode;
  Title: string;
  Instruction: string;
  text: string;
  hidepopUp?: () => void;
}

function PopUp({ height = "auto", children, Title, Instruction, text,hidepopUp }: popUpProps) {
  return (
    <div
      style={{ height: height }}
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-194.25 px-[57.5px] py-[46.5px] flex flex-col justify-between gap-6 border border-solid border-[#6155F51A] rounded-[50px] bg-[#FFFFFF] shadow-[inset_0px_4px_4px_0px_#00000040]"
    >
      {/* Top: Description */}
      <div className="w-full">
        <Description Main={Title} Instruction={Instruction} />
      </div>

      {/* Middle: Centered Children */}
      <div className="w-full flex flex-col items-center justify-center my-auto">
        {children}
      </div>

      {/* Bottom: Action Buttons */}
      <div className="w-full flex justify-end gap-4.5">
        <Button
          type="button"
          width="w-[116px]"
          text="Cancel"
          backgroundColor="bg-[#00000033]"
          borderColour="border-[#050135]"
          HoverbackgroundColor="hover:bg-[#838383]"
          HoverborderColour="hover:border-[#050135]"
          textColour="text-[#050135]"
          onClick={hidepopUp}
        />

        <Button
          type="submit"
          width="w-[170px]"
          text={text}
          HoverbackgroundColor="hover:bg-[#03991C]"
          HoverborderColour="hover:border-[#03991C]"
          backgroundColor="bg-[#14AE5C]"
          borderColour="border-[#03991C]"
        />
      </div>
    </div>
  )
}

export default PopUp