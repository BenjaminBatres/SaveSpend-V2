import BlackBackgroundOverlay from "@/app/components/ui/BlackBackgroundOverlay";
import GoalDetails from "@/app/components/ui/GoalDetails";
import ModalHeader from "@/app/components/ui/ModalHeader";
import SaveCancelSavingsAction from "@/app/components/ui/SaveCancelSavingsAction";
import SavingsGoalCategory from "@/app/components/ui/SavingsGoalCategory";
import { selectGoalPosition } from "@/app/consts/SelectGoalMenuPosition";
import SavingsGoal from "@/app/types/savings-goal.types";
import DatePicker from "@/components/ui/DatePicker";
import React from "react";
import { useEffect, useState } from "react";
import { BsExclamationCircle } from "react-icons/bs";
import { LuDollarSign } from "react-icons/lu";
import { MdStarRate } from "react-icons/md";
import { RiTargetFill } from "react-icons/ri";

type FieldValues = {
  spent: string;
  amount: string;
};

type InputField = {
  id: string;
  label: string;
  placeholder: string;
  stateKey: keyof FieldValues;
};

interface IProps {
  isEditModalOpen: boolean;
  setIsEditModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedGoal: string;
  goals: SavingsGoal[];
  onSave: (item: any) => void;
  isSelectSavingsModalOpen: boolean;
}
export default function EditSavingsGoalModal({
  isEditModalOpen,
  setIsEditModalOpen,
  isSelectSavingsModalOpen,
  goals,
  selectedGoal,
  onSave,
}: IProps) {
  const selectedGoalData = goals.find((goal) => goal.id === selectedGoal);
  const [categorySelect, setCategorySelect] = useState(
    selectedGoalData?.category,
  );

  const handleDueDate = (dueDate: any) => {
    if (dueDate === "Ongoing") {
      return undefined;
    } else {
      return new Date(dueDate);
    }
  };
  const [date, setDate] = useState<Date | undefined>(
    handleDueDate(selectedGoalData?.dueDate),
  );
  const [message, setMessage] = useState("");
  const [goal, setGoal] = useState({
    name: "",
    category: "Emergency Fund",
    amount: 0,
    spent: 0,
    dueDate: "Ongoing",
  });

  const handleUpdateGoal = () => {
    setMessage("");

    if (!goal.name) {
      return setMessage("Please enter a goal name.");
    }

    if (goal.name.length > 20) {
      return setMessage("Name cannot exceed 20 characters");
    }

    if (goal.amount <= 0) {
      return setMessage("Amount must be greater than $0.");
    }

    if (goal.amount >= 1000000) {
      return setMessage("Amount must be greater than $1,000,000.");
    }

    const updatedGoal: Omit<SavingsGoal, "id"> = {
      title: goal.name.trim(),
      category: categorySelect ?? "Emergency Fund",
      amount: goal.amount,
      spent: goal.spent,
      dueDate: date?.toLocaleDateString("en-CA") ?? "Ongoing",
    };
    onSave(updatedGoal);
  };

  useEffect(() => {
    if (!selectedGoalData) return;

    setGoal({
      name: selectedGoalData.title,
      category: selectedGoalData.category,
      amount: selectedGoalData.amount,
      spent: selectedGoalData.spent,
      dueDate: selectedGoalData.dueDate,
    });

    setCategorySelect(selectedGoalData.category);

    if (selectedGoalData.dueDate === "Ongoing") {
      setDate(undefined);
    } else {
      const [year, month, day] = selectedGoalData.dueDate
        .split("-")
        .map(Number);

      setDate(new Date(year, month - 1, day));
    }
  }, [selectedGoalData]);

  useEffect(() => {
    if (isSelectSavingsModalOpen || isEditModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
      setMessage("");
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isEditModalOpen]);
  return (
    <div
      className={`${isEditModalOpen ? "opacity-100" : "opacity-0 pointer-events-none"} fixed inset-0 flex justify-center items-center z-50 sm:px-4`}
    >
      <BlackBackgroundOverlay
        isModalOpen={isEditModalOpen}
        setIsModalOpen={() => setIsEditModalOpen(false)}
      />
      <div className="bg-white w-[94%] sm:w-200 z-50 pt-8 pb-1 sm:py-6 pl-4 sm:pl-6 sm:pr-3 md:pr-6 rounded-2xl space-y-5 relative">
        <div className="pr-7">
          <ModalHeader
            icon={<RiTargetFill />}
            title="Edit Savings Goal"
            desc="Update your savings goal details below."
            setIsModalOpen={() => setIsEditModalOpen(false)}
          />
        </div>

        {message && (
          <p className="flex items-center gap-2 text-pink-500 text-sm">
            <BsExclamationCircle /> {message}
          </p>
        )}
        <div className="flex flex-col md:flex-row gap-5 max-h-110 md:max-h-full overflow-y-auto pr-3 sm:pr-6 md:pr-0">
          <div className="space-y-4 md:w-[60%]">
            <div className="flex flex-col gap-1 w-full">
              <label className="font-semibold text-lg flex gap-1">
                Goal Name{" "}
                <MdStarRate className="text-red-600 text-[10px] mt-1" />
              </label>
              <input
                type="text"
                className="border rounded-lg py-2.5 px-3.5 outline-Purple"
                value={goal["name"]}
                onChange={(e) => setGoal({ ...goal, name: e.target.value })}
              />
            </div>
            <SavingsGoalCategory
              isLabel={true}
              select={categorySelect as keyof typeof selectGoalPosition}
              setSelect={setCategorySelect}
            />

            <div className="flex flex-col gap-1 w-full">
              <label className="text-lg font-semibold">Target Amount</label>
              <div className="relative w-full">
                <div className="absolute left-3.5 inset-y-0 my-auto -z-10 flex justify-center items-center border-r pr-3.5">
                  <LuDollarSign className="text-xl text-Gray-purple" />
                </div>
                <input
                  type="number"
                  value={goal["amount"]}
                  onKeyDown={(e) => {
                    if (e.key === "-") {
                      e.preventDefault();
                    }
                  }}
                  onChange={(e) => {
                    setGoal({ ...goal, amount: Number(e.target.value) });
                  }}
                  className="border rounded-xl py-2.5 px-3.5 outline-Purple pl-15 w-full"
                  placeholder={"2000"}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-lg font-semibold">
                Target Date{" "}
                <span className="text-Gray-purple font-medium text-sm">
                  (Optional)
                </span>
              </label>
              <DatePicker date={date || undefined} setDate={setDate} />
            </div>
          </div>
          <GoalDetails
            title={selectedGoalData?.title}
            amount={selectedGoalData?.amount}
            spent={selectedGoalData?.spent}
            category={selectedGoalData?.category}
            dueDate={selectedGoalData?.dueDate}
            setIsEditModalOpen={setIsEditModalOpen}
            handleUpdateGoal={handleUpdateGoal}
          />
          <div className="grid gap-3 sm:hidden">
            <SaveCancelSavingsAction
              handleUpdateGoal={handleUpdateGoal}
              setIsEditModalOpen={setIsEditModalOpen}
            />
          </div>
        </div>
        <div className="hidden sm:grid grid-cols-2 gap-3">
          <SaveCancelSavingsAction
            handleUpdateGoal={handleUpdateGoal}
            setIsEditModalOpen={setIsEditModalOpen}
          />
        </div>
      </div>
    </div>
  );
}
