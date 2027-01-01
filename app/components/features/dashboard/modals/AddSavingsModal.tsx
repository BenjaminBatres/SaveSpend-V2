import SavingsGoal from "@/app/types/savings-goal.types";
import { useEffect, useState } from "react";
import { BsExclamationCircle } from "react-icons/bs";
import { IoClose } from "react-icons/io5";
import { LuCalendarDays, LuDollarSign } from "react-icons/lu";

interface IProps {
  selectedGoal: string;
  setSelectedGoal: (item: string) => void;
  isModalOpen: boolean;
  setIsModalOpen: (isOpen: boolean) => void;
  goals: SavingsGoal[];
  onSave: (item: any) => void;
  setActiveGoal: (idx: number | null) => void;
}
export default function AddSavingsModal({
  isModalOpen,
  setIsModalOpen,
  selectedGoal,
  goals,
  onSave,
  setSelectedGoal,
  setActiveGoal,
}: IProps) {
  const selectedGoalData = goals.find((goal) => goal.id === selectedGoal);
  const [message, setMessage] = useState("");
  const [goal, setGoal] = useState({
    name: "",
    category: "Emergency Fund",
    amount: 0,
    spent: selectedGoalData?.spent || 0,
    dueDate: "Ongoing",
  });
  const targetAmount =
    selectedGoalData && selectedGoalData.amount > 0
      ? selectedGoalData.amount
      : 0;
  const value = selectedGoalData
    ? (selectedGoalData?.spent / selectedGoalData?.amount) * 100
    : 0;
  const newAddValue = selectedGoalData
    ? Math.min(
        (selectedGoalData?.spent + goal.spent) / selectedGoalData?.amount,
      ) * 100
    : 0;
  const additionalPercentage = newAddValue - value;

  const handleGoalMet = (percent: number) => {
    if (percent > 100) {
      return 100;
    } else {
      return percent.toFixed(2);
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

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedGoal("");
    setActiveGoal(null);
  };

  const handleSavingsGoal = () => {
    if (goal.spent > goal.amount) {
      return setMessage(
        `The amount entered exceeds your target limit of $${goal.amount.toLocaleString()}. Please enter an amount of $${goal.amount.toLocaleString()} or less.`,
      );
    }
    const updatedGoal: Omit<SavingsGoal, "id"> = {
      title: selectedGoalData?.title || "",
      category: selectedGoalData?.category ?? "Emergency Fund",
      amount: selectedGoalData?.amount || 0,
      spent: goal.spent || 0,
      dueDate: selectedGoalData?.dueDate ?? "Ongoing",
    };
    setActiveGoal(null);
    setSelectedGoal("");
    onSave(updatedGoal);
  };

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
      setGoal({
        name: selectedGoalData?.title || "",
        category: selectedGoalData?.category ?? "Emergency Fund",
        amount: selectedGoalData?.amount || 0,
        spent: selectedGoalData?.spent || 0,
        dueDate: selectedGoalData?.dueDate ?? "Ongoing",
      });
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

  return (
    <div
      className={`${isModalOpen ? "opacity-100" : "opacity-0 pointer-events-none"} fixed inset-0 flex justify-center items-center z-50 sm:px-4`}
    >
      {/* Black overlay */}
      <div
        onClick={() => handleCloseModal()}
        className={`fixed inset-0 bg-black/30 z-50 ${isModalOpen ? "opacity-100" : "opacity-0"}`}
      />

      <div className="bg-white w-[94%] sm:w-160 z-50 p-4 rounded-2xl relative space-y-2">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Add Savings</h2>
          <IoClose
            onClick={() => handleCloseModal()}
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
                value={goal["spent"]}
                onKeyDown={(e) => {
                  if (e.key === "-") {
                    e.preventDefault();
                  }
                }}
                max={targetAmount}
                onChange={(e) => {
                  if (Number(e.target.value) <= targetAmount) {
                    setGoal({
                      ...goal,
                      spent: Math.max(0, Number(e.target.value)),
                    });
                  }
                }}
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
                width: `${additionalPercentage > 100 ? "100" : `${additionalPercentage}`}% `,
              }}
            />
          </div>
          <p className="text-Green text-sm">
            Your goal will be {handleGoalMet(additionalPercentage)}% complete!
          </p>
          {message && (
            <p className="text-pink-500 text-sm">
              <BsExclamationCircle className="inline-block" /> {message}
            </p>
          )}
        </div>
        <div className="flex flex-col">
          <button
            onClick={() => handleSavingsGoal()}
            className="py-2.5 bg-Purple rounded-full text-white font-medium cursor-pointer"
          >
            Add Money
          </button>
        </div>
      </div>
    </div>
  );
}
