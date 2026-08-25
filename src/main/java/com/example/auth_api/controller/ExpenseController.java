
package com.example.auth_api.controller;

import com.example.auth_api.dto.ExpenseRequest;
import com.example.auth_api.dto.ExpenseResponseDTO;
import com.example.auth_api.service.ExpenseService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    private final ExpenseService expenseService;

    public ExpenseController(ExpenseService expenseService) {
        this.expenseService = expenseService;
    }

    // CREATE EXPENSE
    @PostMapping
    public ResponseEntity<ExpenseResponseDTO> createExpense(
            @Valid @RequestBody ExpenseRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                expenseService.createExpense(request, email)
        );
    }

    // GET ALL MY EXPENSES
    @GetMapping
    public ResponseEntity<List<ExpenseResponseDTO>> getMyExpenses(
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                expenseService.getMyExpenses(email)
        );
    }

    // GET EXPENSE BY ID
    @GetMapping("/{id}")
    public ResponseEntity<ExpenseResponseDTO> getExpenseById(
            @PathVariable Long id,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                expenseService.getExpenseById(id, email)
        );
    }

    // UPDATE EXPENSE
    @PutMapping("/{id}")
    public ResponseEntity<ExpenseResponseDTO> updateExpense(
            @PathVariable Long id,
            @Valid @RequestBody ExpenseRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                expenseService.updateExpense(id, request, email)
        );
    }

    // DELETE EXPENSE
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteExpense(
            @PathVariable Long id,
            Authentication authentication
    ) {

        String email = authentication.getName();

        expenseService.deleteExpense(id, email);

        return ResponseEntity.ok("Expense deleted successfully");
    }
}