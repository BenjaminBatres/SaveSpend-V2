import { savingsGoalsCategories } from "@/app/data/savings-goals-categories";
import { IoMdSave } from "react-icons/io";
import { IoCalendarOutline } from "react-icons/io5";

interface IProps {
  title: string | undefined;
  spent: number | undefined;
  amount: number | undefined;
  category: string | undefined;
  dueDate: string | undefined;
  setIsEditModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleUpdateGoal: () => void;
}

export default function GoalDetails({
  spent,
  amount,
  title,
  category,
  dueDate,
  setIsEditModalOpen,
  handleUpdateGoal,
}: IProps) {
  const percentage =
    spent !== undefined && amount !== undefined && amount !== 0
      ? Math.floor((spent / amount) * 100)
      : 0;

  const handleGoalMet = (percent: number) => {
    if (percent > 100) {
      return 100;
    } else {
      return percent;
    }
  };
  const savingsGoalsCategory = savingsGoalsCategories.find(
    (savingsGoal) => savingsGoal.name === category,
  );

  return (
    <div className="md:w-[40%] space-y-2">
      <div className="bg-Purple-Theme rounded-2xl w-full flex flex-col items-center justify-center px-5 gap-3 pt-10 md:pt-12 pb-5">
        <div
          className="flex justify-center items-center size-20 rounded-full"
          style={{ backgroundColor: savingsGoalsCategory?.background }}
        >
          <span
            className="text-5xl"
            style={{ color: savingsGoalsCategory?.color }}
          >
            {savingsGoalsCategory?.icon}
          </span>
        </div>
        <h2 className="text-2xl font-bold">{title}</h2>
        <h3
          className="px-3 py-1.5 rounded-2xl font-semibold"
          style={{
            backgroundColor: savingsGoalsCategory?.background,
            color: savingsGoalsCategory?.color,
          }}
        >
          {category}
        </h3>
        <div className="w-full border-t-2 pt-3">
          <div className="flex justify-between mb-1.5">
            <div className="font-medium text-lg">
              <span className="text-xl font-bold">${spent} </span> /{" "}
              <span>${amount}</span>
            </div>

            <div
              className="font-bold text-lg"
              style={{ color: savingsGoalsCategory?.color }}
            >
              {handleGoalMet(percentage)}%
            </div>
          </div>
          <div className="flex items-center gap-4 mb-6">
            <div
              className="w-full rounded-full"
              style={{ backgroundColor: savingsGoalsCategory?.background }}
            >
              <div
                className="h-4.5 rounded-full"
                style={{
                  width: `${handleGoalMet(percentage)}%`,
                  backgroundColor: savingsGoalsCategory?.color,
                }}
              />
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <IoCalendarOutline className="text-lg" />
            <p className="font-medium text-sm md:text-base">
              Due:{" "}
              {dueDate === "Ongoing" ? (
                "Ongoing"
              ) : dueDate ? (
                <>
                  {new Date(dueDate).toLocaleDateString("en-US", {
                    day: "2-digit",
                    year: "numeric",
                    month: "short",
                    timeZone: "UTC",
                  })}
                </>
              ) : (
                ""
              )}
            </p>
          </div>
        </div>
      </div>
      {/* <div className="flex flex-wrap lg:flex-nowrap gap-3">
        <button
          className="border rounded-2xl px-5 py-2.5 text-Purple font-semibold w-full lg:w-auto cursor-pointer"
          onClick={() => setIsEditModalOpen(false)}
        >
          Cancel
        </button>
        <button
          onClick={() => handleUpdateGoal()}
          className="border rounded-2xl px-5 py-2.5 text-white bg-Purple font-medium w-full flex justify-center items-center gap-2 cursor-pointer"
        >
          <IoMdSave className="text-xl" />
          Save Changes
        </button>
      </div> */}
    </div>
  );
}
