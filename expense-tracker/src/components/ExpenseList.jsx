function ExpenseList({
  expenses,
  totalAmount,
  handleDeleteExpense,
}) {

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">

      <h2 className="text-2xl font-semibold mb-4">
        Summary
      </h2>

      <div className="bg-purple-100 p-4 rounded-xl mb-4">
        <h3 className="text-xl font-bold text-purple-700">
          Total Expenses: ₹ {totalAmount}
        </h3>
      </div>

      <div className="space-y-3">

        {expenses.map((expense, index) => (
          <div
            key={index}
            className="bg-gray-50 border border-gray-200 p-4 rounded-2xl hover:shadow-md hover:-translate-y-1 transition duration-300"
          >

            <h3 className="font-semibold">
              {expense.title}
            </h3>

            <p className="text-gray-600">
              ₹ {expense.amount}
            </p>

            <p className="text-sm text-purple-500">
              {expense.category}
            </p>

            <button
              onClick={() => handleDeleteExpense(index)}
              className="mt-3 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ExpenseList;