package com.bankease.service;

import com.bankease.dto.LoanRequest;
import com.bankease.dto.LoanResponse;
import com.bankease.exception.BankException;
import com.bankease.model.LoanApplication;
import com.bankease.model.User;
import com.bankease.repository.LoanRepository;
import com.bankease.repository.UserRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class LoanService {

    private final LoanRepository loans;
    private final UserRepository users;

    public LoanService(LoanRepository loans, UserRepository users) {
        this.loans = loans;
        this.users = users;
    }

    public LoanResponse apply(String email, LoanRequest request) {
        User user = users.findByEmail(email)
                .orElseThrow(() -> new BankException("User not found."));
        LoanApplication loan = new LoanApplication(user, request.loanType(), request.amount(), request.tenureMonths());
        return LoanResponse.from(loans.save(loan));
    }

    public List<LoanResponse> list(String email) {
        return loans.findByUserEmailOrderByIdDesc(email).stream().map(LoanResponse::from).toList();
    }
}
