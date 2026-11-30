package com.bankease.controller;

import com.bankease.dto.Product;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/investments")
public class InvestmentController {

    private static final List<Product> PRODUCTS = List.of(
            new Product("Fixed Deposit", "Deposits", "6.50% p.a.", "Low", "\u20b95,000", "7 days to 10 years",
                    "Lock in a guaranteed rate. Senior citizens earn an extra 0.50% p.a."),
            new Product("Recurring Deposit", "Deposits", "6.00% p.a.", "Low", "\u20b9500 per month", "6 to 120 months",
                    "Build a savings habit with a fixed monthly instalment and a fixed return."),
            new Product("Tax Saver Deposit", "Deposits", "6.70% p.a.", "Low", "\u20b910,000", "5 years",
                    "Five-year deposit that qualifies for a deduction under Section 80C."),
            new Product("Balanced Advantage Fund", "Mutual funds", "Market-linked", "Moderate", "\u20b9500 via SIP", "3+ years suggested",
                    "Shifts between equity and debt as markets move, aiming for steadier growth."),
            new Product("Index Fund", "Mutual funds", "Market-linked", "High", "\u20b9500 via SIP", "5+ years suggested",
                    "Tracks a broad market index at a low cost. Best for long-term goals."));

    @GetMapping("/products")
    public List<Product> products() {
        return PRODUCTS;
    }
}
