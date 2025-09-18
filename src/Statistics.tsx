// src/Statistics.tsx
import { Typography, Box } from "@mui/material";
import type { BudgetItem } from "./types";

type StatisticsProps = {
  items: BudgetItem[];
};

function Statistics({ items }: StatisticsProps) {
  const totalIncome = items
    .filter((i) => i.type === "Income")
    .reduce((sum, curr) => sum + curr.amount, 0);

  const totalExpense = items
    .filter((i) => i.type === "Expense")
    .reduce((sum, curr) => sum + curr.amount, 0);

  const saldo = totalIncome + totalExpense;

  return (
    <Box p={3}>
      <Typography variant="h5">Statistics</Typography>
      <Typography>Total Income: {totalIncome}</Typography>
      <Typography>Total Expense: {totalExpense}</Typography>
      <Typography>Saldo: {saldo}</Typography>
    </Box>
  );
}

export default Statistics;
