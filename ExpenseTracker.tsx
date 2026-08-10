import { useState } from "react";
import "../App.css";

import type { Expense, Category, FilterType } from "../types";
import useLocalStorage from "../hooks/useLocalStorage";
import useToast from "../hooks/useToast";

import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import FilterBar from "../components/FilterBar";
import SummaryStats from "../components/SummaryStats";
import ToastContainer from "../components/ToastContainer";

import { useTheme } from "../context/ThemeContext";
import Navbar from "../components/Navbar";


function ExpenseTracker() {

  const [expenses, setExpenses] =
    useLocalStorage<Expense[]>("expenses", []);

  const [editingExpense, setEditingExpense] =
    useState<Expense | null>(null);


  const { toasts, showToast, removeToast } = useToast();
  const { theme} = useTheme();


  const [category, setCategory] =
    useState<Category | "All">("All");


  const [filterType, setFilterType] =
    useState<FilterType>("all");


  const addExpense = (expense: Expense) => {

    setExpenses([
  ...expenses,
  expense,
]);

    showToast(
      "Expense added successfully",
      "success"
    );
    saveNotification("Expense added successfully 💰");
  };
  
  const saveNotification = (message: string) => {
  const notifications = JSON.parse(
    localStorage.getItem("notifications") || "[]"
  );

  notifications.unshift({
    id: Date.now(),
    message,
    isRead: false,
    createdAt: new Date().toLocaleString(),
  });

  localStorage.setItem(
    "notifications",
    JSON.stringify(notifications)
  );
};

  const handleEdit = (expense: Expense) => {
  setEditingExpense(expense);
};


const updateExpense = (updatedExpense: Expense) => {

 setExpenses(
   expenses.map((expense)=>
     expense.id === updatedExpense.id
       ? updatedExpense
       : expense
   )
 );

 showToast(
   "Expense updated successfully",
   "success"
 );

  saveNotification("Expense updated successfully ✏️");
  setEditingExpense(null);
};

  const deleteExpense = (id: number) => {

    setExpenses(
  expenses.filter(
    (expense) => expense.id !== id
  )
);
    

    showToast(
      "Expense deleted successfully",
      "success"
    );
    saveNotification("Expense deleted successfully 🗑️");
  };


  const filteredExpenses = expenses.filter((expense) => {

    const categoryMatch =
      category === "All" ||
      expense.category === category;


    const expenseDate = new Date(expense.date);
    const today = new Date();


    const timeMatch =
      filterType === "all"
        ? true
        : filterType === "today"
        ? expenseDate.toDateString() === today.toDateString()
        : filterType === "week"
        ? expenseDate >= new Date(
            today.setDate(today.getDate() - 7)
          )
        : filterType === "month"
        ? expenseDate.getMonth() === today.getMonth()
        : true;


    return categoryMatch && timeMatch;

  });

  


  return (
    
  <div className={`${theme} expense-container`}>
    <Navbar />
      <h1 >
        Expense Tracker - TypeScript
      </h1>

      
      <ExpenseForm
        onAddExpense={addExpense}
         onUpdateExpense={updateExpense}
        editingExpense={editingExpense}
      />


      <FilterBar
        category={category}
        setCategory={setCategory}
        filterType={filterType}
        setFilterType={setFilterType}
      />


      <ExpenseList
  expenses={filteredExpenses}
  onEdit={handleEdit}
  onDelete={deleteExpense}
/>


      <SummaryStats
        expenses={expenses}
      />


      <ToastContainer
        toasts={toasts}
         removeToast={removeToast}
              />

    </div>
  );
}


export default ExpenseTracker;