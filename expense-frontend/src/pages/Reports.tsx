
import {
  TrendingUp,
  TrendingDown,
  PieChart,
  BarChart3,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Pie,
  Cell,
} from "recharts";
import Navbar from "../components/Navbar";
import "./Reports.css";

const monthlyData = [
  { month: "Jan", income: 30000, expense: 18000 },
  { month: "Feb", income: 35000, expense: 22000 },
  { month: "Mar", income: 32000, expense: 19000 },
  { month: "Apr", income: 40000, expense: 24000 },
  { month: "May", income: 38000, expense: 21000 },
  { month: "Jun", income: 42000, expense: 26000 },
  { month: "Jul", income: 39000, expense: 23000 },
  { month: "Aug", income: 40000, expense: 15000 },
];

const categoryData = [
  { name: "Housing", value: 10000 },
  { name: "Food", value: 3000 },
  { name: "Shopping", value: 2500 },
  { name: "Transport", value: 1500 },
];

function Reports() {
  return (
    <div className="app-layout">
      <Navbar />

      <main className="page-content reports-page">

        <div className="page-header">
          <div>
            <h1>Analytics</h1>
            <p>Understand where your money is going.</p>
          </div>
        </div>

        <div className="analytics-cards">

          <div className="analytics-card">
            <div className="analytics-icon income">
              <TrendingUp size={21} />
            </div>
            <span>Total Income</span>
            <h2>₹40,000</h2>
            <small>+12.5% this month</small>
          </div>

          <div className="analytics-card">
            <div className="analytics-icon expense">
              <TrendingDown size={21} />
            </div>
            <span>Total Expenses</span>
            <h2>₹15,000</h2>
            <small>-4.3% this month</small>
          </div>

          <div className="analytics-card">
            <div className="analytics-icon saving">
              <PieChart size={21} />
            </div>
            <span>Savings Rate</span>
            <h2>62.5%</h2>
            <small>Great financial health</small>
          </div>

        </div>

        <div className="charts-grid">

          <div className="chart-card large-chart">

            <div className="chart-heading">
              <div>
                <h2>Income vs Expenses</h2>
                <p>Financial activity over the last 8 months</p>
              </div>

              <BarChart3 size={21} />
            </div>

            <ResponsiveContainer width="100%" height={330}>
              <AreaChart data={monthlyData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip
                  formatter={(value) =>
                    `₹${Number(value).toLocaleString("en-IN")}`
                  }
                />

                <Area
                  type="monotone"
                  dataKey="income"
                  stroke="#171a2b"
                  fill="#171a2b"
                  fillOpacity={0.08}
                />

                <Area
                  type="monotone"
                  dataKey="expense"
                  stroke="#8b5cf6"
                  fill="#8b5cf6"
                  fillOpacity={0.06}
                />

              </AreaChart>
            </ResponsiveContainer>

          </div>

          <div className="chart-card">

            <div className="chart-heading">
              <div>
                <h2>Spending by Category</h2>
                <p>This month's breakdown</p>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={260}>
              <PieChart>

                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                >
                  {categoryData.map((_, index) => (
                    <Cell
                      key={index}
                      fill={
                        [
                          "#171a2b",
                          "#6366f1",
                          "#8b5cf6",
                          "#a5b4fc",
                        ][index]
                      }
                    />
                  ))}
                </Pie>

                <Tooltip />

              </PieChart>
            </ResponsiveContainer>

            <div className="category-list">
              {categoryData.map((item) => (
                <div key={item.name}>
                  <span>{item.name}</span>
                  <strong>
                    ₹{item.value.toLocaleString("en-IN")}
                  </strong>
                </div>
              ))}
            </div>

          </div>

        </div>

      </main>
    </div>
  );
}

export default Reports;