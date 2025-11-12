import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses, deleteExpense }) {
  const totalAmount = expenses.reduce(
    (sum, exp) => sum + parseFloat(exp.amount),
    0
  );

  return (
    <>
      <h2>Total Spent: ₹{totalAmount}</h2>

      <div className="expense-grid">
        {expenses.map((item) => (
          <ExpenseItem key={item.id} item={item} deleteExpense={deleteExpense} />
        ))}
      </div>
    </>
  );
}

export default ExpenseList;
