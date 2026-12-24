export type SavingsTip = {
  id: string;
  title: string;
  category: "Saving" | "Spending" | "Budgeting" | "Planning";
  description: string;
  whyItMatters: string;
  example?: {
    title: string;
    subtitle?: string;
    items: {
      label: string;
      value: string;
    }[];
  };
  steps: string[];
  actionText: string;
  actionType: "budget" | "goal" | "savings" | "transactions" | "bills";
};

export const savingsTips: SavingsTip[] = [
  {
    id: "50-30-20",
    title: "The 50/30/20 Budgeting Rule",
    category: "Budgeting",
    description:
      "A simple budgeting guideline that helps you divide your monthly take-home income into three spending categories.",
    whyItMatters:
      "It gives you a starting point for balancing essential expenses, personal spending, and savings.",
    example: {
      title: "$4,000",
      subtitle: "Monthly take-home income",
      items: [
        { label: "Needs (50%)", value: "$2,000" },
        { label: "Wants (30%)", value: "$1,200" },
        { label: "Savings & debt (20%)", value: "$800" },
      ],
    },
    steps: [
      "Calculate your monthly take-home income.",
      "Divide it into the three categories.",
      "Compare your current spending against those targets.",
      "Adjust your budget to better match your priorities.",
    ],
    actionText: "Create a Budget",
    actionType: "budget",
  },
  {
    id: "emergency-fund",
    title: "Build an Emergency Fund",
    category: "Saving",
    description:
      "Set money aside for unexpected expenses such as car repairs or unexpected loss of income.",
    whyItMatters:
      "An emergency fund can help you handle unexpected costs without disrupting your regular budget.",
    example: {
      title: "Emergency savings milestones",
      items: [
        { label: "First milestone", value: "500" },
        { label: "One month of expenses", value: "2000" },
        { label: "Three months of expenses", value: "6000" },
      ],
    },
    steps: [
      "Calculate your essential monthly expenses.",
      "Set an initial savings target.",
      "Contribute a manageable amount regularly.",
      "Gradually work toward several months of essential expenses.",
    ],
    actionText: "Create Emergency Fund Goal",
    actionType: "goal",
  },
  {
    id: "pay-yourself-first",
    title: "Pay Yourself First",
    category: "Saving",
    description:
      "Set aside a portion of your income as soon as you receive it instead of waiting to see what remains at the end of the month.",
    whyItMatters: "It makes saving part of your regular financial routine.",
    example: {
      title: "$3,000 monthly income",
      items: [
        { label: "10% savings contribution", value: "300" },
        { label: "Remaining income", value: "2700" },
        { label: "Yearly contributions", value: "3600" },
      ],
    },
    steps: [
      "Decide how much you can comfortably save.",
      "Choose a consistent contribution amount.",
      "Set a recurring reminder or automatic bank transfer.",
      "Track your contributions.",
    ],
    actionText: "Add Savings",
    actionType: "savings",
  },
  {
    id: "smart-goals",
    title: "Set SMART Savings Goals",
    category: "Saving",
    description:
      "Create savings targets that are specific, measurable, achievable, relevant, and time-bound.",
    whyItMatters:
      "A clear target and deadline make it easier to plan contributions and measure progress.",
    example: {
      title: "Saving for a new laptop",
      items: [
        { label: "Target amount", value: "$1,500" },
        { label: "Monthly contribution", value: "$150" },
        { label: "Time needed", value: "10 months" },
      ],
    },
    steps: [
      "Choose something you want to save for.",
      "Determine how much it will cost.",
      "Set a realistic target date.",
      "Calculate your regular contribution.",
      "Monitor your progress.",
    ],
    actionText: "Set a Goal",
    actionType: "goal",
  },
  {
    id: "track-spending",
    title: "Track Your Spending",
    category: "Spending",
    description:
      "Understand where your money goes and identify spending patterns.",
    whyItMatters:
      "Reviewing your expenses helps you identify categories where you may want to make adjustments.",
    example: {
      title: "Example monthly food spending",
      items: [
        { label: "Groceries", value: "350" },
        { label: "Restaurants", value: "180" },
        { label: "Coffee shops", value: "70" },
        { label: "Total", value: "600" },
      ],
    },
    steps: [
      "Record transactions regularly.",
      "Assign transactions to categories.",
      "Review your spending weekly.",
      "Identify areas where you could adjust spending.",
    ],
    actionText: "Review Transactions",
    actionType: "transactions",
  },
  {
    id: "subscriptions",
    title: "Review Your Subscriptions",
    category: "Spending",
    description:
      "Recurring subscription payments can add up over time. Review services you no longer use.",
    whyItMatters:
      "Removing unused subscriptions can free up money for other priorities.",
    example: {
      title: "Example monthly subscriptions",
      items: [
        { label: "Streaming service", value: "$15.99" },
        { label: "Music service", value: "$11.99" },
        { label: "Cloud storage", value: "$9.99" },
        { label: "Other membership", value: "$14.99" },
        { label: "Total", value: "$52.96" },
      ],
    },
    steps: [
      "Review your recurring payments.",
      "Identify services you rarely use.",
      "Decide which subscriptions are worth keeping.",
      "Cancel unwanted services with their providers.",
    ],
    actionText: "Review Bills",
    actionType: "bills",
  },
  {
    id: "reduce-spending",
    title: "Reduce Unnecessary Spending",
    category: "Spending",
    description:
      "Make small adjustments to everyday spending without giving up everything you enjoy.",
    whyItMatters:
      "Small, consistent reductions can free up money for your financial priorities.",
    example: {
      title: "Potential monthly savings",
      items: [
        { label: "Fewer restaurant visits", value: "$40" },
        { label: "Fewer impulse purchases", value: "$30" },
        { label: "Unused subscriptions", value: "$15" },
        { label: "Total", value: "$85" },
      ],
    },
    steps: [
      "Review your recent transactions.",
      "Identify expenses you could reduce.",
      "Set a realistic spending limit.",
      "Redirect the money saved toward a financial goal.",
    ],
    actionText: "Review Spending",
    actionType: "transactions",
  },
  {
    id: "upcoming-bills",
    title: "Plan for Upcoming Bills",
    category: "Planning",
    description:
      "Keep track of payment dates to prepare for upcoming expenses.",
    whyItMatters:
      "Knowing what's coming due helps you organize your monthly cash flow.",
    example: {
      title: "Example monthly bills",
      items: [
        { label: "Rent", value: "$1,200" },
        { label: "Car insurance", value: "$135" },
        { label: "Internet", value: "$65" },
        { label: "Phone", value: "$55" },
      ],
    },
    steps: [
      "List your recurring bills.",
      "Record their amounts and due dates.",
      "Review upcoming payments weekly.",
      "Set reminders through your preferred calendar or payment provider.",
    ],
    actionText: "View Upcoming Bills",
    actionType: "bills",
  },
  {
    id: "savings-milestones",
    title: "Celebrate Small Savings Milestones",
    category: "Saving",
    description:
      "Recognize smaller achievements while working toward your larger savings goals.",
    whyItMatters:
      "Celebrating progress can help you stay motivated and consistent.",
    example: {
      title: "Progress toward a $2,000 goal",
      items: [
        { label: "25% complete", value: "500" },
        { label: "50% complete", value: "1000" },
        { label: "75% complete", value: "1500" },
        { label: "Goal reached", value: "2000" },
      ],
    },
    steps: [
      "Create a savings goal.",
      "Break it into smaller milestones.",
      "Track your progress regularly.",
      "Celebrate each milestone responsibly.",
    ],
    actionText: "View Savings Goals",
    actionType: "goal",
  },
  {
    id: "monthly-budget-review",
    title: "Review Your Budget Monthly",
    category: "Budgeting",
    description:
      "Review your budget every month to ensure your spending limits and savings targets still make sense.",
    whyItMatters:
      "Your income, expenses, and financial priorities can change over time.",
    steps: [
      "Review your monthly income.",
      "Compare actual spending against your budgets.",
      "Identify categories where you overspent or underspent.",
      "Adjust your budgets and savings contributions.",
      "Set targets for the next month.",
    ],
    actionText: "Review Budget",
    actionType: "budget",
  },
];
