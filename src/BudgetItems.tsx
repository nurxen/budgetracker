// src/BudgetItems.tsx
import type { BudgetItem } from "./types";

type BudgetItemsProps = {
  items: BudgetItem[];
  handleDelete: (row: number) => void;
};

function BudgetItems({ items, handleDelete }: BudgetItemsProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>Description</th>
          <th>Amount</th>
          <th>Type</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, index) => (
          <tr key={index}>
            <td>{item.description}</td>
            <td>{item.amount}</td>
            <td>{item.type}</td>
            <td>{item.date}</td>
            <td>
              <button onClick={() => handleDelete(index)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BudgetItems;
