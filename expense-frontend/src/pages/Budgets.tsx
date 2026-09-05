
import { useEffect, useState } from "react";
import {
  Plus,
  Wallet,
  TrendingUp,
  AlertCircle,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "./Budgets.css";

function Budgets() {
  const [budgets, setBudgets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [form, setForm] = useState({
    category: "",
    monthlyLimit: "",
    month: "",
  });

  const [spentData, setSpentData] = useState<Record<number, number>>({});

  useEffect(() => {
    fetchBudgets();
  }, []);

  const fetchBudgets = async () => {
    try {
      setLoading(true);

      const response = await api.get("/budgets");

      setBudgets(response.data);

      const summaryResults = await Promise.all(
        response.data.map(async (budget: any) => {
          try {
            const summaryResponse = await api.get(
              `/budgets/${budget.id}/summary`
            );

            return {
              id: budget.id,
              spent: summaryResponse.data.spent || 0,
            };
          } catch (error) {
            console.error(
              `Failed to load summary for budget ${budget.id}`,
              error
            );

            return {
              id: budget.id,
              spent: 0,
            };
          }
        })
      );

      const spentMap: Record<number, number> = {};

      summaryResults.forEach((item) => {
        spentMap[item.id] = item.spent;
      });

      setSpentData(spentMap);
    } catch (error) {
      console.error("Failed to load budgets", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm({
      category: "",
      monthlyLimit: "",
      month: "",
    });

    setEditingId(null);
    setShowForm(false);
  };

  const handleAddBudget = () => {
    setEditingId(null);

    setForm({
      category: "",
      monthlyLimit: "",
      month: "",
    });

    setShowForm(true);
  };

  const handleEdit = (budget: any) => {
    setEditingId(budget.id);

    setForm({
      category: budget.category || "",
      monthlyLimit: budget.monthlyLimit?.toString() || "",
      month: budget.month || "",
    });

    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.category.trim()) {
      alert("Please enter a category.");
      return;
    }

    if (!form.monthlyLimit || Number(form.monthlyLimit) <= 0) {
      alert("Please enter a valid monthly limit.");
      return;
    }

    if (!form.month) {
      alert("Please select a month.");
      return;
    }

    try {
      const payload = {
        category: form.category.trim(),
        monthlyLimit: Number(form.monthlyLimit),
        month: form.month,
      };

      if (editingId !== null) {
        await api.put(`/budgets/${editingId}`, payload);
        alert("Budget updated successfully!");
      } else {
        await api.post("/budgets", payload);
        alert("Budget added successfully!");
      }

      resetForm();
      await fetchBudgets();
    } catch (error: any) {
      console.error("Failed to save budget", error);

      const message =
        error?.response?.data?.message ||
        error?.response?.data ||
        "Failed to save budget.";

      alert(message);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this budget?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/budgets/${id}`);

      setBudgets((previous) =>
        previous.filter((budget) => budget.id !== id)
      );

      setSpentData((previous) => {
        const updated = { ...previous };
        delete updated[id];
        return updated;
      });

      alert("Budget deleted successfully!");
    } catch (error: any) {
      console.error("Failed to delete budget", error);

      const message =
        error?.response?.data?.message ||
        error?.response?.data ||
        "Failed to delete budget.";

      alert(message);
    }
  };

  const getCategoryEmoji = (category: string) => {
    const value = category.toLowerCase();

    if (value.includes("food") || value.includes("dining")) {
      return "🍔";
    }

    if (value.includes("shopping")) {
      return "🛍️";
    }

    if (value.includes("housing") || value.includes("rent")) {
      return "🏠";
    }

    if (value.includes("transport") || value.includes("travel")) {
      return "🚗";
    }

    if (value.includes("health")) {
      return "💊";
    }

    if (value.includes("education")) {
      return "📚";
    }

    if (value.includes("entertainment")) {
      return "🎬";
    }

    if (value.includes("bill") || value.includes("utility")) {
      return "💡";
    }

    return "💰";
  };
const filteredBudgets = selectedMonth
  ? budgets.filter((budget) => budget.month === selectedMonth)
  : budgets;
  
const totalBudget = filteredBudgets.reduce(
  (total, budget) => total + Number(budget.monthlyLimit || 0),
  0
);

const totalSpent = filteredBudgets.reduce(
  (total, budget) => total + Number(spentData[budget.id] || 0),
  0
);
  const totalRemaining = totalBudget - totalSpent;

  const totalPercentage =
    totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0;

const budgetHealth =
  totalPercentage > 100
    ? {
        title: "Over Budget",
        message: "Your spending has exceeded your total budget.",
        icon: "🔴",
      }
    : totalPercentage >= 80
    ? {
        title: "Near Limit",
        message: "You are getting close to your total budget limit.",
        icon: "🟠",
      }
    : {
        title: "On Track",
        message: "Your spending is currently under control.",
        icon: "🟢",
      };

const highestBudget =
  filteredBudgets.length > 0
    ? [...filteredBudgets].sort(
        (a, b) =>
          Number(b.monthlyLimit || 0) -
          Number(a.monthlyLimit || 0)
      )[0]
    : null;

const highestSpending =
  filteredBudgets.length > 0
    ? [...filteredBudgets].sort(
        (a, b) =>
          Number(spentData[b.id] || 0) -
          Number(spentData[a.id] || 0)
      )[0]
    : null;



  return (
    <div className="app-layout">
      <Navbar />

      <main className="page-content">
        <div className="page-header">
          <div>
            <p className="eyebrow">FINANCIAL PLANNING</p>
            <h1>Budgets</h1>
            <p>Plan your spending and stay on track.</p>
          </div>

          <button className="primary-btn" onClick={handleAddBudget}>
            <Plus size={18} />
            Add Budget
          </button>
        </div>
        {/* Month Filter */}
<div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px",
  }}
>
  <label
    style={{
      fontWeight: 600,
    }}
  >
    Filter by Month:
  </label>

  <input
    type="month"
    value={selectedMonth}
    onChange={(e) => setSelectedMonth(e.target.value)}
    style={{
      padding: "10px 12px",
      border: "1px solid #ddd",
      borderRadius: "10px",
      fontSize: "14px",
    }}
  />

  {selectedMonth && (
    <button
      type="button"
      onClick={() => setSelectedMonth("")}
      style={{
        padding: "9px 14px",
        border: "1px solid #ddd",
        background: "#fff",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: 600,
      }}
    >
      Clear
    </button>
  )}
</div>

<div className="budget-summary"></div>

        <div className="budget-summary">
          <div className="budget-card">
            <div className="budget-icon">
              <Wallet size={21} />
            </div>

            <span>Total Budget</span>

            <strong>
              ₹{totalBudget.toLocaleString("en-IN")}
            </strong>

            <small>Monthly allocation</small>
          </div>

          <div className="budget-card">
            <div className="budget-icon green">
              <TrendingUp size={21} />
            </div>

            <span>Total Spent</span>

            <strong>
              ₹{totalSpent.toLocaleString("en-IN")}
            </strong>

            <small>{totalPercentage}% of your budget</small>
          </div>
       
          <div className="budget-card">
            <div className="budget-icon orange">
              <AlertCircle size={21} />
            </div>

            <span>Remaining</span>

            <strong>
              ₹{Math.max(totalRemaining, 0).toLocaleString("en-IN")}
            </strong>

            <small>Available this month</small>
          </div>
        </div>

        <div
  style={{
    marginTop: "24px",
    marginBottom: "24px",
    padding: "22px",
    borderRadius: "16px",
    background: "#fff",
    border: "1px solid #eee",
  }}
>
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "20px",
      flexWrap: "wrap",
    }}
  >
    <div>
      <span
        style={{
          fontSize: "13px",
          color: "#777",
          fontWeight: 600,
        }}
      >
        BUDGET HEALTH
      </span>

      <h2 style={{ margin: "6px 0" }}>
        {budgetHealth.icon} {budgetHealth.title}
      </h2>

      <p
        style={{
          margin: 0,
          color: "#777",
        }}
      >
        {budgetHealth.message}
      </p>
    </div>

    <div
      style={{
        minWidth: "180px",
        textAlign: "right",
      }}
    >
      <strong
        style={{
          fontSize: "28px",
        }}
      >
        {totalPercentage}%
      </strong>

      <div
        style={{
          height: "8px",
          background: "#eee",
          borderRadius: "10px",
          overflow: "hidden",
          marginTop: "8px",
        }}
      >
        <div
          style={{
            width: `${Math.min(totalPercentage, 100)}%`,
            height: "100%",
            borderRadius: "10px",
            background:
              totalPercentage > 100
                ? "#d93025"
                : totalPercentage >= 80
                ? "#d97706"
                : "#16803c",
            transition: "width 0.5s ease",
          }}
        />
      </div>
    </div>
  </div>

  <div
    style={{
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit, minmax(180px, 1fr))",
      gap: "14px",
      marginTop: "22px",
    }}
  >
    <div
      style={{
        padding: "14px",
        borderRadius: "12px",
        background: "#f8f8f8",
      }}
    >
      <small>Budget Categories</small>

      <strong
        style={{
          display: "block",
          fontSize: "20px",
          marginTop: "5px",
        }}
      >
        {filteredBudgets.length}
      </strong>
    </div>

    <div
      style={{
        padding: "14px",
        borderRadius: "12px",
        background: "#f8f8f8",
      }}
    >
      <small>Highest Budget</small>

      <strong
        style={{
          display: "block",
          fontSize: "20px",
          marginTop: "5px",
        }}
      >
        {highestBudget
          ? `₹${Number(
              highestBudget.monthlyLimit || 0
            ).toLocaleString("en-IN")}`
          : "₹0"}
      </strong>

      {highestBudget && (
        <small>{highestBudget.category}</small>
      )}
    </div>

    <div
      style={{
        padding: "14px",
        borderRadius: "12px",
        background: "#f8f8f8",
      }}
    >
      <small>Highest Spending</small>

      <strong
        style={{
          display: "block",
          fontSize: "20px",
          marginTop: "5px",
        }}
      >
        {highestSpending
          ? `₹${Number(
              spentData[highestSpending.id] || 0
            ).toLocaleString("en-IN")}`
          : "₹0"}
      </strong>

      {highestSpending && (
        <small>{highestSpending.category}</small>
      )}
    </div>
  </div>
</div>

        <section className="budgets-section">
          <div className="section-heading">
            <div>
              <h2>Monthly Budgets</h2>
              <p>
                {budgets.length > 0
                  ? budgets[0].month
                  : "Your budget plans"}
              </p>
            </div>
          </div>

          {loading ? (
            <div className="budget-list">
              <div className="budget-row">
                <div className="budget-title">
                  <div className="category-dot">⏳</div>
                  <div>
                    <strong>Loading budgets...</strong>
                    <span>Please wait</span>
                  </div>
                </div>
              </div>
            </div>
          ) : budgets.length === 0 ? (
            <div className="budget-list">
              <div className="budget-row">
                <div className="budget-title">
                  <div className="category-dot">💰</div>

                  <div>
                    <strong>No budgets yet</strong>
                    <span>
                      Click "Add Budget" to create your first budget.
                    </span>
                  </div>
                </div>

                <button
                  className="primary-btn"
                  onClick={handleAddBudget}
                >
                  <Plus size={17} />
                  Add Budget
                </button>
              </div>
            </div>
          ) : (
            <div className="budget-list">
              {budgets.map((budget) => {
                const budgetAmount = Number(
                  budget.monthlyLimit || 0
                );

                const spent = Number(spentData[budget.id] || 0);

               const rawPercentage =
  budgetAmount > 0
    ? Math.round((spent / budgetAmount) * 100)
    : 0;

const percentage = Math.min(rawPercentage, 100);


const isOverBudget = rawPercentage > 100;

const remaining = budgetAmount - spent;

                const isWarning = percentage >= 70;

                return (
                  <div className="budget-row" key={budget.id}>
                    <div className="budget-title">
                      <div className="category-dot">
                        {getCategoryEmoji(budget.category)}
                      </div>

                      <div>
                        <strong>{budget.category}</strong>

                        <span>
                          ₹{spent.toLocaleString("en-IN")} / ₹
                          {budgetAmount.toLocaleString("en-IN")}
                        </span>

                        <small>{budget.month}</small>
                        <small
  style={{
    color: isOverBudget
      ? "#d93025"
      : isWarning
      ? "#d97706"
      : "#16803c",
    fontWeight: 600,
  }}
>
  {isOverBudget
    ? `Over budget by ₹${Math.abs(remaining).toLocaleString(
        "en-IN"
      )}`
    : `₹${remaining.toLocaleString(
        "en-IN"
      )} remaining`}
</small>
                      </div>
                    </div>

                    <div className="progress-wrapper">
                      <div className="progress-bar">
                        <div
                          className={`progress-fill ${
                            isWarning ? "warning" : ""
                          }`}
                          style={{
                            width: `${percentage}%`,
                          }}
                        />
                      </div>

                      <b
  style={{
    color: isOverBudget
      ? "#d93025"
      : isWarning
      ? "#d97706"
      : "inherit",
  }}
>
  {rawPercentage}%
</b>

                      <div
                        style={{
                          display: "flex",
                          gap: "8px",
                          marginLeft: "14px",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => handleEdit(budget)}
                          title="Edit Budget"
                          style={{
                            border: "none",
                            background: "transparent",
                            cursor: "pointer",
                            padding: "5px",
                          }}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(budget.id)}
                          title="Delete Budget"
                          style={{
                            border: "none",
                            background: "transparent",
                            cursor: "pointer",
                            padding: "5px",
                          }}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
                {showForm && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 1000,
              padding: "20px",
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: "500px",
                background: "#fff",
                borderRadius: "18px",
                padding: "28px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "24px",
                }}
              >
                <div>
                  <h2 style={{ margin: 0 }}>
                    {editingId !== null
                      ? "Edit Budget"
                      : "Add Budget"}
                  </h2>

                  <p
                    style={{
                      margin: "6px 0 0",
                      color: "#777",
                    }}
                  >
                    Set your monthly spending limit.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  style={{
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    padding: "5px",
                  }}
                  title="Close"
                >
                  <X size={22} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "18px" }}>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: 600,
                    }}
                  >
                    Category
                  </label>

                  <input
                    type="text"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    placeholder="e.g. Food & Dining"
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      padding: "12px 14px",
                      border: "1px solid #ddd",
                      borderRadius: "10px",
                      fontSize: "15px",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "18px" }}>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: 600,
                    }}
                  >
                    Monthly Limit
                  </label>

                  <input
                    type="number"
                    name="monthlyLimit"
                    value={form.monthlyLimit}
                    onChange={handleChange}
                    placeholder="e.g. 5000"
                    min="1"
                    step="1"
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      padding: "12px 14px",
                      border: "1px solid #ddd",
                      borderRadius: "10px",
                      fontSize: "15px",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "24px" }}>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: 600,
                    }}
                  >
                    Month
                  </label>

                  <input
                    type="month"
                    name="month"
                    value={form.month}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      boxSizing: "border-box",
                      padding: "12px 14px",
                      border: "1px solid #ddd",
                      borderRadius: "10px",
                      fontSize: "15px",
                    }}
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                    justifyContent: "flex-end",
                  }}
                >
                  <button
                    type="button"
                    onClick={resetForm}
                    style={{
                      padding: "11px 18px",
                      border: "1px solid #ddd",
                      background: "#fff",
                      borderRadius: "10px",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="primary-btn"
                  >
                    {editingId !== null
                      ? "Update Budget"
                      : "Save Budget"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Budgets;