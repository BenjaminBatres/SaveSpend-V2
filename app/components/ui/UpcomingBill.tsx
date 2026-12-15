import { billCategories } from "@/app/data/bill-categories";
import { getBillStatus } from "@/lib/bill.utils";
interface IBill {
  name?: string;
  category?: string;
  dueDate: string;
  status?: string;
  isPaid: boolean;
}

export default function UpcomingBill({
  name,
  category,
  dueDate,
  isPaid,
}: IBill) {
  const billCategory = billCategories.find((bill) => bill?.name === category);
  const billStatus = getBillStatus(dueDate, isPaid);
  const getBillStatusBadge = (status?: string) => {
    if (status === "paid" || isPaid) {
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
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="flex justify-center items-center size-12 rounded-xl bg-Purple-Theme">
          <span className="text-Purple text-2xl">{billCategory?.icon}</span>
        </div>
        <div>
          <h3 className="font-medium">{name}</h3>
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-1 text-Gray-purple">
            <span className="text-[15px]">{category} &middot;</span>
            <span className="text-sm sm:text-[15px]">
              Due{" "}
              {new Date(dueDate).toLocaleDateString("en-US", {
                year: "numeric",
                day: "numeric",
                month: "short",
                timeZone: "UTC",
              })}
            </span>
          </div>
        </div>
      </div>
      <div
        className={`py-0.5 px-3 text-sm font-medium capitalize ${getBillStatusBadge(billStatus)} rounded-full`}
      >
        {billStatus}
      </div>
    </div>
  );
}
