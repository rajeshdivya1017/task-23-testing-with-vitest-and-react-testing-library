import { describe, it, expect } from "vitest";
import {
  formatCurrency,
  formatDate,
  getTotalByCategory,
  filterExpenses,
} from "../formatters";
import type { Expense } from "../../types";

describe("formatCurrency", () => {
  it("formats a positive amount", () => {
    expect(formatCurrency(1500)).toBe("₹1,500.00");
  });

  it("formats zero correctly", () => {
    expect(formatCurrency(0)).toBe("₹0.00");
  });

  it("formats a large number", () => {
    expect(formatCurrency(1234567)).toBe("₹12,34,567.00");
  });
});

describe("formatDate", () => {
  it("formats a valid date", () => {
    expect(formatDate("2026-08-06")).toContain("2026");
  });

  it("returns Invalid Date for invalid input", () => {
    expect(formatDate("abc")).toBe("Invalid Date");
  });
});

const expenses: Expense[] = [
  {
    id: 1,
    title: "Lunch",
    amount: 250,
    category: "Food",
    date: "2026-08-06",
  },
  {
    id: 2,
    title: "Bus",
    amount: 100,
    category: "Transport",
    date: "2026-08-06",
  },
  {
    id: 3,
    title: "Dinner",
    amount: 350,
    category: "Food",
    date: "2026-08-07",
  },
];

describe("getTotalByCategory", () => {
  it("returns total for matching category", () => {
    expect(getTotalByCategory(expenses, "Food")).toBe(600);
  });

  it("returns 0 when category is not found", () => {
    expect(getTotalByCategory(expenses, "Health")).toBe(0);
  });

  it("returns 0 for empty array", () => {
    expect(getTotalByCategory([], "Food")).toBe(0);
  });
});

describe("filterExpenses", () => {
  it("filters by category", () => {
    const result = filterExpenses(expenses, "Food", "all");
    expect(result).toHaveLength(2);
  });

  it("returns all expenses when category is all", () => {
    const result = filterExpenses(expenses, "all", "all");
    expect(result).toHaveLength(3);
  });

  it("returns an array", () => {
    expect(Array.isArray(filterExpenses(expenses, "Food", "all"))).toBe(true);
  });
});