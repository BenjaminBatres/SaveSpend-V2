import { FaRegCheckCircle, FaRegTrashAlt } from "react-icons/fa";
import { RxReload } from "react-icons/rx";
interface IProps {
  id: string;
  isOpen: boolean;
  handleEditClick: (id: string) => void;
  handleMarkAsPaid: (id: string) => void;
  handleMarkAsUnPaid: (id: string) => void;
  setIsOpen: (isOpen: boolean) => void;
}
export default function DropdownMenu({
  isOpen,
  id,
  handleEditClick,
  handleMarkAsPaid,
  handleMarkAsUnPaid,
  setIsOpen,
}: IProps) {
  return (
    <div
      className={`${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"} absolute right-0 z-20 rounded-lg px-4 py-3.5 bg-white border shadow space-y-3 w-45`}
    >
      <button
        onClick={() => {
          (handleMarkAsPaid(id), setIsOpen(false));
        }}
        className="flex items-center gap-3 cursor-pointer"
      >
        <FaRegCheckCircle className="text-Green text-lg" />
        <span className="font-normal">Paid</span>
      </button>
      <button
        onClick={() => {
          (handleMarkAsUnPaid(id), setIsOpen(false));
        }}
        className="flex items-center gap-3 cursor-pointer"
      >
        <RxReload className="text-lg" />
        <span className="font-normal">Unpaid</span>
      </button>

      <button
        onClick={() => handleEditClick(id)}
        className="font-medium flex items-center gap-3 cursor-pointer py-3 border-y w-full"
      >
        <FaRegTrashAlt className="text-[17px] text-rose-600" /> Delete Bill
      </button>
    </div>
  );
}
