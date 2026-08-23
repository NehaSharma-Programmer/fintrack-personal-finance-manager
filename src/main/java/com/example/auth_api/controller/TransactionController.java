
package com.example.auth_api.controller;

import com.example.auth_api.dto.DashboardSummaryDTO;
import com.example.auth_api.dto.TransactionRequest;
import com.example.auth_api.dto.TransactionResponseDTO;
import com.example.auth_api.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    // =========================
    // DASHBOARD SUMMARY
    // =========================
    @GetMapping("/summary")
    public DashboardSummaryDTO getDashboardSummary(
            Authentication authentication
    ) {

        String email = authentication.getName();

        return transactionService.getDashboardSummary(email);
    }

    // =========================
    // CREATE
    // =========================
    @PostMapping
    public TransactionResponseDTO createTransaction(
            @Valid @RequestBody TransactionRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return transactionService.createTransaction(
                request,
                email
        );
    }

    // =========================
    // READ
    // =========================
    @GetMapping
    public List<TransactionResponseDTO> getMyTransactions(
            Authentication authentication
    ) {

        String email = authentication.getName();

        return transactionService.getMyTransactions(email);
    }

    // =========================
    // UPDATE
    // =========================
    @PutMapping("/{id}")
    public TransactionResponseDTO updateTransaction(
            @PathVariable Long id,
            @Valid @RequestBody TransactionRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return transactionService.updateTransaction(
                id,
                request,
                email
        );
    }

    // =========================
    // DELETE
    // =========================
    @DeleteMapping("/{id}")
    public String deleteTransaction(
            @PathVariable Long id,
            Authentication authentication
    ) {

        String email = authentication.getName();

        transactionService.deleteTransaction(
                id,
                email
        );

        return "Transaction deleted successfully";
    }
}