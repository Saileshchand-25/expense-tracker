const { useState, useEffect } = React;

function ExpenseTracker() {
    const [transactions, setTransactions] = useState([]);
    const [text, setText] = useState('');
    const [amount, setAmount] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const stored = localStorage.getItem('expenseTrackerData');
        if (stored) {
            setTransactions(JSON.parse(stored));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('expenseTrackerData', JSON.stringify(transactions));
    }, [transactions]);

    const balance = transactions.reduce((total, item) => total + item.amount, 0);

    const expense = Math.abs(
        transactions
            .filter(item => item.amount < 0)
            .reduce((total, item) => total + item.amount, 0)
    );

    const income = transactions
        .filter(item => item.amount > 0)
        .reduce((total, item) => total + item.amount, 0);

    const addTransaction = () => {
        if (!text.trim() || !amount || isNaN(amount)) {
            alert('Please enter valid description and amount');
            return;
        }

        const newTransaction = {
            id: Date.now(),
            text: text,
            amount: parseFloat(amount)
        };

        setTransactions([newTransaction, ...transactions]);
        setText('');
        setAmount('');
    };

    const removeTransaction = (id) => {
        setTransactions(transactions.filter(t => t.id !== id));
    };

    const filteredTransactions = transactions.filter(t =>
        t.text.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="app">
            <div className="header">
                <h2>Balance ₹{balance.toFixed(0)}</h2>
                <button className="add-btn" onClick={addTransaction}>ADD</button>
            </div>

            <div className="cards">
                <div className="card">
                    <div className="card-label">Expense</div>
                    <div className="card-amount expense">₹{expense.toFixed(0)}</div>
                </div>
                <div className="card">
                    <div className="card-label">Budget</div>
                    <div className="card-amount income">₹{income.toFixed(0)}</div>
                </div>
            </div>

            <div className="add-form">
                <input
                    type="text"
                    className="form-input"
                    placeholder="Enter description..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <input
                    type="number"
                    className="form-input"
                    placeholder="Enter amount (- for expense, + for income)..."
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    step="0.01"
                />
            </div>

            <div className="transactions-section">
                <h3>Transactions</h3>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search here"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <div className="transactions-list">
                    {filteredTransactions.length === 0 ? (
                        <p className="no-transactions">No transactions yet</p>
                    ) : (
                        filteredTransactions.map(transaction => (
                            <div
                                key={transaction.id}
                                className={`transaction-item ${transaction.amount < 0 ? 'expense-item' : 'income-item'}`}
                            >
                                <div className="transaction-text">{transaction.text}</div>
                                <div className="transaction-right">
                                    <span className="transaction-amount">
                                        ₹{Math.abs(transaction.amount).toFixed(0)}
                                    </span>
                                    <button
                                        className="remove-btn"
                                        onClick={() => removeTransaction(transaction.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ExpenseTracker />);
