
package com.example.auth_api.dto;

import com.example.auth_api.entity.TransactionType;

import java.time.LocalDate;

public class TransactionResponseDTO {

    private Long id;
    private Double amount;
    private TransactionType type;
    private String category;
    private String description;
    private LocalDate transactionDate;

    public TransactionResponseDTO() {
    }

    public TransactionResponseDTO(
            Long id,
            Double amount,
            TransactionType type,
            String category,
            String description,
            LocalDate transactionDate
    ) {
        this.id = id;
        this.amount = amount;
        this.type = type;
        this.category = category;
        this.description = description;
        this.transactionDate = transactionDate;
    }

    public Long getId() {
        return id;
    }

    public Double getAmount() {
        return amount;
    }

    public TransactionType getType() {
        return type;
    }

    public String getCategory() {
        return category;
    }

    public String getDescription() {
        return description;
    }

    public LocalDate getTransactionDate() {
        return transactionDate;
    }
}