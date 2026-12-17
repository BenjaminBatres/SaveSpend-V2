import { savingsGoalsCategories } from "@/app/data/savings-goals-categories";
import { BsThreeDots } from "react-icons/bs";
import { IoCalendarOutline } from "react-icons/io5";

interface IGoals {
  length: number;
  title: string;
  category: string
  amount: number;
  spent: number;
  dueDate: string;
}
export default function Goal({
  length,
  title,
  category,
  amount,
  dueDate,
  spent,
}: IGoals) {
  const savingsGoalsCategory = savingsGoalsCategories.find(savingsGoal => savingsGoal.name === category)
  return (
    <div
      className={`shadow rounded-2xl p-5 pb-2 ${length > 3 ? "flex-[0_0_auto] w-[90%] sm:w-[32%]" : "w-[88%] sm:w-[47%] flex-[0_0_auto] md:flex-1 md:w-1/3"} border relative space-y-3`}
    >
      <div className="flex justify-between items-center">
        <div
          className="flex justify-center items-center size-14 rounded-full text-3xl"
          style={{ backgroundColor: savingsGoalsCategory?.background, color: savingsGoalsCategory?.color }}
        >
          {savingsGoalsCategory?.icon}
        </div>
      </div>
      <div className="space-y-1.5">
        <h2 className="text-xl md:text-[22px] leading-[100%] font-semibold line-clamp-1">
          {title}
        </h2>
        <div>
          <span className="font-semibold">${spent.toLocaleString()}</span> /{" "}
          <span className="text-Gray-purple">${amount.toLocaleString()}</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div
          className="w-full bg-Purple-Theme rounded-full"
          style={{ backgroundColor: savingsGoalsCategory?.background }}
        >
          <div
            className="h-3 rounded-full"
            style={{
              width: `${Math.floor((spent / amount) * 100)}%`,
              backgroundColor: savingsGoalsCategory?.color,
            }}
          />
        </div>
        <div className="font-semibold">
          {Math.floor((spent / amount) * 100)}%
        </div>
      </div>
      <div className="flex items-center gap-2.5 text-Gray-purple">
        <IoCalendarOutline className="text-lg" />
        <p className="font-medium text-sm md:text-base">
          Due:{" "}
          {dueDate === "Ongoing" ? (
            "Ongoing"
          ) : (
            <>
              {new Date(dueDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
              })}
            </>
          )}
        </p>
      </div>
      <BsThreeDots className="absolute top-5 right-5 text-2xl" />
    </div>
  );
}
