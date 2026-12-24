import { savingsGoalsCategories } from "@/app/data/savings-goals-categories";
import { BsThreeDots } from "react-icons/bs";
import { IoCalendarOutline } from "react-icons/io5";
import SavingsGoalDropDownMenu from "./SavingsGoalDropDownMenu";
import { useEffect, useRef, useState } from "react";
import { formatDueDate } from "./format-date";

interface IGoals {
  id: string;
  length: number;
  title: string;
  category: string;
  amount: number;
  spent: number;
  dueDate: string;
  handleEditClick: (id: string) => void;
  handleDeleteClick: (id: string) => void;
}
export default function Goal({
  id,
  length,
  title,
  category,
  amount,
  dueDate,
  spent,
  handleEditClick,
  handleDeleteClick,
}: IGoals) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef: any = useRef(null);
  const savingsGoalsCategory = savingsGoalsCategories.find(
    (savingsGoal) => savingsGoal.name === category,
  );
  const goalPercent = Math.floor((spent / amount) * 100);

  const handleGoalMet = (percent: number) => {
    if (percent > 100) {
      return 100;
    } else {
      return percent;
    }
  };

  useEffect(() => {
    function handleClickOutside(e: any) {
      if (selectRef.current && !selectRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <div
      ref={selectRef}
      className={`shadow rounded-2xl p-5 pb-2 ${length > 3 ? "flex-[0_0_auto] w-[90%] sm:w-[32%]" : `${length === 1 ? "w-full" : "w-[88%] sm:w-[45%]"} flex-[0_0_auto] md:flex-1 md:w-1/3`} border relative space-y-3`}
    >
      <div className="flex justify-between items-center">
        <div
          className="flex justify-center items-center size-14 rounded-full text-3xl"
          style={{
            backgroundColor: savingsGoalsCategory?.background,
            color: savingsGoalsCategory?.color,
          }}
        >
          {savingsGoalsCategory?.icon}
        </div>
      </div>
      <div className="space-y-1.5">
        <h2 className="text-xl md:text-[22px] leading-[100%] font-semibold">
          {title}
        </h2>
        <div>
          <span className="font-semibold">${spent.toLocaleString()}</span> /{" "}
          <span className="text-Gray-purple">${amount.toLocaleString()}</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div
          className="w-full rounded-full"
          style={{ backgroundColor: savingsGoalsCategory?.background }}
        >
          <div
            className="h-3 rounded-full"
            style={{
              width: `${goalPercent > 100 ? "100" : `${goalPercent}`}% `,
              backgroundColor: savingsGoalsCategory?.color,
            }}
          />
        </div>
        <div className="font-semibold">{handleGoalMet(goalPercent)}%</div>
      </div>
      <div className="flex items-center gap-2.5 text-Gray-purple">
        <IoCalendarOutline className="text-lg" />
        <p className="font-medium text-sm md:text-base">
          Due: {formatDueDate(dueDate)}
        </p>
      </div>
      <BsThreeDots
        onClick={() => setIsOpen(!isOpen)}
        className="absolute top-5 right-5 text-2xl cursor-pointer"
      />
      <SavingsGoalDropDownMenu
        id={id}
        isOpen={isOpen}
        handleEditClick={handleEditClick}
        handleDeleteClick={handleDeleteClick}
      />
    </div>
  );
}
