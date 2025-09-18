// src/BudgetTracker.tsx
import { useState } from "react";
import BudgetItems from "./BudgetItems";
import type { BudgetItem } from "./types";

function BudgetTracker() {
  const [item, setItem] = useState<BudgetItem>({
    description: "",
    amount: 0,
    type: "Income",
    date: "",
  });

  const [items, setItems] = useState<BudgetItem[]>([]);

  const handleAdd = () => {
    // Validación
    if (
      !item.description ||
      !item.date ||
      isNaN(item.amount) ||
      item.amount <= 0
    ) {
      alert("Please fill in all fields correctly!");
      return;
    }

    // Si es Expense, convertir el amount en negativo
    const newItem = {
      ...item,
      amount: item.type === "Expense" ? -Math.abs(item.amount) : Math.abs(item.amount),
    };

    setItems([...items, newItem]);

    // Resetear formulario
    setItem({
      description: "",
      amount: 0,
      type: "Income",
      date: "",
    });
  };

  const handleDelete = (row: number) => {
    setItems(items.filter((_, index) => index !== row));
  };

  // Calcular saldo total
  const totalBalance = items.reduce((sum, curr) => sum + curr.amount, 0);

  return (
    <>
      <h2>Budget Tracker</h2>
      <div>
        <input
          placeholder="Description"
          value={item.description}
          onChange={(e) => setItem({ ...item, description: e.target.value })}
        />
        <input
          type="number"
          placeholder="Amount"
          value={item.amount === 0 ? "" : item.amount}
          onChange={(e) => setItem({ ...item, amount: Number(e.target.value) })}
        />
        <select
          value={item.type}
          onChange={(e) =>
            setItem({ ...item, type: e.target.value as "Income" | "Expense" })
          }
        >
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>
        <input
          type="date"
          value={item.date}
          onChange={(e) => setItem({ ...item, date: e.target.value })}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <h3>Current Balance: {totalBalance}</h3>

      <BudgetItems items={items} handleDelete={handleDelete} />
    </>
  );
}

export default BudgetTracker;
