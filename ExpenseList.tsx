import ExpenseCard from "./ExpenseCard";
import type { Expense } from "../types";

interface ExpenseListProps {
  expenses: Expense[];
  onEdit:(expense:Expense)=>void;
  onDelete: (id: number) => void;
}

export default function ExpenseList({
  expenses,
  onEdit,
  onDelete,
}: ExpenseListProps) {
  return (
    <div className="expense-list">
      {expenses.length === 0 ? (
        <p>No expenses found.</p>
      ) : (
        expenses.map((expense) => (
          <ExpenseCard
            key={expense.id}
            expense={expense}
             onEdit={onEdit}
             onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}