
package com.example.auth_api.dto;

import java.time.LocalDate;

public class ExpenseResponseDTO {

    private Long id;
    private Double amount;
    private String category;
    private String description;
    private LocalDate date;

    public ExpenseResponseDTO() {
    }

    public ExpenseResponseDTO(
            Long id,
            Double amount,
            String category,
            String description,
            LocalDate date
    ) {
        this.id = id;
        this.amount = amount;
        this.category = category;
        this.description = description;
        this.date = date;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }
}