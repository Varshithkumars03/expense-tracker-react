import { useState, useEffect } from "react";
import "./App.css";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";

Chart.register(ArcElement, Tooltip, Legend);

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = () => {
    if (!title || !amount) return;
    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
      category,
    };
    setExpenses([newExpense, ...expenses]);
    setTitle("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const total = expenses.reduce((acc, e) => acc + e.amount, 0);

  // Chart logic
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  const chartData = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        data: Object.values(categoryTotals),
        backgroundColor: [
          "#FF6B6B", // red
          "#4ECDC4", // teal
          "#45B7D1", // blue
          "#FFA36C", // orange
          "#9D65C9", // purple
          "#2ecc71", // green
        ],
        borderWidth: 2,
        hoverOffset: 12,
      },
    ],
  };
  

  return (
    <div className={darkMode ? "container dark" : "container"}>
      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <h1>Expense Tracker 💰</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Expense Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Utilities</option>
          <option>Other</option>
        </select>

        <button onClick={addExpense}>Add</button>
      </div>

      <h2>Total Spent: ₹{total}</h2>

      {/* Chart */}
      {expenses.length > 0 && (
        <div className="chart-box">
          <Pie data={chartData} />
        </div>
      )}

      <div className="expense-grid">
        {expenses.map((exp) => (
          <div className="expense-card" key={exp.id}>
            <h3>{exp.title}</h3>
            <p>₹{exp.amount}</p>
            <span>{exp.category}</span>
            <button onClick={() => deleteExpense(exp.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
