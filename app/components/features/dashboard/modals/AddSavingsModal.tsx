import BlackBackgroundOverlay from "@/app/components/ui/BlackBackgroundOverlay";
import SavingsGoal from "@/app/types/savings-goal.types";
import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import { LuCalendarDays, LuDollarSign } from "react-icons/lu";

interface IProps {
  selectedGoal: string;
  isModalOpen: boolean;
  setIsModalOpen: (isOpen: boolean) => void;
  goals: SavingsGoal[];
}
export default function AddSavingsModal({
  isModalOpen,
  setIsModalOpen,
  selectedGoal,
  goals,
}: IProps) {
  const selectedGoalData = goals.find((goal) => goal.id === selectedGoal);

  const goalPercent =
    selectedGoalData && selectedGoalData.amount > 0
      ? Math.floor((selectedGoalData.spent / selectedGoalData.amount) * 100)
      : 0;

  const handleGoalMet = (percent: number) => {
    if (percent > 100) {
      return 100;
    } else {
      return percent;
    }
  };

  const formatDate = (date: any) => {
    if (date === "Ongoing") {
      return date;
    }
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    });
  };

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

  return (
    <div
      className={`${isModalOpen ? "opacity-100" : "opacity-0 pointer-events-none"} fixed inset-0 flex justify-center items-center z-50 sm:px-4`}
    >
      <BlackBackgroundOverlay
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />
      <div className="bg-white w-[94%] sm:w-160 z-50 p-4 rounded-2xl relative space-y-2">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Add Savings</h2>
          <IoClose
            onClick={() => setIsModalOpen(false)}
            className="text-4xl cursor-pointer"
          />
        </div>
        <p className="text-Gray-purple">
          Add money toward one of your savings goals.
        </p>
        <div className="space-y-3">
          <div>
            <h3 className="text-lg font-semibold">Goal Name</h3>
            <div className="border py-2.5 px-3.5 rounded-lg">
              {selectedGoalData?.title}
            </div>
          </div>
          <div className="flex flex-col">
            <label className="text-lg font-semibold">Current Savings</label>
            <div className="relative w-full">
              <div className="absolute left-3.5 inset-y-0 my-auto -z-10 flex justify-center items-center border-r pr-3.5">
                <LuDollarSign className="text-xl text-Gray-purple" />
              </div>
              <input
                type="number"
                // value={selectedGoalData?.spent}
                onKeyDown={(e) => {
                  if (e.key === "-") {
                    e.preventDefault();
                  }
                }}
                // onChange={(e) =>
                //   handleInputChange(field.stateKey, e.target.value)
                // }
                className="border rounded-xl py-2.5 px-3.5 outline-Purple pl-15 w-full"
                placeholder="750"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <label className="text-lg font-semibold">Target Date</label>
            <div className="border rounded-lg py-2.5 px-3.5 flex gap-4">
              <LuCalendarDays className="text-2xl" />
              {selectedGoalData && <>{formatDate(selectedGoalData?.dueDate)}</>}
            </div>
          </div>
        </div>
        <div className="p-2 space-y-2">
          <div>
            <p className="text-sm text-Gray-purple">UPDATED GOAL PROGRESS</p>
            <div className="flex justify-between items-center">
              <p className="text-lg font-medium">
                ${selectedGoalData?.spent.toLocaleString()}
              </p>
              <p className="text-Gray-purple text-[15px]">
                ${selectedGoalData?.amount.toLocaleString()} goal
              </p>
            </div>
          </div>
          <div className="w-full rounded-full bg-Purple-Theme">
            <div
              className="h-2.5 rounded-full bg-Purple"
              style={{
                width: `${goalPercent > 100 ? "100" : `${goalPercent}`}% `,
              }}
            />
          </div>
          <p className="text-Green text-sm">
            Your goal will be {handleGoalMet(goalPercent)}% complete!
          </p>
        </div>
        <div className="flex flex-col">
          <button className="py-2.5 bg-Purple rounded-full text-white font-medium cursor-pointer">
            Add Money
          </button>
        </div>
      </div>
    </div>
  );
}
