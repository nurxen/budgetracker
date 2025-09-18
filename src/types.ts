// src/types.ts
export type BudgetItem = {
  description: string;
  amount: number;
  type: "Income" | "Expense";
  date: string;
};
