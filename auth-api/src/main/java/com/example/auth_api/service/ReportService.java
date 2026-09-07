
package com.example.auth_api.service;

import com.example.auth_api.dto.MonthlyReportDTO;
import com.example.auth_api.entity.Budget;
import com.example.auth_api.entity.Expense;
import com.example.auth_api.repository.BudgetRepository;
import com.example.auth_api.repository.ExpenseRepository;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class ReportService {

    private final BudgetRepository budgetRepository;
    private final ExpenseRepository expenseRepository;

    public ReportService(
            BudgetRepository budgetRepository,
            ExpenseRepository expenseRepository
    ) {
        this.budgetRepository = budgetRepository;
        this.expenseRepository = expenseRepository;
    }

    // =========================
    // MONTHLY REPORT
    // =========================
    public MonthlyReportDTO getMonthlyReport(String month, String email) {

        List<Budget> budgets =
                budgetRepository.findByUserEmailAndMonth(email, month);

        List<Expense> expenses =
                expenseRepository.findByUserEmailAndDateStartingWith(email, month);

        double totalBudget = budgets.stream()
                .mapToDouble(Budget::getMonthlyLimit)
                .sum();

        double totalSpent = expenses.stream()
                .mapToDouble(Expense::getAmount)
                .sum();

        double remaining = totalBudget - totalSpent;

        Map<String, Double> categorySpending =
                new LinkedHashMap<>();

        for (Expense expense : expenses) {

            String category = expense.getCategory().toString();

            categorySpending.put(
                    category,
                    categorySpending.getOrDefault(category, 0.0)
                            + expense.getAmount()
            );
        }

        return new MonthlyReportDTO(
                month,
                totalBudget,
                totalSpent,
                remaining,
                categorySpending
        );
    }

    // =========================
    // CATEGORY-WISE REPORT
    // =========================
    public Map<String, Double> getCategoryReport(
            String month,
            String email
    ) {

        List<Expense> expenses =
                expenseRepository.findByUserEmailAndDateStartingWith(
                        email,
                        month
                );

        Map<String, Double> categorySpending =
                new LinkedHashMap<>();

        for (Expense expense : expenses) {

            String category =
                    expense.getCategory().toString();

            categorySpending.put(
                    category,
                    categorySpending.getOrDefault(category, 0.0)
                            + expense.getAmount()
            );
        }

        return categorySpending;
    }
}