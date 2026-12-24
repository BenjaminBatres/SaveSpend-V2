export default function BudgetRuleDetails() {
  const budgetRules = [
    {
      title: "Needs",
      percent: 50,
      descripiton: "Housing, groceries, utilities and essential bills.",
    },
    {
      title: "Wants",
      percent: 30,
      descripiton: "Entertainment, shopping, dining out and hobbies.",
    },
    {
      title: "Savings & Debt",
      percent: 20,
      descripiton:
        "Savings goals, emergency funds and additional debt payments.",
    },
  ];
  return (
    <div className="space-y-1.5">
      <h4 className="font-semibold">How it works</h4>
      <p className="text-Gray-purple text-sm">
        Divide your monthly take-home income into three categories.
      </p>

      <div className="space-y-3">
        {budgetRules.map((rule, id) => (
          <div className="space-y-2" key={id}>
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">{rule.title}</h3>
              <p
                className={`font-semibold text-lg ${id === 0 ? "text-Purple" : id === 1 ? "text-pink-700" : "text-Green"}`}
              >
                {rule.percent}%
              </p>
            </div>
            <div className={`w-full rounded-full bg-[#e7e1ef]`}>
              <div
                className={`h-3 rounded-full ${id === 0 ? "bg-Purple w-1/2" : id === 1 ? "bg-pink-700 w-[30%]" : "bg-Green w-[20%]"}`}
              ></div>
            </div>
            <p className="text-sm text-Gray-purple">{rule.descripiton}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
