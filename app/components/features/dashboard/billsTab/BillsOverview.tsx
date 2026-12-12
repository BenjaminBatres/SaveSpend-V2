import { IoCalendarOutline } from "react-icons/io5";
import { TbReceipt } from "react-icons/tb";
import UpcomingBill from "@/app/components/ui/UpcomingBill";
import { FaRegCheckCircle } from "react-icons/fa";
import { BsExclamationCircle } from "react-icons/bs";
import type Bill from "@/app/types/bill.types";

interface TBills {
  demoBills: Bill[];
}

export default function BillsOverview({ demoBills }: TBills) {
  const totalBills = demoBills.reduce(
    (total, bill) => total + bill.amount,
    0,
  );

  const upcomingBills = demoBills.filter(bill => bill.status === 'upcoming')
  const overdueBills = demoBills.filter(bill => bill.status === 'overdue')
  const paidBills = demoBills.filter(bill => bill.status === 'paid')

  const totalPaidBills = paidBills.reduce(
    (total, bill) => total + bill.amount,0
  )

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
      billsAmount: upcomingBills.length,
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


  const paid = demoBills.find((bill) => bill.status === "paid");
  const upcoming = demoBills.find((bill) => bill.status === "upcoming");
  const overdue = demoBills.find((bill) => bill.status === "overdue");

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
        <h2 className="font-semibold text-lg">Upcoming payments</h2>
        <div className="space-y-3">
          <UpcomingBill
            category={paid?.category}
            name={paid?.name}
            dueDate={3}
            status={paid?.status}
          />
          <UpcomingBill
            category={upcoming?.category}
            name={upcoming?.name}
            dueDate={5}
            status={upcoming?.status}
          />
          <UpcomingBill
            category={overdue?.category}
            name={overdue?.name}
            dueDate={-7}
            status={overdue?.status}
          />
        </div>
      </div>
    </div>
  );
}
