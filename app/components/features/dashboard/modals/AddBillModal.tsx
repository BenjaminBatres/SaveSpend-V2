import { getBillStatus } from "@/lib/bill.utils";
import Category from "@/app/components/ui/Category";
import Frequency from "@/app/components/ui/Frequency";
import ModalHeader from "@/app/components/ui/ModalHeader";
import { selectPosition } from "@/app/consts/SelectMenuPosition";
import Bill from "@/app/types/bill.types";
import DatePicker from "@/components/ui/DatePicker";
import { useEffect, useState } from "react";
import { BsExclamationCircle } from "react-icons/bs";
import { FaRegFileAlt } from "react-icons/fa";
import BlackBackgroundOverlay from "@/app/components/ui/BlackBackgroundOverlay";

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
  addBill: (item: any) => void;
}

export default function AddBillModal({
  isModalOpen,
  setIsModalOpen,
  addBill,
}: IProps) {
  const [date, setDate] = useState<Date>();
  const [select, setSelect] = useState<"Weekly" | "Monthly" | "Yearly">(
    "Monthly",
  );
  const [categorySelect, setCategorySelect] =
    useState<keyof typeof selectPosition>("Food");
  const [message, setMessage] = useState("");
  const [bill, setBill] = useState({
    name: "",
    amount: 0,
    dueDate: date?.toLocaleDateString("en-CA") ?? "",
    status: "",
    category: categorySelect,
    frequency: select,
  });
  const inputFields: InputField[] = [
    {
      label: "Bill Name",
      id: "bill",
      placeholder: "e.g. Internet",
      stateKey: "name",
      type: "text",
    },
    {
      label: "Amount",
      id: "amount",
      placeholder: "$ 0.00",
      stateKey: "amount",
      type: "number",
    },
  ];

  const handleInputChange = (stateKey: string, value: string) => {
    setBill({
      ...bill,
      [stateKey]: stateKey === "name" ? value : Number(value),
    });
  };

  const handleAddBill = () => {
    setMessage("");

    if (!bill.name) {
      return setMessage("Please enter a bill name.");
    }

    if (bill.amount <= 0) {
      return setMessage("Amount must be greater than $0.");
    }

    if (bill.amount >= 10000) {
      return setMessage("Amount must be greater than $10,000.");
    }

    if (!date) {
      return setMessage("Please select a date.");
    }

    const newBill: Omit<Bill, "id"> = {
      name: bill.name.trim(),
      amount: bill.amount,
      frequency: select,
      dueDate: date.toLocaleDateString("en-CA"),
      status: getBillStatus(date.toLocaleDateString("en-CA")),
      isPaid: false,
      category: categorySelect,
    };

    addBill({
      ...newBill,
      id: crypto.randomUUID(),
    });

    setBill({
      name: "",
      amount: 0,
      dueDate: date?.toLocaleDateString("en-CA") ?? "",
      status: "upcoming",
      category: categorySelect,
      frequency: select,
    });

    setCategorySelect("Food");
    setSelect("Monthly");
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
      <div className="bg-white w-[93%] sm:w-140 py-6 px-4 sm:p-6 z-50 rounded-2xl relative space-y-6">
        <div className="space-y-4">
          <ModalHeader
            icon={<FaRegFileAlt />}
            desc="Track a recurring bill or upcoming payment."
            setIsModalOpen={setIsModalOpen}
            title="Add Bill"
          />
          {inputFields.map((field) => (
            <div
              key={field.id}
              className="flex flex-col sm:flex-row justify-between sm:items-center"
            >
              <label className="text-lg font-bold">{field.label}</label>
              <input
                type={field.type}
                value={bill[field.stateKey] || ""}
                onKeyDown={(e) => {
                  if (e.key === "-") {
                    e.preventDefault();
                  }
                }}
                onChange={(e) =>
                  handleInputChange(field.stateKey, e.target.value)
                }
                className="border rounded-md py-2.5 px-3.5 outline-Purple"
                placeholder={field.placeholder}
              />
            </div>
          ))}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between">
            <label className="text-lg font-semibold">Category</label>
            <Category select={categorySelect} setSelect={setCategorySelect} />
          </div>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center">
            <label className="text-lg font-semibold">Due Date</label>
            <div className="sm:w-61">
              <DatePicker date={date} setDate={setDate} />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between">
            <label className="text-lg font-semibold">Frequency</label>
            <Frequency select={select} setSelect={setSelect} />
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
            onClick={handleAddBill}
            className="bg-Purple rounded-xl py-3 font-medium text-white cursor-pointer"
          >
            Add Bill
          </button>
        </div>
      </div>
    </div>
  );
}
