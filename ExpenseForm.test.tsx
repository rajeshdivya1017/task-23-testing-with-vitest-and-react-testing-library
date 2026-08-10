import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ExpenseForm from "../ExpenseForm";

describe("ExpenseForm", () => {
  const onAddExpense = vi.fn();
  const onUpdateExpense = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders all form fields", () => {
    render(
      <ExpenseForm
        onAddExpense={onAddExpense}
        onUpdateExpense={onUpdateExpense}
        editingExpense={null}
      />
    );

    expect(
      screen.getByPlaceholderText(/enter expense title/i)
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText(/enter amount/i)
    ).toBeInTheDocument();

    expect(screen.getByLabelText(/category/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
  });

  it("shows alert when required fields are empty", async () => {
    const alertMock = vi
      .spyOn(window, "alert")
      .mockImplementation(() => {});

    const user = userEvent.setup();

    render(
      <ExpenseForm
        onAddExpense={onAddExpense}
        onUpdateExpense={onUpdateExpense}
        editingExpense={null}
      />
    );

    await user.click(screen.getByRole("button"));

    expect(alertMock).toHaveBeenCalledWith(
      "All fields are required"
    );

    expect(onAddExpense).not.toHaveBeenCalled();

    alertMock.mockRestore();
  });

  it("calls onAddExpense with valid data", async () => {
    const user = userEvent.setup();

    render(
      <ExpenseForm
        onAddExpense={onAddExpense}
        onUpdateExpense={onUpdateExpense}
        editingExpense={null}
      />
    );

    await user.type(
      screen.getByPlaceholderText(/enter expense title/i),
      "Coffee"
    );

    await user.type(
      screen.getByPlaceholderText(/enter amount/i),
      "80"
    );

    await user.type(
      screen.getByLabelText(/date/i),
      "2026-08-07"
    );

    await user.click(screen.getByRole("button"));

    expect(onAddExpense).toHaveBeenCalledTimes(1);

    expect(onAddExpense).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Coffee",
        amount: 80,
      })
    );
  });

  it("resets form after successful submit", async () => {
    const user = userEvent.setup();

    render(
      <ExpenseForm
        onAddExpense={onAddExpense}
        onUpdateExpense={onUpdateExpense}
        editingExpense={null}
      />
    );

    const titleInput = screen.getByPlaceholderText(
      /enter expense title/i
    ) as HTMLInputElement;

    await user.type(titleInput, "Snacks");

    await user.type(
      screen.getByPlaceholderText(/enter amount/i),
      "120"
    );

    await user.type(
      screen.getByLabelText(/date/i),
      "2026-08-07"
    );

    await user.click(screen.getByRole("button"));

    expect(titleInput.value).toBe("");
  });
});