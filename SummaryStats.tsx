import type { Expense } from "../types";

interface SummaryStatsProps {
  expenses: Expense[];
}

export default function SummaryStats({
  expenses,
}: SummaryStatsProps) {


  const totalSpent = expenses.reduce(
  (total, expense) => {
    return total + expense.amount;
  },
  0
);  

    const highestExpense =
  expenses.length > 0
    ? Math.max(...expenses.map((expense) => expense.amount))
    : 0;

   const categoryCount = expenses.reduce(
  (acc, expense) => {
    acc[expense.category] =
      (acc[expense.category] || 0) + 1;

    return acc;
  },
  {} as Record<string, number>
);


  const mostUsedCategory =
  Object.entries(categoryCount).length > 0
    ? Object.entries(categoryCount).sort(
        (a, b) => b[1] - a[1]
      )[0][0]
    : "None";
  return (
  <div className="summary-container">
     <h3 className="summary-title">
      Summary
    </h3>
  <div className="summary-card">
    <p>
      Total Spent: ₹{totalSpent}
    </p>
    <p>
  Highest Expense: ₹{highestExpense}
</p>
    <p>
  Most Used Category: {mostUsedCategory}
</p>
</div>
  </div>
);
}