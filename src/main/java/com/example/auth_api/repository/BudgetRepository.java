

package com.example.auth_api.repository;

import com.example.auth_api.entity.Budget;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BudgetRepository extends JpaRepository<Budget, Long> {

    List<Budget> findByUserEmail(String email);

    Optional<Budget> findByIdAndUserEmail(Long id, String email);

    List<Budget> findByUserEmailAndMonth(String email, String month);

    boolean existsByUserEmailAndCategoryAndMonth(
            String email,
            String category,
            String month
    );
}