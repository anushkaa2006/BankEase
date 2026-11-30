package com.bankease.dto;

import com.bankease.model.LoanApplication;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public record LoanResponse(String loanType, BigDecimal amount, Integer tenureMonths, String status,
                           LocalDateTime createdAt) {

    public static LoanResponse from(LoanApplication l) {
        return new LoanResponse(l.getLoanType(), l.getAmount(), l.getTenureMonths(), l.getStatus(),
                l.getCreatedAt());
    }
}
