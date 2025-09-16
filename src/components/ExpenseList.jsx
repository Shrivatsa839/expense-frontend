// src/components/ExpenseList.jsx
export default function ExpenseList({ expenses, onDelete }) {
  return (
    <div>
      <h2>Expenses</h2>
      {expenses.length === 0 ? (
        <p>No expenses added yet.</p>
      ) : (
        <ul>
          {expenses.map((exp) => (
            <li key={exp._id}>
              {exp.title} - ₹{exp.amount} ({exp.category}) on {exp.date}
              <button onClick={() => onDelete(exp._id)}>❌</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
