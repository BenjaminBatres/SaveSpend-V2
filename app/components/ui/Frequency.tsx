import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { FiRefreshCw } from "react-icons/fi";

type Frequencies = {
  frequency: "Monthly"| "Yearly" | "Weekly"
}
interface IProps {
  select: string;
  setSelect: React.Dispatch<React.SetStateAction<"Monthly"| "Yearly" | "Weekly">>;
}
export default function Frequency({ select, setSelect }: IProps) {
  const [isOpen, setIsOpen] = useState(false);
  const frequencies: Frequencies["frequency"][] = ["Monthly", "Yearly", "Weekly"];

  const handleSelect = (id: number) => {
    setIsOpen(false);
    setSelect(frequencies[id]);
  };
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-61 flex justify-between items-center border rounded-lg pl-5 px-3.5 py-2.5 cursor-pointer relative"
      >
        <div className="flex items-center gap-5">
          <FiRefreshCw className="text-lg" />
          <span className="font-medium">{select}</span>
        </div>
        <FaChevronDown className="text-sm" />
      </button>
      <div
        className={`${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"} bg-white absolute w-full top-0.5 left-0 p-1 shadow-[0_4px_25px]/25 rounded-lg z-20 flex flex-col`}
      >
        <div className="pl-2 py-1.5 text-[13px] text-Gray-purple">
          Frequency
        </div>
        {frequencies.map((frequency, id) => (
          <button
            key={frequency}
            onClick={() => handleSelect(id)}
            className="pl-2 py-1.5 text-sm cursor-pointer w-full text-left"
          >
            {frequency}
          </button>
        ))}
      </div>
    </div>
  );
}
