

package com.example.auth_api.service;

import com.example.auth_api.dto.ExpenseRequest;
import com.example.auth_api.dto.ExpenseResponseDTO;
import com.example.auth_api.entity.Expense;
import com.example.auth_api.entity.User;
import com.example.auth_api.repository.ExpenseRepository;
import com.example.auth_api.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;

    public ExpenseService(
            ExpenseRepository expenseRepository,
            UserRepository userRepository
    ) {
        this.expenseRepository = expenseRepository;
        this.userRepository = userRepository;
    }

    // =========================
    // CREATE EXPENSE
    // =========================
    public ExpenseResponseDTO createExpense(
            ExpenseRequest request,
            String email
    ) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Expense expense = new Expense();

        expense.setAmount(request.getAmount());
        expense.setCategory(request.getCategory());
        expense.setDescription(request.getDescription());
        expense.setDate(request.getDate());
        expense.setUser(user);

        Expense savedExpense = expenseRepository.save(expense);

        return convertToDTO(savedExpense);
    }

    // =========================
    // GET MY EXPENSES
    // =========================
    public List<ExpenseResponseDTO> getMyExpenses(String email) {

        return expenseRepository.findByUserEmail(email)
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    // =========================
    // GET EXPENSE BY ID
    // =========================
    public ExpenseResponseDTO getExpenseById(
            Long id,
            String email
    ) {

        Expense expense = expenseRepository
                .findByIdAndUserEmail(id, email)
                .orElseThrow(() ->
                        new RuntimeException("Expense not found")
                );

        return convertToDTO(expense);
    }

    // =========================
    // UPDATE EXPENSE
    // =========================
    public ExpenseResponseDTO updateExpense(
            Long id,
            ExpenseRequest request,
            String email
    ) {

        Expense expense = expenseRepository
                .findByIdAndUserEmail(id, email)
                .orElseThrow(() ->
                        new RuntimeException("Expense not found")
                );

        expense.setAmount(request.getAmount());
        expense.setCategory(request.getCategory());
        expense.setDescription(request.getDescription());
        expense.setDate(request.getDate());

        Expense updatedExpense = expenseRepository.save(expense);

        return convertToDTO(updatedExpense);
    }

    // =========================
    // DELETE EXPENSE
    // =========================
    public void deleteExpense(
            Long id,
            String email
    ) {

        Expense expense = expenseRepository
                .findByIdAndUserEmail(id, email)
                .orElseThrow(() ->
                        new RuntimeException("Expense not found")
                );

        expenseRepository.delete(expense);
    }

    // =========================
    // ENTITY → DTO
    // =========================
    private ExpenseResponseDTO convertToDTO(Expense expense) {

        return new ExpenseResponseDTO(
                expense.getId(),
                expense.getAmount(),
                expense.getCategory(),
                expense.getDescription(),
                expense.getDate()
        );
    }
}
