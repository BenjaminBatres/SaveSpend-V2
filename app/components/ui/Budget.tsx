import { categoryColors } from "@/app/data/category-colors";
import type Budget from "@/app/types/budget.types";
import { billCategories } from "@/app/data/bill-categories";
import { BsThreeDotsVertical } from "react-icons/bs";

interface IProps {
  id: string;
  handleEditClick: (id: string) => void;
  spent: number;
  amount: number;
  category: string;
}
export default function Budget({
  spent,
  amount,
  category,
  handleEditClick,
  id,
}: IProps) {
  const colors = categoryColors[category as keyof typeof categoryColors];
  const billCategory = billCategories.find((bill) => bill?.name === category);
  const budgetPercent = Math.floor((spent / amount) * 100);
  const formatAmount = (amount: number) => {
    return amount >= 10000 ? `${(amount / 1000).toFixed(0)}k` : amount;
  };

  const handleBudgetMet = (percent: number) => {
    if (percent > 100) {
      return 100;
    } else {
      return percent;
    }
  };
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="flex gap-4 w-full flex-2 2xl:flex-auto">
        <div className="flex justify-center items-center size-10 bg-Purple-Theme rounded-full">
          <span className="text-2xl" style={{ color: colors.text }}>
            {billCategory?.icon}
          </span>
        </div>
        <div className="w-full space-y-1">
          <h3 className="font-semibold">{category}</h3>
          <div className="w-full bg-Purple-Theme rounded-full">
            <div
              className="h-3 bg-Purple rounded-full"
              style={{
                width: `${budgetPercent > 100 ? "100" : `${budgetPercent}`}% `,
              }}
            />
          </div>
        </div>
      </div>
      <div className="flex items-end justify-end gap-5 2xl:gap-10 sm:w-[45%] xl:w-auto 2xl:w-[45%]">
        <div className="font-semibold">
          ${formatAmount(spent)} / ${formatAmount(amount)}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-Green font-semibold">
            {handleBudgetMet(Math.floor((spent / amount) * 100))}%
          </span>
          <BsThreeDotsVertical
            className="text-xl cursor-pointer"
            onClick={() => handleEditClick(id)}
          />
        </div>
      </div>
    </div>
  );
}
