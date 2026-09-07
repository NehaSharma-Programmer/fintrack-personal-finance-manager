package com.example.auth_api.dto;

import java.util.Map;

public class DashboardResponseDTO {

    private double totalBudget;
    private double totalSpent;
    private double totalRemaining;
    private long totalBudgets;
    private long totalExpenses;
    private Map<String, Double> categorySpending;

    public DashboardResponseDTO() {
    }

    public DashboardResponseDTO(
            double totalBudget,
            double totalSpent,
            double totalRemaining,
            long totalBudgets,
            long totalExpenses,
            Map<String, Double> categorySpending
    ) {
        this.totalBudget = totalBudget;
        this.totalSpent = totalSpent;
        this.totalRemaining = totalRemaining;
        this.totalBudgets = totalBudgets;
        this.totalExpenses = totalExpenses;
        this.categorySpending = categorySpending;
    }

    public double getTotalBudget() {
        return totalBudget;
    }

    public void setTotalBudget(double totalBudget) {
        this.totalBudget = totalBudget;
    }

    public double getTotalSpent() {
        return totalSpent;
    }

    public void setTotalSpent(double totalSpent) {
        this.totalSpent = totalSpent;
    }

    public double getTotalRemaining() {
        return totalRemaining;
    }

    public void setTotalRemaining(double totalRemaining) {
        this.totalRemaining = totalRemaining;
    }

    public long getTotalBudgets() {
        return totalBudgets;
    }

    public void setTotalBudgets(long totalBudgets) {
        this.totalBudgets = totalBudgets;
    }

    public long getTotalExpenses() {
        return totalExpenses;
    }

    public void setTotalExpenses(long totalExpenses) {
        this.totalExpenses = totalExpenses;
    }

    public Map<String, Double> getCategorySpending() {
        return categorySpending;
    }

    public void setCategorySpending(Map<String, Double> categorySpending) {
        this.categorySpending = categorySpending;
    }
}
