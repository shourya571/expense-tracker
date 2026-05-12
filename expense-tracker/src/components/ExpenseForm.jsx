function ExpenseForm({
  title,
  setTitle,
  amount,
  setAmount,
  category,
  setCategory,
  handleAddExpense,
}) {

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">

      <h2 className="text-2xl font-semibold mb-4">
        Add Expense
      </h2>

      <form onSubmit={handleAddExpense} className="space-y-4">

        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Utilities">Utilities</option>
        </select>

        <button
          className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg transition"
        >
          Add Expense
        </button>

      </form>

    </div>
  );
}

export default ExpenseForm;