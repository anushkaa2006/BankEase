package com.bankease.dto;

import com.bankease.model.BillPayment;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/** Sent to the browser instead of the entity, so user details never leak. */
public record BillResponse(String biller, String consumerReference, BigDecimal amount,
                           String status, LocalDateTime createdAt) {

    public static BillResponse from(BillPayment b) {
        return new BillResponse(b.getBiller(), b.getConsumerReference(), b.getAmount(),
                b.getStatus(), b.getCreatedAt());
    }
}
