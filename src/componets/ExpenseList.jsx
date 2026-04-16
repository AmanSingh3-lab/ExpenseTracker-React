
export default function ExpenseList({ expenses, deleteExpense, startEdit }) {
  if (expenses.length === 0) {
    return <p className="text-center text-gray-500">No expenses</p>;
  }

  return (
    <ul>
      {expenses.map(e => (
        <li key={e.id} className="border-b p-2 flex justify-between">
          <div>
            <p>{e.title} - ₹{e.amount}</p>
            <p className="text-xs text-gray-500">
              {e.category} | {e.date}
            </p>
          </div>

          <div className="flex gap-2">
            <button onClick={() => startEdit(e)} className="bg-yellow-400 px-2 rounded">Edit</button>
            <button onClick={() => deleteExpense(e.id)} className="bg-red-500 text-white px-2 rounded">Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}