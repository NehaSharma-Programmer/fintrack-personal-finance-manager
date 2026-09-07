

package com.example.auth_api.dto;

public class BudgetSummaryDTO {

    private String category;
    private Double budget;
    private Double spent;
    private Double remaining;

    public BudgetSummaryDTO() {
    }

    public BudgetSummaryDTO(
            String category,
            Double budget,
            Double spent,
            Double remaining
    ) {
        this.category = category;
        this.budget = budget;
        this.spent = spent;
        this.remaining = remaining;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Double getBudget() {
        return budget;
    }

    public void setBudget(Double budget) {
        this.budget = budget;
    }

    public Double getSpent() {
        return spent;
    }

    public void setSpent(Double spent) {
        this.spent = spent;
    }

    public Double getRemaining() {
        return remaining;
    }

    public void setRemaining(Double remaining) {
        this.remaining = remaining;
    }
}