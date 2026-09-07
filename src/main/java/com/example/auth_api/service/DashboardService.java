package com.example.auth_api.service;

import com.example.auth_api.dto.DashboardResponseDTO;
import com.example.auth_api.entity.Budget;
import com.example.auth_api.entity.Expense;
import com.example.auth_api.repository.BudgetRepository;
import com.example.auth_api.repository.ExpenseRepository;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class DashboardService {

    private final BudgetRepository budgetRepository;
    private final ExpenseRepository expenseRepository;

    public DashboardService(
            BudgetRepository budgetRepository,
            ExpenseRepository expenseRepository
    ) {
        this.budgetRepository = budgetRepository;
        this.expenseRepository = expenseRepository;
    }

    public DashboardResponseDTO getDashboard(String email) {

        List<Budget> budgets = budgetRepository.findByUserEmail(email);
        List<Expense> expenses = expenseRepository.findByUserEmail(email);

        double totalBudget = budgets.stream()
                .mapToDouble(Budget::getMonthlyLimit)
                .sum();

        double totalSpent = expenses.stream()
                .mapToDouble(Expense::getAmount)
                .sum();

        double totalRemaining = totalBudget - totalSpent;

        Map<String, Double> categorySpending = new LinkedHashMap<>();

        for (Expense expense : expenses) {

            String category = expense.getCategory() != null ? expense.getCategory().toString() : "OTHER";

            categorySpending.merge(
                    category,
                    expense.getAmount(),
                    Double::sum
            );
        }

        return new DashboardResponseDTO(
                totalBudget,
                totalSpent,
                totalRemaining,
                budgets.size(),
                expenses.size(),
                categorySpending
        );
    }
}
