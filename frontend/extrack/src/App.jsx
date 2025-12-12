import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";


function App() {
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState("Today");
  const [amount, setAmount] = useState("");

  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);
  const [balance, setBalance] = useState(0);


  useEffect(() => {
  loadData();
}, []);

const loadData = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/transactions");
    const data = res.data;

    let incomeTotal = 0;
    let expenseTotal = 0;

    data.forEach(item => {
      if (item.amount > 0) {
        incomeTotal += item.amount;
      } else {
        expenseTotal += Math.abs(item.amount);
      }
    });

    setIncome(incomeTotal);
    setExpense(expenseTotal);
    setBalance(incomeTotal - expenseTotal);

  } catch (error) {
    console.log(error);
  }
};


  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!description || !amount) {
    alert("Please fill all fields");
    return;
  }

  try {
    const response = await axios.post("http://localhost:5000/api/transactions", {
      description,
      amount: Number(amount),
      filter
    });

    console.log("Saved:", response.data);

    alert("Transaction added!");

    // Reset input fields
    setDescription("");
    setFilter("Today");
    setAmount("");

    loadData();

  } catch (error) {
    console.error(error);
    alert("Error saving transaction");
  }
};


  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <div className="summary">
        <div className="box">
          <h3>Total Income</h3>
          <p className="green">₹{income}</p>
        </div>
        <div className="box">
          <h3>Total Expense</h3>
          <p className="red">₹{expense}</p>
        </div>
        <div className="box">
          <h3>Balance</h3>
          <p className="blue">₹{balance}</p>
        </div>
      </div>

      <div className="form-box">
        <h2>Add Transaction</h2>

        <form onSubmit={handleSubmit}>
          <label>Description</label>
          <input
            type="text"
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <label>Filter</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>Today</option>
            <option>Last Week</option>
            <option>15 Days</option>
            <option>Last Month</option>
          </select>

          <label>Amount</label>
          <input
            type="number"
            placeholder="Enter amount (positive = income, negative = expense)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default App;

