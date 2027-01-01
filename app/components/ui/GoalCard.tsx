import { savingsGoalsCategories } from "@/app/data/savings-goals-categories";

interface IProps {
  title: string;
  category: string;
  spent: number;
  amount: number;
  activeGoal: null | number;
  handleSelectedSavingsGoal: (id: string, idx: null | number) => void;
  id: string;
  idx: number;
}

export default function GoalCard({
  title,
  category,
  amount,
  spent,
  activeGoal,
  idx,
  id,
  handleSelectedSavingsGoal,
}: IProps) {
  const savingsGoalsCategory = savingsGoalsCategories.find(
    (savingsGoal) => savingsGoal.name === category,
  );
  const goalPercent = Math.floor((spent / amount) * 100);

  const handleGoalMet = (percent: number) => {
    if (percent > 100) {
      return 100;
    } else {
      return percent;
    }
  };
  return (
    <div
      onClick={() => handleSelectedSavingsGoal(id, idx)}
      className={`shadow border rounded-2xl p-3 space-y-2.5 ${activeGoal === idx ? "border-Purple border-2" : "border-inherit"} cursor-pointer`}
    >
      <div className="flex justify-between items-center">
        <div className="flex gap-3">
          <div className="flex justify-between items-center">
            <div
              className="flex justify-center items-center size-12 rounded-xl text-2xl"
              style={{
                backgroundColor: savingsGoalsCategory?.background,
                color: savingsGoalsCategory?.color,
              }}
            >
              {savingsGoalsCategory?.icon}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-Gray-purple">{category}</p>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <p className="text-Gray-purple font-medium text-[15px]">Saved</p>
          <div className="text-[15px]">
            <span className="font-semibold">${spent.toLocaleString()}</span> /{" "}
            <span className="text-Gray-purple">${amount.toLocaleString()}</span>
          </div>
        </div>
        <div className="space-y-2.5">
          <div
            className="w-full rounded-full"
            style={{ backgroundColor: savingsGoalsCategory?.background }}
          >
            <div
              className="h-2.5 rounded-full"
              style={{
                width: `${goalPercent > 100 ? "100" : `${goalPercent}`}% `,
                backgroundColor: savingsGoalsCategory?.color,
              }}
            />
          </div>
          <p className="text-Gray-purple text-sm font-medium">
            {handleGoalMet(goalPercent)}% completed
          </p>
        </div>
      </div>
    </div>
  );
}
