package com.bankease.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "loan_applications")
public class LoanApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private User user;

    @Column(nullable = false, length = 40)
    private String loanType;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal amount;

    private Integer tenureMonths; // nullable so older rows keep working

    @Column(nullable = false, length = 20)
    private String status;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    protected LoanApplication() { }

    public LoanApplication(User user, String loanType, BigDecimal amount, Integer tenureMonths) {
        this.user = user;
        this.loanType = loanType;
        this.amount = amount;
        this.tenureMonths = tenureMonths;
        this.status = "SUBMITTED";
        this.createdAt = LocalDateTime.now();
    }

    public String getLoanType() { return loanType; }
    public BigDecimal getAmount() { return amount; }
    public Integer getTenureMonths() { return tenureMonths; }
    public String getStatus() { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
