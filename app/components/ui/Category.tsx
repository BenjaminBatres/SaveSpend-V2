import { billCategories } from "@/app/data/bill-categories";
import { FaChevronDown } from "react-icons/fa6";
import { selectPosition } from "@/app/consts/SelectMenuPosition";
import { useState } from "react";

interface IProps {
  isLabel?: boolean
  select: keyof typeof selectPosition;
  setSelect: React.Dispatch<React.SetStateAction<keyof typeof selectPosition>>;
}

export default function Category({ select, setSelect, isLabel }: IProps) {
  const [isOpen, setIsOpen] = useState(false);
  const categories: (keyof typeof selectPosition)[] = [
    "Food",
    "Income",
    "Entertainment",
    "Transportation",
    "Shopping",
    "Utilities",
    "Health",
    "Housing",
    "Education",
  ];
  const topPosition = selectPosition[select];
  const handleSelect = (id: number) => {
    setIsOpen(false);
    setSelect(categories[id]);
  };
  const billCategory = billCategories.find((bill) => bill?.name === select);
  return (
    <div className="relative flex flex-col gap-1">
      {isLabel && (
        <label className="text-lg font-semibold">Category</label>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`${isLabel ? "w-full" : "sm:w-61"} flex justify-between items-center border rounded-lg px-4 py-2 cursor-pointer relative`}
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{billCategory?.icon}</span>
          <span className="font-medium">{select}</span>
        </div>
        <FaChevronDown className="text-sm" />
      </button>
      <div
        className={`${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"} bg-white absolute ${topPosition} w-full left-0 p-1 shadow-[0_4px_25px]/25 rounded-lg z-20 flex flex-col`}
      >
        <div className="pl-2 py-1.5 text-[13px] text-Gray-purple">
          All Categories
        </div>
        {categories.map((category, id) => (
          <button
            onClick={() => handleSelect(id)}
            key={id}
            className="text-left cursor-pointer text-sm pl-2 py-1.5"
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
