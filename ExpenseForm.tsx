import { useEffect } from "react";
import type { FormEvent } from "react";
import useForm from "../hooks/useForm";
import type { Expense, Category } from "../types";


const categories: Category[] = [
  "Food",
  "Transport",
  "Shopping",
  "Health",
  "Education",
  "Other",
];

interface ExpenseFormProps {
  onAddExpense: (expense: Expense) => void;
  onUpdateExpense: (expense: Expense) => void;
  editingExpense: Expense | null;
}

export default function ExpenseForm({
  onAddExpense,
  onUpdateExpense,
  editingExpense,
}: ExpenseFormProps) {

  const { values, setValues, handleChange, resetForm } = useForm({
    title: editingExpense?.title || "",
    amount: editingExpense?.amount.toString() || "",
    category: editingExpense?.category || "Food",
    date: editingExpense?.date || "",
    note: editingExpense?.note || "",
});

  useEffect(() => {
  if (editingExpense) {
    setValues({
      title: editingExpense.title,
      amount: editingExpense.amount.toString(),
      category: editingExpense.category,
      date: editingExpense.date,
      note: editingExpense.note || "",
    });
  }else {
    resetForm();
  }
}, [editingExpense, setValues]);


const handleSubmit = (
  e: FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  if (
    !values.title ||
    !values.amount ||
    !values.date
  ) {
    alert("All fields are required");
    return;
  }

  const expense: Expense = {
    id: editingExpense ? editingExpense.id : Date.now(),
    title: values.title,
    amount: Number(values.amount),
    category: values.category,
    date: values.date,
    note: values.note,
  };

  if (editingExpense) {
  onUpdateExpense(expense);
} else {
  onAddExpense(expense);
}
  resetForm();
};
  return (
    <div className="expense-form-container">
    <h3 className="form-title">
      Add New Expense
    </h3>

      <form className="expense-form" 
      onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={values.title}
            onChange={handleChange}
            placeholder="Enter expense title"
          />
        </div>

        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            name="amount"
            value={values.amount}
            onChange={handleChange}
            placeholder="Enter amount"
          />
        </div>
        <div className="form-group">
  <label htmlFor="category">Category</label>

  <select
  id="category"
  name="category"
  value={values.category}
  onChange={handleChange}
>
    {categories.map((category) => (
      <option
        key={category}
        value={category}
      >
        {category}
      </option>
    ))}
  </select>
</div>

    <div className="form-group">
  <label htmlFor="date">Date</label>

  <input
  id="date"
  type="date"
  name="date"
  value={values.date}
  onChange={handleChange}
/>
</div>

    <div className="form-group">
  <label>Note</label>

  <textarea
    name="note"
    value={values.note}
    onChange={handleChange}
    placeholder="Optional note"
    rows={3}
  />
</div>
    <div className="form-button">
  <button 
  className="add-expense-btn"
  type="submit"
>
  {editingExpense ? "Update Expense" : "Add Expense"}
</button>
</div>
      </form>
    </div>
  );
}