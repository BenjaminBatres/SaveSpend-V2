import { FaRegCalendarAlt, FaWallet } from "react-icons/fa";
import { ChartContainer } from "@/components/ui/chart";
import { Cell, Pie, PieChart } from "recharts";
import { LuChartNoAxesCombined } from "react-icons/lu";
export default function SavingsOverview() {
  const budget = 500;
  const spent = 150;

  const percentage = Math.round((spent / budget) * 100);
  const remaining = Math.max(budget - spent, 0);
  const data = [
    {
      name: "Spent",
      amount: Math.min(spent, budget),
      fill: "#6abd9a",
    },
    {
      name: "Remaining",
      amount: remaining,
      fill: "#E7E1EF",
    },
  ];

  const chartConfig = {
    spent: {
      label: "Spent",
      color: "#6abd9a",
    },
    remaining: {
      label: "Remaining",
      color: "#E7E1EF",
    },
  };
  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div className="rounded-2xl bg-Purple-Theme p-4 flex justify-between flex-wrap sm:flex-nowrap">
        <div className="flex gap-3">
          <div className="flex justify-center items-center size-12 rounded-lg bg-linear-to-t to-white from-[#e2d5fc]">
            <FaWallet className="text-3xl text-Purple" />
          </div>
          <div className="space-y-2">
            <h3 className="py-2 px-3 font-semibold bg-[#e2d5fc] rounded-2xl w-fit">
              Total Savings
            </h3>
            <h2 className="text-Purple text-[28px] sm:text-[30px] leading-[100%] font-semibold">
              $2,850.00
            </h2>
            <p className="text-sm">
              <span className="text-Green">+12%</span> from last month
            </p>
          </div>
        </div>
        <div>
          <LuChartNoAxesCombined className="text-5xl text-Purple" />
        </div>
      </div>
      <div className="rounded-2xl shadow py-4 px-4 sm:px-5 flex flex-col xs:flex-row xs:items-center justify-between gap-x-2 xs:gap-y-4">
        <div className="space-y-3.5">
          <div className="flex items-center gap-3">
            <div className="flex justify-center items-center size-12 bg-linear-to-t to-white from-[#e2d5fc] rounded-2xl">
              <FaRegCalendarAlt className="text-2xl sm:text-[28px] text-Purple" />
            </div>
            <h3 className="text-xl font-semibold">Monthly Savings</h3>
          </div>
          <div className="hidden xs:block">
            <h2 className="text-[28px] sm:text-[30px] leading-[100%] font-semibold">
              $150.00
            </h2>
            <p className="text-Gray-purple">of $500 goal</p>
          </div>
        </div>
        <div className="relative mb-4">
          <ChartContainer
            config={chartConfig}
            className="aspect-square w-full h-30"
          >
            <PieChart>
              <Pie
                data={data}
                dataKey="amount"
                nameKey="name"
                innerRadius={45}
                outerRadius={60}
                strokeWidth={0}
                startAngle={90}
                endAngle={-270}
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-bold text-[#241C35]">
              {percentage}%
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between xs:hidden">
          <h2 className="text-2xl font-semibold">$150.00</h2>
          <p className="text-Gray-purple">of $500 goal</p>
        </div>
      </div>
    </div>
  );
}
