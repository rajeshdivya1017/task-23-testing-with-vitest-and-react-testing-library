import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import SummaryStats from "../SummaryStats";
import type { Expense } from "../../types";


const mockExpenses: Expense[] = [
  {
    id: 1,
    title: "Lunch",
    amount: 200,
    category: "Food",
    date: "2026-08-07",
  },
  {
    id: 2,
    title: "Bus",
    amount: 50,
    category: "Transport",
    date: "2026-08-07",
  },
];


describe("SummaryStats", () => {


  it("shows total spent correctly", () => {

    render(
      <SummaryStats expenses={mockExpenses} />
    );


    expect(
      screen.getByText(/250/i)
    ).toBeInTheDocument();

  });



  it("shows highest expense correctly", () => {

    render(
      <SummaryStats expenses={mockExpenses} />
    );


    expect(
      screen.getByText(/200/i)
    ).toBeInTheDocument();

  });



  it("shows most used category", () => {

    render(
      <SummaryStats expenses={mockExpenses} />
    );


    expect(
      screen.getByText(/Food/i)
    ).toBeInTheDocument();

  });



  it("shows zero values for empty expenses", () => {

    render(
      <SummaryStats expenses={[]} />
    );


    expect(
      screen.getAllByText(/0/i).length
    ).toBeGreaterThan(0);


    expect(
      screen.getByText(/None/i)
    ).toBeInTheDocument();

  });


});