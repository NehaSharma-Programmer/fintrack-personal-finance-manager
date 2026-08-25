
import { useEffect, useMemo, useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import api from "../services/api";

import {
  LayoutDashboard,
  Receipt,
  Wallet,
  BarChart3,
  Settings,
  LogOut,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  PiggyBank,
  TrendingUp,
  Menu,
  X,
  Utensils,
  ShoppingBag,
  Home,
  MoreHorizontal,
  CalendarDays,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import "./Dashboard.css";

interface DashboardData {
  totalBudget: number;
  totalSpent: number;
  totalRemaining: number;
  totalBudgets: number;
  totalExpenses: number;
  categorySpending: Record<string, number>;
}

interface Transaction {
  id: number;
  amount: number;
  type: "INCOME" | "EXPENSE";
  category: string;
  description: string;
  transactionDate: string;
}

function Dashboard() {
  const navigate = useNavigate();

  const [data, setData] = useState<DashboardData | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [activePage, setActivePage] = useState("Dashboard");

  useEffect(() => {
    fetchDashboard();
    fetchTransactions();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get("/dashboard");
      setData(response.data);
    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTransactions = async () => {
    try {
      const response = await api.get("/transactions");
      setTransactions(response.data);
    } catch (error) {
      console.error("Transactions error:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const formatMoney = (amount: number) => {
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  const totalIncome = useMemo(() => {
    return transactions
      .filter((t) => t.type === "INCOME")
      .reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  const totalExpenses = useMemo(() => {
    return transactions
      .filter((t) => t.type === "EXPENSE")
      .reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  const balance = totalIncome - totalExpenses;

  const savingsPercentage =
    totalIncome > 0
      ? Math.max(0, Math.round((balance / totalIncome) * 100))
      : 0;

  const budgetUsed =
    data && data.totalBudget > 0
      ? Math.min(
          100,
          Math.round((data.totalSpent / data.totalBudget) * 100)
        )
      : 0;

  const chartData = [
    { month: "Jan", income: 32000, expense: 18000 },
    { month: "Feb", income: 36000, expense: 22000 },
    { month: "Mar", income: 34000, expense: 19000 },
    { month: "Apr", income: 39000, expense: 25000 },
    { month: "May", income: 42000, expense: 21000 },
    { month: "Jun", income: 38000, expense: 24000 },
    { month: "Jul", income: 45000, expense: 28000 },
    {
      month: "Aug",
      income: totalIncome || 40000,
      expense: totalExpenses || 15000,
    },
  ];

  const getCategoryIcon = (category: string) => {
    const value = category.toLowerCase();

    if (value.includes("food")) return <Utensils size={18} />;
    if (value.includes("shop")) return <ShoppingBag size={18} />;
    if (value.includes("rent") || value.includes("housing"))
      return <Home size={18} />;

    return <MoreHorizontal size={18} />;
  };

  const menuItems = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={19} />,
      path: "/dashboard",
    },
    {
      name: "Transactions",
      icon: <Receipt size={19} />,
      path: "/transactions",
    },
    {
      name: "Budgets",
      icon: <Wallet size={19} />,
      path: "/budgets",
    },
    {
      name: "Analytics",
      icon: <BarChart3 size={19} />,
      path: "/reports",
    },
    {
      name: "Settings",
      icon: <Settings size={19} />,
      path: "/settings",
    },
  ];

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your finances...</p>
      </div>
    );
  }

  return (
    <div className="fintrack-layout">

      {/* ================= SIDEBAR ================= */}

      <aside className={`fintrack-sidebar ${mobileMenu ? "open" : ""}`}>

        <div className="brand">
          <div className="brand-logo">F</div>

          <div>
            <h2>FinTrack</h2>
            <span>Personal Finance</span>
          </div>

          <button
            className="mobile-close"
            onClick={() => setMobileMenu(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="nav-section">
          <p className="nav-title">MENU</p>

          <nav>
            {menuItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => {
                  setActivePage(item.name);
                  setMobileMenu(false);
                }}
                className={({ isActive }) =>
                  `nav-item ${
                    isActive || activePage === item.name ? "active" : ""
                  }`
                }
              >
                {item.icon}
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar-bottom">

          <div className="upgrade-card">
            <div className="upgrade-icon">
              <PiggyBank size={20} />
            </div>

            <div>
              <strong>Smart Finance</strong>
              <p>Take control of your money.</p>
            </div>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            <LogOut size={19} />
            <span>Logout</span>
          </button>

        </div>
      </aside>

      {/* ================= MAIN ================= */}

      <main className="fintrack-main">

        {/* TOP BAR */}

        <header className="topbar">

          <button
            className="mobile-menu"
            onClick={() => setMobileMenu(true)}
          >
            <Menu size={23} />
          </button>

          <div className="page-heading">
            <p>Overview</p>
            <h1>Dashboard</h1>
          </div>

          <div className="topbar-actions">

            <button
              className="add-transaction"
              onClick={() => navigate("/transactions")}
            >
              <Plus size={18} />
              Add Transaction
            </button>

            <div className="profile">
              <div className="profile-avatar">N</div>

              <div className="profile-info">
                <strong>My Account</strong>
                <span>Personal</span>
              </div>
            </div>

          </div>

        </header>

        {/* ================= CONTENT ================= */}

        <section className="dashboard-content">

          {/* GREETING */}

          <div className="welcome-section">

            <div>
              <p className="welcome-small">Good to see you 👋</p>

              <h2>
                Welcome back!
              </h2>

              <p className="welcome-text">
                Here's what's happening with your money today.
              </p>
            </div>

            <div className="date-box">
              <CalendarDays size={18} />

              <span>
                {new Date().toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>

          </div>

          {/* ================= STAT CARDS ================= */}

          <div className="stats-grid">

            {/* BALANCE */}

            <div className="stat-card balance-card">

              <div className="stat-top">
                <div className="stat-icon balance-icon">
                  <Wallet size={21} />
                </div>

                <span className="stat-label">
                  This month
                </span>
              </div>

              <p className="stat-title">
                Total Balance
              </p>

              <h3>
                {formatMoney(balance)}
              </h3>

              <div className="stat-footer">
                <span className="positive">
                  <ArrowUpRight size={15} />
                  Available balance
                </span>
              </div>

            </div>

            {/* INCOME */}

            <div className="stat-card">

              <div className="stat-top">
                <div className="stat-icon income-icon">
                  <ArrowUpRight size={21} />
                </div>

                <span className="percentage positive">
                  +12.5%
                </span>
              </div>

              <p className="stat-title">
                Total Income
              </p>

              <h3>
                {formatMoney(totalIncome)}
              </h3>

              <div className="stat-footer">
                <span>
                  Compared to last month
                </span>
              </div>

            </div>

            {/* EXPENSE */}

            <div className="stat-card">

              <div className="stat-top">

                <div className="stat-icon expense-icon">
                  <ArrowDownRight size={21} />
                </div>

                <span className="percentage positive">
                  -4.3%
                </span>

              </div>

              <p className="stat-title">
                Total Expenses
              </p>

              <h3>
                {formatMoney(totalExpenses)}
              </h3>

              <div className="stat-footer">
                <span>
                  Compared to last month
                </span>
              </div>

            </div>

            {/* SAVINGS */}

            <div className="stat-card">

              <div className="stat-top">

                <div className="stat-icon savings-icon">
                  <TrendingUp size={21} />
                </div>

                <span className="percentage">
                  {savingsPercentage}%
                </span>

              </div>

              <p className="stat-title">
                Savings
              </p>

              <h3>
                {formatMoney(Math.max(0, balance))}
              </h3>

              <div className="stat-footer">
                <span>
                  Of your total income
                </span>
              </div>

            </div>

          </div>

          {/* ================= CHART + BUDGET ================= */}

          <div className="middle-grid">

            {/* CHART */}

            <div className="dashboard-card chart-card">

              <div className="card-header">

                <div>
                  <h3>Income vs Expenses</h3>
                  <p>Your financial activity over time</p>
                </div>

                <select defaultValue="2026">
                  <option>2026</option>
                  <option>2025</option>
                </select>

              </div>

              <div className="chart-container">

                <ResponsiveContainer width="100%" height="100%">

                  <AreaChart data={chartData}>

                    <defs>

                      <linearGradient
                        id="incomeGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#171a2b"
                          stopOpacity={0.2}
                        />

                        <stop
                          offset="100%"
                          stopColor="#171a2b"
                          stopOpacity={0}
                        />
                      </linearGradient>

                      <linearGradient
                        id="expenseGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#8b5cf6"
                          stopOpacity={0.18}
                        />

                        <stop
                          offset="100%"
                          stopColor="#8b5cf6"
                          stopOpacity={0}
                        />
                      </linearGradient>

                    </defs>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#eeeeF4"
                    />

                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9699a8", fontSize: 12 }}
                    />

                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9699a8", fontSize: 12 }}
                    />

                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #eeeef3",
                        boxShadow:
                          "0 10px 30px rgba(0,0,0,0.08)",
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="income"
                      stroke="#171a2b"
                      strokeWidth={3}
                      fill="url(#incomeGradient)"
                    />

                    <Area
                      type="monotone"
                      dataKey="expense"
                      stroke="#8b5cf6"
                      strokeWidth={3}
                      fill="url(#expenseGradient)"
                    />

                  </AreaChart>

                </ResponsiveContainer>

              </div>

              <div className="chart-legend">

                <span>
                  <i className="legend-income"></i>
                  Income
                </span>

                <span>
                  <i className="legend-expense"></i>
                  Expenses
                </span>

              </div>

            </div>

            {/* BUDGET */}

            <div className="dashboard-card budget-card">

              <div className="card-header">

                <div>
                  <h3>Monthly Budget</h3>
                  <p>
                    {new Date().toLocaleDateString("en-IN", {
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>

                <div className="budget-icon">
                  <Wallet size={20} />
                </div>

              </div>

              <div className="budget-circle">

                <div className="circle-content">
                  <strong>{budgetUsed}%</strong>
                  <span>Used</span>
                </div>

              </div>

              <div className="budget-info">

                <div>
                  <span>Spent</span>
                  <strong>
                    {formatMoney(data?.totalSpent || totalExpenses)}
                  </strong>
                </div>

                <div>
                  <span>Budget</span>
                  <strong>
                    {formatMoney(data?.totalBudget || 0)}
                  </strong>
                </div>

              </div>

              <div className="budget-progress">

                <div
                  style={{
                    width: `${budgetUsed}%`,
                  }}
                ></div>

              </div>

              <p className="remaining-text">
                <strong>
                  {formatMoney(
                    Math.max(
                      0,
                      (data?.totalBudget || 0) -
                        (data?.totalSpent || totalExpenses)
                    )
                  )}
                </strong>{" "}
                remaining this month
              </p>

              <button
                className="manage-budget"
                onClick={() => navigate("/budgets")}
              >
                Manage Budget
                <ArrowUpRight size={16} />
              </button>

            </div>

          </div>

          {/* ================= RECENT TRANSACTIONS ================= */}

          <div className="dashboard-card transactions-card">

            <div className="card-header">

              <div>
                <h3>Recent Transactions</h3>
                <p>Your latest financial activity</p>
              </div>

              <button
                className="view-all"
                onClick={() => navigate("/transactions")}
              >
                View all
                <ArrowUpRight size={16} />
              </button>

            </div>

            <div className="transactions-list">

              {transactions.length === 0 ? (

                <div className="empty-transactions">

                  <Receipt size={30} />

                  <p>No transactions yet.</p>

                  <button
                    onClick={() => navigate("/transactions")}
                  >
                    Add your first transaction
                  </button>

                </div>

              ) : (

                transactions
                  .slice(0, 5)
                  .map((transaction) => (

                    <div
                      className="transaction-row"
                      key={transaction.id}
                    >

                      <div className="transaction-left">

                        <div
                          className={`transaction-icon ${
                            transaction.type === "INCOME"
                              ? "transaction-income"
                              : "transaction-expense"
                          }`}
                        >
                          {getCategoryIcon(transaction.category)}
                        </div>

                        <div>

                          <strong>
                            {transaction.description ||
                              transaction.category}
                          </strong>

                          <span>
                            {transaction.category}
                          </span>

                        </div>

                      </div>

                      <div className="transaction-right">

                        <strong
                          className={
                            transaction.type === "INCOME"
                              ? "amount-income"
                              : "amount-expense"
                          }
                        >
                          {transaction.type === "INCOME"
                            ? "+"
                            : "-"}
                          {formatMoney(transaction.amount)}
                        </strong>

                        <span>
                          {transaction.transactionDate}
                        </span>

                      </div>

                    </div>

                  ))

              )}

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;