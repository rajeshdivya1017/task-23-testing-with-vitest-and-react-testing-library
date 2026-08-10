import type { Expense, FilterType } from "../types";

// ==========================
// Format Currency
// ==========================
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(amount);
};

// ==========================
// Format Date
// ==========================
export const formatDate = (date: string): string => {
  const parsedDate = new Date(date);

  if (isNaN(parsedDate.getTime())) {
    return "Invalid Date";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// ==========================
// Total By Category
// ==========================
export const getTotalByCategory = (
  expenses: Expense[],
  category: string
): number => {
  return expenses
    .filter((expense) => expense.category === category)
    .reduce((total, expense) => total + expense.amount, 0);
};

// ==========================
// Filter Expenses
// ==========================
export const filterExpenses = (
  expenses: Expense[],
  category: string,
  period: FilterType
): Expense[] => {
  const today = new Date();

  return expenses.filter((expense) => {
    const expenseDate = new Date(expense.date);

    const categoryMatch =
      category === "all" || expense.category === category;

    let periodMatch = true;

    switch (period) {
      case "today":
        periodMatch =
          expenseDate.toDateString() === today.toDateString();
        break;

      case "week": {
        const weekAgo = new Date();
        weekAgo.setDate(today.getDate() - 7);
        periodMatch =
          expenseDate >= weekAgo && expenseDate <= today;
        break;
      }

      case "month":
        periodMatch =
          expenseDate.getMonth() === today.getMonth() &&
          expenseDate.getFullYear() === today.getFullYear();
        break;

      default:
        periodMatch = true;
    }

    return categoryMatch && periodMatch;
  });
};