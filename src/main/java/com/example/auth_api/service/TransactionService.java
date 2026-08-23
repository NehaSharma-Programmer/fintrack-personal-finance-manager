
package com.example.auth_api.service;

import com.example.auth_api.dto.DashboardSummaryDTO;
import com.example.auth_api.dto.TransactionRequest;
import com.example.auth_api.dto.TransactionResponseDTO;
import com.example.auth_api.entity.Transaction;
import com.example.auth_api.entity.User;
import com.example.auth_api.repository.TransactionRepository;
import com.example.auth_api.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;

    public TransactionService(
            TransactionRepository transactionRepository,
            UserRepository userRepository
    ) {
        this.transactionRepository = transactionRepository;
        this.userRepository = userRepository;
    }

    // CREATE
    public TransactionResponseDTO createTransaction(
            TransactionRequest request,
            String email
    ) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Transaction transaction = new Transaction();

        transaction.setAmount(request.getAmount());
        transaction.setType(request.getType());
        transaction.setCategory(request.getCategory());
        transaction.setDescription(request.getDescription());
        transaction.setTransactionDate(request.getTransactionDate());
        transaction.setUser(user);

        Transaction savedTransaction =
                transactionRepository.save(transaction);

        return convertToResponse(savedTransaction);
    }

    // READ
    public List<TransactionResponseDTO> getMyTransactions(
            String email
    ) {

        List<Transaction> transactions =
                transactionRepository.findByUserEmail(email);

        return transactions.stream()
                .map(this::convertToResponse)
                .toList();
    }

    // UPDATE
    public TransactionResponseDTO updateTransaction(
            Long id,
            TransactionRequest request,
            String email
    ) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Transaction transaction =
                transactionRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Transaction not found")
                        );

        if (!transaction.getUser().getId().equals(user.getId())) {
            throw new RuntimeException(
                    "You are not allowed to update this transaction"
            );
        }

        transaction.setAmount(request.getAmount());
        transaction.setType(request.getType());
        transaction.setCategory(request.getCategory());
        transaction.setDescription(request.getDescription());
        transaction.setTransactionDate(request.getTransactionDate());

        Transaction updatedTransaction =
                transactionRepository.save(transaction);

        return convertToResponse(updatedTransaction);
    }

    // DELETE
    public void deleteTransaction(
            Long id,
            String email
    ) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Transaction transaction =
                transactionRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Transaction not found")
                        );

        if (!transaction.getUser().getId().equals(user.getId())) {
            throw new RuntimeException(
                    "You are not allowed to delete this transaction"
            );
        }

        transactionRepository.delete(transaction);
    }

    // DASHBOARD SUMMARY
    public DashboardSummaryDTO getDashboardSummary(
            String email
    ) {

        List<Transaction> transactions =
                transactionRepository.findByUserEmail(email);

        double totalIncome = 0;
        double totalExpense = 0;

        for (Transaction transaction : transactions) {

            if (transaction.getType().name().equals("INCOME")) {
                totalIncome += transaction.getAmount();
            }

            if (transaction.getType().name().equals("EXPENSE")) {
                totalExpense += transaction.getAmount();
            }
        }

        double balance = totalIncome - totalExpense;

        return new DashboardSummaryDTO(
                totalIncome,
                totalExpense,
                balance
        );
    }

    // ENTITY → DTO
    private TransactionResponseDTO convertToResponse(
            Transaction transaction
    ) {

        return new TransactionResponseDTO(
                transaction.getId(),
                transaction.getAmount(),
                transaction.getType(),
                transaction.getCategory(),
                transaction.getDescription(),
                transaction.getTransactionDate()
        );
    }
}