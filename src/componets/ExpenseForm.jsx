import { useState, useEffect } from "react";

export default function ExpenseForm({ addExpense, editExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("food");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (editExpense) {
      setTitle(editExpense.title);
      setAmount(editExpense.amount);
      setCategory(editExpense.category);
      setDate(editExpense.date);
    }
  }, [editExpense]);

  const handleSubmit = (e) => {
    e.preventDefault();
    addExpense(title, amount, category, date);
    setTitle("");
    setAmount("");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 mb-3">
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" className="w-full p-2 border rounded" />
      <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount" className="w-full p-2 border rounded" />

      <select value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2 border rounded">
        <option value="food">Food</option>
        <option value="travel">Travel</option>
        <option value="shopping">Shopping</option>
      </select>

      <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full p-2 border rounded" />

      <button className="w-full bg-blue-500 text-white p-2 rounded">
        {editExpense ? "Update" : "Add"}
      </button>
    </form>
  );
}