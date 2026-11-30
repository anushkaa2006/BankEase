package com.bankease.dto;

import java.math.BigDecimal;
import java.util.List;

public record DashboardResponse(String fullName, String accountType, String accountNumber, BigDecimal balance,
                                BigDecimal moneyInThisMonth, BigDecimal moneyOutThisMonth,
                                List<TransactionResponse> recentTransactions) {
}
