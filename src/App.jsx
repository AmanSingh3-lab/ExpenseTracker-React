import { useState, useEffect, useMemo } from "react";
import ExpenseList from "./componets/ExpenseList";
import ExpenseForm from "./componets/ExpenseForm";
import useLocalStorage from "./hooks/useLocalStorage";


function App() {
  const [expenses, setExpenses] = useLocalStorage("expenses", []);
  const [message, setMessage] = useState("");
  const [editExpense, setEditExpense] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // Message auto hide
  useEffect(() => {
    if (message) {
      const t = setTimeout(() => setMessage(""), 2000);
      return () => clearTimeout(t);
    }
  }, [message]);

  // Add / Edit
  const addExpense = (title, amount, category, date) => {
    if (!title || !amount){
      setMessage("please Enter valid Input")
      return;
    } 

    const duplicate = expenses.some(
      e =>
        e.title.toLowerCase() === title.toLowerCase() &&
        e.amount === amount &&
        (!editExpense || e.id !== editExpense.id)
    );

    if (duplicate) {
      setMessage("Duplicate expense ❌");
      return;
    }

    if (editExpense) {
      setExpenses(prev =>
        prev.map(e =>
          e.id === editExpense.id
            ? { ...e, title, amount, category, date }
            : e
        )
      );
      setEditExpense(null);
      setMessage("Updated ✅");
    } else {
      setExpenses(prev => [
        ...prev,
        {
          id: Date.now(),
          title,
          amount: Number(amount),
          category,
          date,
          createdAt: Date.now()
        }
      ]);
      setMessage("Added ✅");
    }
  };

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
    setMessage("Deleted ❌");
  };

  const startEdit = (exp) => setEditExpense(exp);

  // Filter + Search + Sort
  const filteredExpenses = useMemo(() => {
    return expenses
      .filter(e => (filter === "all" ? true : e.category === filter))
      .filter(e =>
        e.title.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [expenses, filter, search]);

  // Total
  const total = useMemo(() => {
    return filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  }, [filteredExpenses]);


  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-white shadow rounded">
      <h1 className="text-xl font-bold text-center mb-3">
        Expense Tracker 💰
      </h1>

      {message && (
        <div className="bg-green-200 text-center p-2 mb-3 rounded">
          {message}
        </div>
      )}

      <ExpenseForm addExpense={addExpense} editExpense={editExpense} />

      {/* Filter */}
      <div className="flex gap-2 mb-2">
        <button onClick={() => setFilter("all")} className="bg-gray-300 px-2 py-1 rounded">All</button>
        <button onClick={() => setFilter("food")} className="bg-gray-300 px-2 py-1 rounded">Food</button>
        <button onClick={() => setFilter("travel")} className="bg-gray-300 px-2 py-1 rounded">Travel</button>
        <button onClick={() => setFilter("shopping")} className="bg-gray-300 px-2 py-1 rounded">Shopping</button>
      </div>

      {/* Search */}
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 border mb-3 rounded"
      />

      {/* Total */}
      <h2 className="font-bold mb-2">Total: ₹{total}</h2>

      <ExpenseList
        expenses={filteredExpenses}
        deleteExpense={deleteExpense}
        startEdit={startEdit}
      />
    </div>
  );
}

export default App;