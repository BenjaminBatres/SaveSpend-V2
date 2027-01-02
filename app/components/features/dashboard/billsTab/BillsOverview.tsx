import { IoCalendarOutline } from "react-icons/io5";
import { TbReceipt } from "react-icons/tb";
import UpcomingBill from "@/app/components/ui/UpcomingBill";
import { FaRegCheckCircle } from "react-icons/fa";
import { BsExclamationCircle } from "react-icons/bs";
import type Bill from "@/app/types/bill.types";
import { LuCalendarCheck } from "react-icons/lu";

interface TBills {
  demoBills: Bill[];
}

export default function BillsOverview({ demoBills }: TBills) {
  const totalBills = demoBills.reduce((total, bill) => total + bill.amount, 0);

  const allUpcomingBills = demoBills.filter(
    (bill) => bill.status === "upcoming",
  );
  const overdueBills = demoBills.filter((bill) => bill.status === "overdue");
  const paidBills = demoBills.filter((bill) => bill.status === "paid");

  const totalPaidBills = paidBills.reduce(
    (total, bill) => total + bill.amount,
    0,
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const nextSevenDays = new Date(today);
  nextSevenDays.setDate(today.getDate() + 10);
  const upcomingBills = demoBills.filter((bill) => {
    const dueDate = new Date(`${bill.dueDate}T00:00:00`);

    return (
      bill.status !== "paid" && dueDate >= today && dueDate <= nextSevenDays
    );
  });

  const sortedUpcomingBills = [...upcomingBills].sort(
    (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
  );

  const billsOverview = [
    {
      icon: <TbReceipt className="text-Purple" />,
      title: "Monthly bills",
      amount: totalBills,
      desc: `Across ${demoBills.length} recurring bills`,
    },
    {
      icon: <IoCalendarOutline className="text-Purple" />,
      title: "Upcoming",
      billsAmount: allUpcomingBills.length,
      desc: "Bills due soon",
    },
    {
      icon: <FaRegCheckCircle className="text-Green" />,
      title: "Paid this monthly",
      amount: totalPaidBills,
      desc: "Payment completed",
    },
    {
      icon: <BsExclamationCircle className="text-pink-600" />,
      title: "Overdue",
      billsAmount: overdueBills.length,
      desc: "Require attention",
    },
  ];

  return (
    <div className="space-y-4 w-full">
      <div className="grid lg:grid-cols-2 gap-4">
        {billsOverview.map((overview, id) => (
          <div
            key={id}
            className="px-3 py-4 border border-zinc-100 shadow rounded-2xl"
          >
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-sm font-medium">{overview.title}</h3>
              <span className="text-xl">{overview.icon}</span>
            </div>
            {overview.amount ? (
              <h2 className="text-2xl font-bold">
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                }).format(overview.amount)}
              </h2>
            ) : (
              <h2 className="text-2xl font-bold">{overview.billsAmount}</h2>
            )}
            <p className="text-Gray-purple text-sm">{overview.desc}</p>
          </div>
        ))}
      </div>
      <div className="px-3 py-4 shadow rounded-2xl space-y-3.5">
        <div className="space-y-1.5">
          <h2 className="font-semibold text-lg">Upcoming payments</h2>
          <p className="text-Gray-purple text-sm">
            Bills due within the next 10 days
          </p>
        </div>
        <div className="space-y-3">
          {sortedUpcomingBills.length < 1 ? (
            <div className="flex justify-between items-center">
              <div className="flex gap-4">
                <div className="flex justify-center items-center size-12 bg-Purple-Theme rounded-2xl">
                  <LuCalendarCheck className="text-2xl text-Purple" />
                </div>
                <div>
                  <p className="text-[17px] font-semibold">
                    You're all caught up!
                  </p>
                  <p className="text-Gray-purple text-[15px]">
                    No bills due in the next 10 days.
                  </p>
                </div>
              </div>
              <div className="py-0.5 px-3 font-medium rounded-full bg-[#E5F7EE] text-Green">
                All Paid
              </div>
            </div>
          ) : (
            <>
              {sortedUpcomingBills.map((bill) => (
                <UpcomingBill
                  key={bill.id}
                  category={bill.category}
                  name={bill.name}
                  dueDate={bill.dueDate}
                  status={bill.status}
                  isPaid={bill.isPaid}
                />
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
