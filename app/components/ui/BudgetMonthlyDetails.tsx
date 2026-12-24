export default function BudgetMonthlyDetails() {
  const monthlyBudgets = [
    {
      title: "Groceries",
      budget: "$400",
      spent: "$350",
      status: "Under budget",
    },
    {
      title: "Entertainment",
      budget: "$150",
      spent: "$175",
      status: "Over budget",
    },
    {
      title: "Transportation",
      budget: "$200",
      spent: "$180",
      status: "Under budget",
    },
  ];
  return (
    <div className="space-y-1.5">
      <h2 className="text-xl font-semibold">Example monthly budget review</h2>

      {monthlyBudgets.map((budget, id) => (
        <div key={id} className="space-y-1.5">
          <h3 className="text-lg font-semibold">{budget.title}</h3>
          <div className="flex justify-between">
            <p className="text-Gray-purple text-[15px]">
              Budget: {budget.budget}
            </p>
            <p className="text-Gray-purple text-[15px]">
              Spent: {budget.spent}
            </p>
          </div>
          <div className="flex justify-end">
            <div
              className={`p-1 px-3 rounded-full text-sm font-medium ${budget.status === "Over budget" ? "bg-red-100 text-red-500" : "text-Green bg-[#E5F7EE]"} w-fit`}
            >
              {budget.status}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
