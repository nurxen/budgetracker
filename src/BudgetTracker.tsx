// src/BudgetTracker.tsx
import { useState } from "react";
import BudgetItems from "./BudgetItems";
import type { BudgetItem } from "./types";

// MUI imports
import {
  AppBar,
  Toolbar,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  Box,
  Stack,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs, { Dayjs } from "dayjs";

function BudgetTracker() {
  const [item, setItem] = useState<BudgetItem>({
    description: "",
    amount: 0,
    type: "Income",
    date: "",
  });

  const [items, setItems] = useState<BudgetItem[]>([]);
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);

  const handleAdd = () => {
    if (!item.description || !selectedDate || isNaN(item.amount) || item.amount <= 0) {
      alert("Please fill in all fields correctly!");
      return;
    }

    const formattedDate = selectedDate.format("YYYY-MM-DD");

    const newItem = {
      ...item,
      amount: item.type === "Expense" ? -Math.abs(item.amount) : Math.abs(item.amount),
      date: formattedDate,
    };

    setItems([...items, newItem]);

    setItem({ description: "", amount: 0, type: "Income", date: "" });
    setSelectedDate(null);
  };

  const handleDelete = (rowId: number) => {
    setItems(items.filter((_, index) => index !== rowId));
  };

  const totalBalance = items.reduce((sum, curr) => sum + curr.amount, 0);

  return (
    <>
      {/* App Bar */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Budget Tracker</Typography>
        </Toolbar>
      </AppBar>

      {/* Form */}
      <Box p={3}>
        <Stack direction="row" spacing={2} alignItems="center">
          <TextField
            label="Description"
            value={item.description}
            onChange={(e) => setItem({ ...item, description: e.target.value })}
          />

          <TextField
            label="Amount"
            type="number"
            value={item.amount === 0 ? "" : item.amount}
            onChange={(e) => setItem({ ...item, amount: Number(e.target.value) })}
          />

          <Select
            value={item.type}
            onChange={(e) => setItem({ ...item, type: e.target.value as "Income" | "Expense" })}
          >
            <MenuItem value="Income">Income</MenuItem>
            <MenuItem value="Expense">Expense</MenuItem>
          </Select>

          <DatePicker
            label="Date"
            value={selectedDate}
            onChange={(newValue) => setSelectedDate(newValue)}
          />

          <Button variant="contained" color="primary" onClick={handleAdd}>
            Add
          </Button>
        </Stack>
      </Box>

      {/* Balance */}
      <Box p={3}>
        <Typography variant="h6">Current Balance: {totalBalance}</Typography>
      </Box>

      {/* DataGrid Table */}
      <Box p={3}>
        <BudgetItems items={items} handleDelete={handleDelete} />
      </Box>
    </>
  );
}

export default BudgetTracker;
