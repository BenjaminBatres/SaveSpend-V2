import Budget from "../../ui/Budget";
import type TBudget from "@/app/types/budget.types";
interface IProps {
  budgets: TBudget[];
  handleEditClick: (id: string) => void
}
export default function BudgetCategories({ budgets, handleEditClick }: IProps) {
  return (
    <div className="shadow rounded-2xl p-4 pr-0 space-y-6 xl:w-[65%]">
      <h2 className="text-xl font-semibold">Budget Categories</h2>
      <div className="space-y-6 max-h-60 overflow-y-auto pr-2">
        {budgets.map((budget) => (
          <Budget
            key={budget.id}
            id={budget.id}
            category={budget.category}
            spent={budget.spent}
            amount={budget.amount}
            handleEditClick={handleEditClick}
          />
        ))}
      </div>
    </div>
  );
}
