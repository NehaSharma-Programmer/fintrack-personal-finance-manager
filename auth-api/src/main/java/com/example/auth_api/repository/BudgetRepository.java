
package com.example.auth_api.repository;

import com.example.auth_api.entity.Budget;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BudgetRepository extends JpaRepository<Budget, Long> {

    // Get all budgets of a user
    List<Budget> findByUserEmail(String email);

    // Get a particular budget of a user
    Optional<Budget> findByIdAndUserEmail(Long id, String email);

    // Get budgets for a particular month
    List<Budget> findByUserEmailAndMonth(
            String email,
            String month
    );

    // Check whether budget already exists
    boolean existsByUserEmailAndCategoryAndMonth(
            String email,
            String category,
            String month
    );
}