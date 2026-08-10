import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ExpenseCard from "../ExpenseCard";
import type { Expense } from "../../types";

const mockExpense: Expense = {
  id: 1,
  title: "Lunch",
  amount: 250,
  category: "Food",
  date: "2026-08-07",
  note: "Office lunch",
};

describe("ExpenseCard", () => {
  it("renders expense title", () => {
    render(
      <ExpenseCard
        expense={mockExpense}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    );

    expect(screen.getByText("Lunch")).toBeInTheDocument();
  });

  it("renders expense amount", () => {
    render(
      <ExpenseCard
        expense={mockExpense}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    );

    expect(screen.getByText(/250/)).toBeInTheDocument();
  });

  it("renders expense category", () => {
    render(
      <ExpenseCard
        expense={mockExpense}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    );

    expect(screen.getByText("Food")).toBeInTheDocument();
  });

  it("shows delete button", () => {
    render(
      <ExpenseCard
        expense={mockExpense}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    );

    expect(
      screen.getByRole("button", { name: /delete/i })
    ).toBeInTheDocument();
  });

  it("calls onDelete with correct id", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();

    render(
      <ExpenseCard
        expense={mockExpense}
        onEdit={vi.fn()}
        onDelete={onDelete}
      />
    );

    await user.click(
      screen.getByRole("button", { name: /delete/i })
    );

    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledWith(1);
  });
});