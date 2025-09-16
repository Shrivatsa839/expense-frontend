import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState([]);

  useEffect(() => {
    fetchExpenses();
    fetchSummary();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/expenses");
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchSummary = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/expenses/summary");
      setSummary(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addExpense = async (e) => {
    e.preventDefault();
    if (!title || !amount || !category) return alert("Fill all fields");

    try {
      await axios.post("http://localhost:5000/api/expenses", {
        title,
        amount: Number(amount),
        category,
        date: date || new Date()
      });

      setTitle("");
      setAmount("");
      setCategory("");
      setDate("");
      fetchExpenses();
      fetchSummary();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteExpense = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/expenses/${id}`);
      fetchExpenses();
      fetchSummary();
    } catch (err) {
      console.error(err);
    }
  };

  const totalExpense = summary.reduce((acc, s) => acc + s.total, 0);

  return (
    <div className="container">
      <h1>💰 Expense Tracker</h1>

      {/* Add Expense Form */}
      <form onSubmit={addExpense}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button type="submit">➕ Add Expense</button>
      </form>

      {/* Expenses Table */}
      <h2>📋 Expenses</h2>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Amount (₹)</th>
            <th>Category</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((exp) => (
            <tr key={exp._id}>
              <td>{exp.title}</td>
              <td>₹{exp.amount}</td>
              <td>{exp.category}</td>
              <td>{new Date(exp.date).toLocaleDateString()}</td>
              <td>
                <button className="delete-btn" onClick={() => deleteExpense(exp._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Summary Section */}
      <div className="summary">
        <h2>📊 Summary</h2>
        <ul>
          {summary.length > 0 ? (
            summary.map((s) => (
              <li key={s._id}>
                {s._id}: ₹{s.total}
              </li>
            ))
          ) : (
            <p>No expenses yet</p>
          )}
        </ul>
        <p className="grand-total">Total: ₹{totalExpense}</p>
      </div>
    </div>
  );
}

export default App;
