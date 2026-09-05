
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import api from "../services/api";
import "./Transactions.css";

interface Transaction {
  id: number;
  amount: number;
  type: "INCOME" | "EXPENSE";
  category: string;
  description: string;
  transactionDate: string;
}

function Transactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    amount: "",
    type: "EXPENSE",
    category: "",
    description: "",
    transactionDate: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await api.get("/transactions");
      setTransactions(response.data);
    } catch (error) {
      console.error("Failed to load transactions", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteTransaction = async (id: number) => {
    if (!window.confirm("Delete this transaction?")) return;

    try {
      await api.delete(`/transactions/${id}`);
      setTransactions((prev) =>
        prev.filter((transaction) => transaction.id !== id)
      );
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  const resetForm = () => {
    setForm({
      amount: "",
      type: "EXPENSE",
      category: "",
      description: "",
      transactionDate: "",
    });

    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingId(transaction.id);

    setForm({
      amount: String(transaction.amount),
      type: transaction.type,
      category: transaction.category,
      description: transaction.description || "",
      transactionDate: transaction.transactionDate,
    });

    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const transactionData = {
      amount: Number(form.amount),
      type: form.type,
      category: form.category,
      description: form.description,
      transactionDate: form.transactionDate,
    };

    try {
      if (editingId !== null) {
        const response = await api.put(
          `/transactions/${editingId}`,
          transactionData
        );

        setTransactions((prev) =>
          prev.map((transaction) =>
            transaction.id === editingId ? response.data : transaction
          )
        );
      } else {
        const response = await api.post(
          "/transactions",
          transactionData
        );

        setTransactions((prev) => [response.data, ...prev]);
      }

      resetForm();
    } catch (error) {
      console.error("Transaction save failed", error);
    }
  };

  const filteredTransactions = transactions.filter((transaction) =>
    `${transaction.category} ${transaction.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="transactions-page">

      {showForm && (
        <div className="transaction-form">
          <h2>
            {editingId !== null
              ? "Edit Transaction"
              : "Add Transaction"}
          </h2>

          <form onSubmit={handleSubmit}>
            <input
              type="number"
              name="amount"
              placeholder="Amount"
              value={form.amount}
              onChange={handleChange}
              required
            />

            <select
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              <option value="EXPENSE">Expense</option>
              <option value="INCOME">Income</option>
            </select>

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={form.category}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
            />

            <input
              type="date"
              name="transactionDate"
              value={form.transactionDate}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {editingId !== null
                ? "Update Transaction"
                : "Add Transaction"}
            </button>

            <button
              type="button"
              onClick={resetForm}
            >
              Cancel
            </button>
          </form>
        </div>
      )}


      <div className="transactions-header">
        <div>
          <h1>Transactions</h1>
          <p>Manage and track all your financial activity.</p>
        </div>

        <button
          className="add-transaction-btn"
          onClick={() => {
            setEditingId(null);
            setForm({
              amount: "",
              type: "EXPENSE",
              category: "",
              description: "",
              transactionDate: "",
            });
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Add Transaction
        </button>
      </div>

      <div className="transactions-card">

        <div className="transaction-toolbar">

          <div className="search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select>
            <option>All Transactions</option>
            <option>Income</option>
            <option>Expense</option>
          </select>

        </div>

        {loading ? (
          <div className="empty-state">
            Loading transactions...
          </div>
        ) : filteredTransactions.length === 0 ? (
          <div className="empty-state">
            <h3>No transactions found</h3>
            <p>Add your first transaction to get started.</p>
          </div>
        ) : (
          <div className="transaction-list">

            {filteredTransactions.map((transaction) => (

              <div
                className="transaction-row"
                key={transaction.id}
              >

                <div
                  className={`transaction-icon ${transaction.type.toLowerCase()}`}
                >
                  {transaction.type === "INCOME" ? (
                    <ArrowUpRight size={20} />
                  ) : (
                    <ArrowDownRight size={20} />
                  )}
                </div>

                <div className="transaction-info">
                  <h3>{transaction.category}</h3>

                  <p>
                    {transaction.description || "No description"}
                  </p>
                </div>

                <div className="transaction-date">
                  {transaction.transactionDate}
                </div>

                <div
                  className={`transaction-amount ${transaction.type.toLowerCase()}`}
                >
                  {transaction.type === "INCOME" ? "+" : "-"}
                  ₹{transaction.amount.toLocaleString("en-IN")}
                </div>

                <div className="transaction-actions">

                  <button
                    title="Edit"
                    onClick={() => handleEdit(transaction)}
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    title="Delete"
                    onClick={() =>
                      deleteTransaction(transaction.id)
                    }
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default Transactions;

