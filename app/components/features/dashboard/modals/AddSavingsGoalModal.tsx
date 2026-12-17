import BlackBackgroundOverlay from "@/app/components/ui/BlackBackgroundOverlay";
import Category from "@/app/components/ui/Category";
import ModalHeader from "@/app/components/ui/ModalHeader";
import SavingsGoalCategory from "@/app/components/ui/SavingsGoalCategory";
import { selectGoalPosition } from "@/app/consts/SelectGoalMenuPosition";
import { selectPosition } from "@/app/consts/SelectMenuPosition";
import SavingsGoal from "@/app/types/savings-goal.types";
import DatePicker from "@/components/ui/DatePicker";
import React, { useEffect, useState } from "react";
import { BsExclamationCircle, BsPiggyBank } from "react-icons/bs";

type FieldValues = {
  name: string;
  amount: string;
};

type InputField = {
  id: string;
  label: string;
  placeholder: string;
  stateKey: keyof FieldValues;
  type: string;
};

interface IProps {
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  addSavingsGoal: (item: any) => void;
}

export default function AddSavingsGoalModal({
  isModalOpen,
  setIsModalOpen,
  addSavingsGoal,
}: IProps) {
  const [categorySelect, setCategorySelect] = useState<
    keyof typeof selectGoalPosition
  >("Emergency Fund" as "EmergencyFund");
  const [message, setMessage] = useState("");
  const [date, setDate] = useState<Date>();
  const [goal, setGoal] = useState({
    name: "",
    category: categorySelect,
    amount: 0,
    spent: 0,
    dueDate: date?.toLocaleDateString("en-CA") ?? "",
  });
  const inputFields: InputField[] = [
    {
      label: "Goal Name",
      type: "text",
      stateKey: "name",
      placeholder: "e.g. Dream Vaction",
      id: "name",
    },
    {
      label: "Target amount",
      type: "number",
      stateKey: "amount",
      placeholder: "$2,000",
      id: "amount",
    },
  ];

  const handleInputChange = (stateKey: string, value: string) => {
    setGoal({
      ...goal,
      [stateKey]: stateKey === "name" ? value : Number(value),
    });
  };

  const handleAddGoal = () => {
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

    if (!date) {
      return setMessage("Please select a date.");
    }

    const newGoal: Omit<SavingsGoal, "id"> = {
      title: goal.name.trim(),
      category: categorySelect,
      amount: goal.amount,
      spent: 0,
      dueDate: date?.toLocaleDateString("en-CA") ?? "",
    };

    addSavingsGoal({
      ...newGoal,
      id: crypto.randomUUID(),
    });

    setGoal({
      name: "",
      category: categorySelect,
      amount: 0,
      spent: 0,
      dueDate: date?.toLocaleDateString("en-CA") ?? "",
    });

    setCategorySelect("Emergency Fund" as "EmergencyFund");
    setDate(new Date());
    setIsModalOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);
  return (
    <div
      className={`${isModalOpen ? "opacity-100" : "opacity-0 pointer-events-none"} fixed inset-0 flex justify-center items-center z-50`}
    >
      <BlackBackgroundOverlay
        setIsModalOpen={() => setIsModalOpen(false)}
        isModalOpen={isModalOpen}
      />
      <div className="bg-white w-[93%] sm:w-140 z-50 px-4 py-8 sm:p-6 rounded-2xl space-y-6 relative">
        <ModalHeader
          icon={<BsPiggyBank />}
          title="Add Savings Goal"
          setIsModalOpen={setIsModalOpen}
          desc="Set a goal and start towards it."
        />
        <div className="space-y-2.5">
          {inputFields.map((field) => (
            <div
              key={field.id}
              className="flex flex-col sm:flex-row justify-between sm:items-center"
            >
              <label className="text-lg font-bold">{field.label}</label>
              <input
                type={field.type}
                value={goal[field.stateKey] || ""}
                onKeyDown={(e) => {
                  if (e.key === "-") {
                    e.preventDefault();
                  }
                }}
                onChange={(e) =>
                  handleInputChange(field.stateKey, e.target.value)
                }
                className="border rounded-md py-2 px-3.5 outline-Purple"
                placeholder={field.placeholder}
              />
            </div>
          ))}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between">
            <label className="text-lg font-semibold">Category</label>
            <SavingsGoalCategory
              select={categorySelect}
              setSelect={setCategorySelect}
            />
          </div>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center">
            <label className="text-lg font-bold">Target Date</label>
            <div className="sm:w-61">
              <DatePicker date={date} setDate={setDate} />
            </div>
          </div>
        </div>
        {message && (
          <p className="flex items-center gap-2 text-pink-500 text-sm">
            <BsExclamationCircle /> {message}
          </p>
        )}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setIsModalOpen(false)}
            className="border rounded-xl py-3 font-semibold text-Purple cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleAddGoal}
            className="bg-Purple rounded-xl py-3 font-medium text-white cursor-pointer"
          >
            Add Bill
          </button>
        </div>
      </div>
    </div>
  );
}
