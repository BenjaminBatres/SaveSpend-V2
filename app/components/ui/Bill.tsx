import { billCategories } from "@/app/data/bill-categories";
import { BsThreeDotsVertical } from "react-icons/bs";
import { getBillStatus } from "@/lib/bill.utils";
type TBill = {
  id: string;
  name: string;
  amount: number;
  category: string;
  dueDate: string;
  frequency: string;
  status: string;
  handleEditClick: (id: string) => void;
};

export default function Bill({
  id,
  amount,
  category,
  dueDate,
  frequency,
  name,
  status,
  handleEditClick,
}: TBill) {
  const billCategory = billCategories.find((bill) => bill?.name === category);
  const billStatus = getBillStatus(dueDate, status);
  const getBillStatusBadge = (status?: string) => {
    if (status === "paid") {
      return "bg-[#E5F7EE] text-Green";
    }
    if (status === "upcoming") {
      return "bg-[#F0E9FF] text-Purple";
    }
    if (status === "overdue") {
      return "bg-[#FDEBEC] text-[#d75b1d]";
    }
    if (status === "due today") {
      return "bg-[#FFF6D9] text-[#A47A18]";
    }
  };

  return (
    <tr className="border-b cursor-pointer" onClick={() => handleEditClick(id)}>
      {/* Name */}
      <td className="py-5 font-medium flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <div className="flex justify-center items-center size-12 rounded-xl bg-Purple-Theme">
            <span className="text-Purple text-2xl">{billCategory?.icon}</span>
          </div>
          <span className="max-w-30 xl:max-w-full">{name}</span>
        </div>
        {/* Status */}
        <div className="flex items-center gap-2">
          <div
            className={`md:hidden py-0.5 px-3 w-fit rounded-full font-medium capitalize ${getBillStatusBadge(billStatus)}`}
          >
            {billStatus}
          </div>
          <div className="sm:hidden text-sm text-zinc-500">
            {new Date(dueDate).toLocaleDateString("en-US", {
              day: "numeric",
              month: "short",
              timeZone: "UTC",
            })}
          </div>
        </div>
      </td>
      {/* Date */}
      <td className="hidden sm:table-cell pl-5">
        <div>
          {new Date(dueDate).toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            timeZone: "UTC",
          })}
        </div>
        <div className="md:hidden">{category}</div>
      </td>
      {/* Category */}
      <td className="hidden md:table-cell font-medium pl-5">{category}</td>
      {/* Amount */}
      <td className="font-semibold pl-5 text-right md:text-left relative pr-5 md:pr-0">
        <BsThreeDotsVertical className="absolute -right-2 top-12 text-2xl md:hidden" />
        <div className="md:hidden capitalize text-lg">{frequency}</div>
        {status === "paid" ? (
          <span className="text-[#E05252] font-semibold">
            {new Intl.NumberFormat("en-US", {
              style: "currency",
              currency: "USD",
            }).format(amount * -1)}
          </span>
        ) : (
          <span className="font-semibold">
            {new Intl.NumberFormat("en-US", {
              style: "currency",
              currency: "USD",
            }).format(amount)}
          </span>
        )}
        <div className="sm:hidden font-normal text-sm text-zinc-500">
          {category}
        </div>
      </td>
      {/* Paying for */}
      <td className="hidden md:table-cell font-semibold capitalize pl-5 text-lg">
        {frequency}
      </td>
      {/* Status */}
      <td className="hidden md:table-cell pl-5 relative">
        <div
          className={`py-0.5 px-3 w-fit rounded-full font-medium capitalize ${getBillStatusBadge(billStatus)}`}
        >
          {billStatus}
        </div>
        <BsThreeDotsVertical className="absolute -right-3 xl:right-0 top-9.5 text-[22px]" />
      </td>
    </tr>
  );
}
