import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenses, setExpenses] = useState(() => {

  const savedExpenses = localStorage.getItem("expenses");

  return savedExpenses ? JSON.parse(savedExpenses) : [];

});

  const handleAddExpense = (e) => {
    e.preventDefault();
if (!title || !amount || !category) {
  alert("Please fill all fields");
  return;
}
    const newExpense = {
      title,
      amount,
      category,
    };

    setExpenses([...expenses, newExpense]);

    setTitle("");
    setAmount("");
    setCategory("");
  };

  const handleDeleteExpense = (indexToDelete) => {

    const updatedExpenses = expenses.filter(
      (_, index) => index !== indexToDelete
    );

    setExpenses(updatedExpenses);
  };
  
useEffect(() => {

  localStorage.setItem(
    "expenses",
    JSON.stringify(expenses)
  );

}, [expenses]);
  const totalAmount = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-100 to-fuchisa-200 p-6">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-extrabold text-center mb-10 text-purple-900">
   Expense Tracker
</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <ExpenseForm
            title={title}
            setTitle={setTitle}
            amount={amount}
            setAmount={setAmount}
            category={category}
            setCategory={setCategory}
            handleAddExpense={handleAddExpense}
          />

          <ExpenseList
            expenses={expenses}
            totalAmount={totalAmount}
            handleDeleteExpense={handleDeleteExpense}
          />

        </div>

      </div>

    </div>
  );
}

export default App;