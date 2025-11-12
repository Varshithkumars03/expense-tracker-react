function ExpenseItem({ item, deleteExpense }) {
    return (
      <div className="expense-card">
        <h3>{item.title}</h3>
        <p>₹{item.amount}</p>
        <span>{item.category}</span>
  
        <button onClick={() => deleteExpense(item.id)}>Delete</button>
      </div>
    );
  }
  
  export default ExpenseItem;
  