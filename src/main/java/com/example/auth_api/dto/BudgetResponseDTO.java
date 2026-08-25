
package com.example.auth_api.dto;

public class BudgetResponseDTO {

    private Long id;
    private String category;
    private Double monthlyLimit;
    private String month;

    public BudgetResponseDTO() {
    }

    public BudgetResponseDTO(
            Long id,
            String category,
            Double monthlyLimit,
            String month
    ) {
        this.id = id;
        this.category = category;
        this.monthlyLimit = monthlyLimit;
        this.month = month;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Double getMonthlyLimit() {
        return monthlyLimit;
    }

    public void setMonthlyLimit(Double monthlyLimit) {
        this.monthlyLimit = monthlyLimit;
    }

    public String getMonth() {
        return month;
    }

    public void setMonth(String month) {
        this.month = month;
    }
}