

package com.example.auth_api.dto;

import java.util.Map;

public class MonthlyReportDTO {

    private String month;
    private double totalBudget;
    private double totalSpent;
    private double remaining;
    private Map<String, Double> categorySpending;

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

    public double getTotalBudget() {
        return totalBudget;
    }

    public double getTotalSpent() {
        return totalSpent;
    }

    public double getRemaining() {
        return remaining;
    }

    public Map<String, Double> getCategorySpending() {
        return categorySpending;
    }
}