
package com.example.auth_api.dto;

public class DashboardSummaryDTO {

    private double totalIncome;
    private double totalExpense;
    private double balance;

    public DashboardSummaryDTO(
            double totalIncome,
            double totalExpense,
            double balance
    ) {
        this.totalIncome = totalIncome;
        this.totalExpense = totalExpense;
        this.balance = balance;
    }

    public double getTotalIncome() {
        return totalIncome;
    }

    public double getTotalExpense() {
        return totalExpense;
    }

    public double getBalance() {
        return balance;
    }
}