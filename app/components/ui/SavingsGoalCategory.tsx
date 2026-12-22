import { savingsGoalsCategories } from "@/app/data/savings-goals-categories";
import { useEffect, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa6";

interface IProps {
  isLabel?: boolean;
  select: string;
  setSelect: React.Dispatch<
    React.SetStateAction<string | undefined>
  >;
}

export default function SavingsGoalCategory({ select, setSelect, isLabel }: IProps) {
  const [isOpen, setIsOpen] = useState(false);

  const categories: any = [
    "Emergency Fund",
    "Travel & Vacation",
    "Car & Transportation",
    "Home & Housing",
    "Technology & Gadgets",
    "Education",
    "Health & Wellness",
    "Shopping",
    "Wedding & Events",
    "Retirement",
    "Debt & Repayment",
    "Other",
  ];
  const handleSelect = (id: number) => {
    setIsOpen(false);
    setSelect(categories[id]);
  };
  const goalCategory = savingsGoalsCategories.find(
    (goal) => goal?.name === select,
  );

  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      // Check if the ref exists and the clicked target is NOT inside it
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    // Bind the event listener
    document.addEventListener("mousedown", handleClickOutside);

    // Clean up the event listener on unmount
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className="relative flex flex-col gap-1" ref={menuRef}>
      {isLabel && (
        <label className="text-lg font-semibold">Category</label>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`${isLabel ? "w-full" : "sm:w-61"} flex justify-between items-center border rounded-lg pl-3.5 pr-4 py-2 cursor-pointer relative`}
      >
        <div className="flex items-center gap-3">
          <div className="flex justify-center items-center size-8 rounded-full" style={{backgroundColor: goalCategory?.background}}>
          <span className="text-xl" style={{color: goalCategory?.color}}>{goalCategory?.icon}</span>

          </div>
          <span className="font-medium">{select}</span>
        </div>
        <FaChevronDown className="text-sm" />
      </button>
      <div
        className={`${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"} max-h-60 overflow-y-scroll bg-white absolute w-full right-0 p-1 shadow-[0_4px_25px]/25 rounded-lg z-20 flex flex-col`}
      >
        <div className="pl-2 py-1.5 text-[13px] text-Gray-purple">
          All Categories
        </div>
        {categories.map((category: string, id: number) => (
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
