package com.bankease.dto;

import java.math.BigDecimal;

public record TransferReceipt(String reference, String recipientName, BigDecimal amount) {
}
