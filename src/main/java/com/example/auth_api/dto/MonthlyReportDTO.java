package com.example.auth_api.dto;

import java.util.Map;

public class MonthlyReportDTO {

    private String month;
    private double totalBudget;
    private double totalSpent;
    private double remaining;
    private Map<String, Double> categorySpending;

    public MonthlyReportDTO() {
    }

    public MonthlyReportDTO(
            String month,
            double totalBudget,
            double totalSpent,
            double remaining,
            Map<String, Double> categorySpending
    ) {
        this.month = month;
        this.totalBudget = totalBudget;
        this.totalSpent = totalSpent;
        this.remaining = remaining;
        this.categorySpending = categorySpending;
    }

    public String getMonth() {
        return month;
    }

    public void setMonth(String month) {
        this.month = month;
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

    public double getRemaining() {
        return remaining;
    }

    public void setRemaining(double remaining) {
        this.remaining = remaining;
    }

    public Map<String, Double> getCategorySpending() {
        return categorySpending;
    }

    public void setCategorySpending(Map<String, Double> categorySpending) {
        this.categorySpending = categorySpending;
    }
}
