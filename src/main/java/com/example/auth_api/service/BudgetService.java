
package com.example.auth_api.service;

import com.example.auth_api.dto.BudgetRequest;
import com.example.auth_api.dto.BudgetResponseDTO;
import com.example.auth_api.dto.BudgetSummaryDTO;
import com.example.auth_api.entity.Budget;
import com.example.auth_api.entity.User;
import com.example.auth_api.repository.BudgetRepository;
import com.example.auth_api.repository.ExpenseRepository;
import com.example.auth_api.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BudgetService {

    private final BudgetRepository budgetRepository;
    private final UserRepository userRepository;
    private final ExpenseRepository expenseRepository;

    public BudgetService(
            BudgetRepository budgetRepository,
            UserRepository userRepository,
            ExpenseRepository expenseRepository
    ) {
        this.budgetRepository = budgetRepository;
        this.userRepository = userRepository;
        this.expenseRepository = expenseRepository;
    }

    // =========================
    // CREATE BUDGET
    // =========================
    public BudgetResponseDTO createBudget(
            BudgetRequest request,
            String email
    ) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        boolean alreadyExists =
                budgetRepository.existsByUserEmailAndCategoryAndMonth(
                        email,
                        request.getCategory(),
                        request.getMonth()
                );

        if (alreadyExists) {
            throw new RuntimeException(
                    "Budget already exists for this category and month"
            );
        }

        Budget budget = new Budget();

        budget.setCategory(request.getCategory());
        budget.setMonthlyLimit(request.getMonthlyLimit());
        budget.setMonth(request.getMonth());
        budget.setUser(user);

        Budget savedBudget = budgetRepository.save(budget);

        return convertToDTO(savedBudget);
    }

    // =========================
    // GET MY BUDGETS
    // =========================
    public List<BudgetResponseDTO> getMyBudgets(String email) {

        return budgetRepository.findByUserEmail(email)
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    // =========================
    // GET BUDGET BY ID
    // =========================
    public BudgetResponseDTO getBudgetById(
            Long id,
            String email
    ) {

        Budget budget = budgetRepository
                .findByIdAndUserEmail(id, email)
                .orElseThrow(() ->
                        new RuntimeException("Budget not found")
                );

        return convertToDTO(budget);
    }

    // =========================
    // UPDATE BUDGET
    // =========================
    public BudgetResponseDTO updateBudget(
            Long id,
            BudgetRequest request,
            String email
    ) {

        Budget budget = budgetRepository
                .findByIdAndUserEmail(id, email)
                .orElseThrow(() ->
                        new RuntimeException("Budget not found")
                );

        budget.setCategory(request.getCategory());
        budget.setMonthlyLimit(request.getMonthlyLimit());
        budget.setMonth(request.getMonth());

        Budget updatedBudget = budgetRepository.save(budget);

        return convertToDTO(updatedBudget);
    }

    // =========================
    // DELETE BUDGET
    // =========================
    public void deleteBudget(
            Long id,
            String email
    ) {

        Budget budget = budgetRepository
                .findByIdAndUserEmail(id, email)
                .orElseThrow(() ->
                        new RuntimeException("Budget not found")
                );

        budgetRepository.delete(budget);
    }

    // =========================
    // BUDGET SUMMARY
    // =========================
    public BudgetSummaryDTO getBudgetSummary(
            Long budgetId,
            String email
    ) {

        Budget budget = budgetRepository
                .findByIdAndUserEmail(budgetId, email)
                .orElseThrow(() ->
                        new RuntimeException("Budget not found")
                );

        Double spent = expenseRepository.getTotalExpenseByCategory(
                email,
                budget.getCategory()
        );

        Double remaining = budget.getMonthlyLimit() - spent;

        return new BudgetSummaryDTO(
                budget.getCategory(),
                budget.getMonthlyLimit(),
                spent,
                remaining
        );
    }

    // =========================
    // ENTITY → DTO
    // =========================
    private BudgetResponseDTO convertToDTO(Budget budget) {

        return new BudgetResponseDTO(
                budget.getId(),
                budget.getCategory(),
                budget.getMonthlyLimit(),
                budget.getMonth()
        );
    }
}