package com.bankease.dto;

import com.bankease.model.Transaction;
import com.bankease.model.TransactionType;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record TransactionResponse(String reference, TransactionType type, BigDecimal amount,
                                  BigDecimal balanceAfter, String description, LocalDateTime createdAt) {

    public static TransactionResponse from(Transaction t) {
        return new TransactionResponse(t.getReference(), t.getType(), t.getAmount(),
                t.getBalanceAfter(), t.getDescription(), t.getCreatedAt());
    }
}
