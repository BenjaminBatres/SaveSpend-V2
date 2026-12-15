import { FaRegCheckCircle, FaRegTrashAlt } from "react-icons/fa";
import { RxReload } from "react-icons/rx";

interface IProps {
  id: string;
  isOpen: boolean;
  handleIsPaid: (id: string) => void;
  handleEditClick: (id: string) => void;
}
export default function DropdownMenu({
  isOpen,
  handleIsPaid,
  id,
  handleEditClick,
}: IProps) {
  const markButtons = [
    {
      icon: <FaRegCheckCircle className="text-Green text-lg" />,
      title: "Paid",
    },
    {
      icon: <RxReload className="text-lg" />,
      title: "Unpaid",
    },
  ];
  return (
    <div
      className={`${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"} absolute right-0 z-20 rounded-lg px-4 py-3.5 bg-white border shadow space-y-3 w-50`}
    >
      {markButtons.map((item) => (
        <button
          key={item.title}
          onClick={() => handleIsPaid(id)}
          className="flex items-center gap-3 cursor-pointer"
        >
          {item.icon}
          <span className="font-normal">{item.title} Paid</span>
        </button>
      ))}
      <button
        onClick={() => handleEditClick(id)}
        className="font-medium flex items-center gap-3 cursor-pointer py-3 border-y w-full"
      >
        <FaRegTrashAlt className="text-[17px] text-rose-600" /> Delete Bill
      </button>
    </div>
  );
}
