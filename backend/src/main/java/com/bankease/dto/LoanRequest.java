package com.bankease.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public record LoanRequest(
        @NotBlank @Size(max = 40) String loanType,
        @NotNull @DecimalMin("1000") @DecimalMax("5000000") @Digits(integer = 7, fraction = 2) BigDecimal amount,
        @NotNull @Min(6) @Max(360) Integer tenureMonths) {
}
