import Image from 'next/image'
import { Aspirasi } from '@/types/card'


interface statusProps {
  use?: 'use';
  aspirasi : Aspirasi
}


const statusColorMap = {
  "Pending": "bg-[#FFDCAA]",
  "InProgress": "bg-[#C7D8FE]",
  "Completed": "bg-[#B9EEC6]",
  "Rejected": "bg-[#F8CBCA]",
  };
  const statusColorText = {
  "Pending": "text-[#D17A0E]",
  "InProgress": "text-[#1D53D2]",
  "Completed": "text-[#059129]",
  "Rejected": "text-[#AA1D19]",
  };
  const status = ({use,aspirasi} : statusProps) => {
  return (
    <>
        {aspirasi.status === "Draft" ? null :
          <div className={`rounded-full flex justify-center items-center drop-shadow-lg ${use === "use" ? "p-[10px] h-[30px] w-auto" : "p-[5px] h-[30px] w-[30px]"} gap-1 ${statusColorMap[aspirasi.status]}`}>
          <Image src={`/icon/${aspirasi.status}.svg`} alt={aspirasi.status}height={18}width={18}/>
          <span className={`text-[12px] ${use === "use" ? "" : "hidden"} ${statusColorText[aspirasi.status]}`}>{aspirasi.status}</span>
          </div>
        }
    </>
  )
}

export default status