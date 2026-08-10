// ==========================
// Category Types
// ==========================

export type Category =
  | "Food"
  | "Transport"
  | "Shopping"
  | "Health"
  | "Education"
  | "Other";

export type FilterType = "all" | "today" | "week" | "month";


// ==========================
// Expense Interface
// ==========================

export interface Expense {
  id: number;
  title: string;
  amount: number;
  category: Category;
  date: string;
  note?: string;
}


// ==========================
// User Interface
// ==========================

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  avatar?: string;
}


// ==========================
// Notification Interface
// ==========================

export interface Notification {
  id: number;
  message: string;
  isRead: boolean;
  createdAt: string;
}


// ==========================
// Toast Interface
// ==========================

export interface ToastMessage {
  id: number;
  text: string;
  type: "success" | "error";
}