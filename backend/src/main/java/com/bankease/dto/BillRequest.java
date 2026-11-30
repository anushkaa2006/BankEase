package com.bankease.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public record BillRequest(
        @NotBlank @Size(max = 40) String biller,
        @NotBlank @Size(max = 80) String consumerReference,
        @NotNull @DecimalMin("0.01") @DecimalMax("1000000") @Digits(integer = 7, fraction = 2) BigDecimal amount) {
}
