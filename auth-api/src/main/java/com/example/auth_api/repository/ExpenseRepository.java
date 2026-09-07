
package com.example.auth_api.repository;

import com.example.auth_api.entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findByUserEmail(String email);

    Optional<Expense> findByIdAndUserEmail(
            Long id,
            String email
    );

    @Query("""
            SELECT COALESCE(SUM(e.amount), 0)
            FROM Expense e
            WHERE e.user.email = :email
            AND e.category = :category
            """)
    Double getTotalExpenseByCategory(
            @Param("email") String email,
            @Param("category") String category
    );

    // Monthly report ke liye
    List<Expense> findByUserEmailAndDateStartingWith(
            String email,
            String month
    );
}