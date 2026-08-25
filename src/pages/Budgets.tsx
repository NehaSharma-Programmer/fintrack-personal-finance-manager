
import { Plus, Wallet, TrendingUp, AlertCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import "./Budgets.css";

function Budgets() {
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

          <button className="primary-btn">
            <Plus size={18} />
            Add Budget
          </button>
        </div>

        <div className="budget-summary">
          <div className="budget-card">
            <div className="budget-icon">
              <Wallet size={21} />
            </div>
            <span>Total Budget</span>
            <strong>₹25,000</strong>
            <small>Monthly allocation</small>
          </div>

          <div className="budget-card">
            <div className="budget-icon green">
              <TrendingUp size={21} />
            </div>
            <span>Total Spent</span>
            <strong>₹15,000</strong>
            <small>60% of your budget</small>
          </div>

          <div className="budget-card">
            <div className="budget-icon orange">
              <AlertCircle size={21} />
            </div>
            <span>Remaining</span>
            <strong>₹10,000</strong>
            <small>Available this month</small>
          </div>
        </div>

        <section className="budgets-section">
          <div className="section-heading">
            <div>
              <h2>Monthly Budgets</h2>
              <p>August 2026</p>
            </div>
          </div>

          <div className="budget-list">
            <div className="budget-row">
              <div className="budget-title">
                <div className="category-dot">🍔</div>
                <div>
                  <strong>Food & Dining</strong>
                  <span>₹2,500 / ₹5,000</span>
                </div>
              </div>

              <div className="progress-wrapper">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: "50%" }} />
                </div>
                <b>50%</b>
              </div>
            </div>

            <div className="budget-row">
              <div className="budget-title">
                <div className="category-dot">🛍️</div>
                <div>
                  <strong>Shopping</strong>
                  <span>₹2,500 / ₹5,000</span>
                </div>
              </div>

              <div className="progress-wrapper">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: "50%" }} />
                </div>
                <b>50%</b>
              </div>
            </div>

            <div className="budget-row">
              <div className="budget-title">
                <div className="category-dot">🏠</div>
                <div>
                  <strong>Housing</strong>
                  <span>₹10,000 / ₹15,000</span>
                </div>
              </div>

              <div className="progress-wrapper">
                <div className="progress-bar">
                  <div className="progress-fill warning" style={{ width: "67%" }} />
                </div>
                <b>67%</b>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Budgets;