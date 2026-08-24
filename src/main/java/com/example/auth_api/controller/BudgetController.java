

package com.example.auth_api.controller;

import com.example.auth_api.dto.BudgetRequest;
import com.example.auth_api.dto.BudgetResponseDTO;
import com.example.auth_api.dto.BudgetSummaryDTO;
import com.example.auth_api.service.BudgetService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/budgets")
public class BudgetController {

    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService) {
        this.budgetService = budgetService;
    }

    // =========================
    // CREATE BUDGET
    // =========================
    @PostMapping
    public ResponseEntity<BudgetResponseDTO> createBudget(
            @Valid @RequestBody BudgetRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                budgetService.createBudget(request, email)
        );
    }

    // =========================
    // GET ALL MY BUDGETS
    // =========================
    @GetMapping
    public ResponseEntity<List<BudgetResponseDTO>> getMyBudgets(
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                budgetService.getMyBudgets(email)
        );
    }

    // =========================
    // GET BUDGET BY ID
    // =========================
    @GetMapping("/{id}")
    public ResponseEntity<BudgetResponseDTO> getBudgetById(
            @PathVariable Long id,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                budgetService.getBudgetById(id, email)
        );
    }

    // =========================
    // GET BUDGET SUMMARY
    // =========================
    @GetMapping("/{id}/summary")
    public ResponseEntity<BudgetSummaryDTO> getBudgetSummary(
            @PathVariable Long id,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                budgetService.getBudgetSummary(id, email)
        );
    }

    // =========================
    // UPDATE BUDGET
    // =========================
    @PutMapping("/{id}")
    public ResponseEntity<BudgetResponseDTO> updateBudget(
            @PathVariable Long id,
            @Valid @RequestBody BudgetRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                budgetService.updateBudget(id, request, email)
        );
    }

    // =========================
    // DELETE BUDGET
    // =========================
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteBudget(
            @PathVariable Long id,
            Authentication authentication
    ) {

        String email = authentication.getName();

        budgetService.deleteBudget(id, email);

        return ResponseEntity.ok("Budget deleted successfully");
    }
}