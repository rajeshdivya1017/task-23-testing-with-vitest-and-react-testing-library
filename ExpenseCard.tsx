import type { Expense } from "../types";

interface ExpenseCardProps {
  expense: Expense;
  onEdit: (expense: Expense)=>void;
  onDelete: (id: number) => void;
}

export default function ExpenseCard({
  expense,
  onEdit,
  onDelete,
}: ExpenseCardProps) {
  return (
    <div className="expense-card">
      <h3>{expense.title}</h3>

      <p>
        <strong>Amount:</strong> ₹{expense.amount}
      </p>

      <p>
        <strong>Category:</strong> {expense.category}
      </p>

      <p>
        <strong>Date:</strong> {expense.date}
      </p>

      {expense.note && (
        <p>
          <strong>Note:</strong> {expense.note}
        </p>
      )}
    <div className="expense-actions">
      <button onClick={() => onEdit(expense)}>
  Update
</button>

<button onClick={() => onDelete(expense.id)}>
  Delete
</button>
</div>
    </div>
  );
}