package com.bankease.service;

import com.bankease.dto.AuthResponse;
import com.bankease.dto.LoginRequest;
import com.bankease.dto.RegisterRequest;
import com.bankease.exception.BankException;
import com.bankease.model.Account;
import com.bankease.model.Transaction;
import com.bankease.model.TransactionType;
import com.bankease.model.User;
import com.bankease.repository.AccountRepository;
import com.bankease.repository.TransactionRepository;
import com.bankease.repository.UserRepository;
import com.bankease.security.JwtService;
import java.math.BigDecimal;
import java.util.concurrent.ThreadLocalRandom;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final BigDecimal openingDeposit;
    private final UserRepository users;
    private final AccountRepository accounts;
    private final TransactionRepository transactions;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository users, AccountRepository accounts, TransactionRepository transactions,
                       PasswordEncoder passwordEncoder, JwtService jwtService,
                       @Value("${app.account.opening-deposit:25000.00}") BigDecimal openingDeposit) {
        this.users = users;
        this.accounts = accounts;
        this.transactions = transactions;
        this.openingDeposit = openingDeposit;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional // the user and the account are saved together, or not at all
    public AuthResponse register(RegisterRequest request) {
        String email = request.email().toLowerCase();
        if (users.existsByEmail(email)) {
            throw new BankException("An account with this email already exists.");
        }

        String hash = passwordEncoder.encode(request.password());
        User user = users.save(new User(request.fullName().trim(), email, hash));
        Account account = accounts.save(new Account(user, newAccountNumber(), openingDeposit));
        // The first line of the statement, so the balance always adds up from day one.
        transactions.save(new Transaction(account, TransactionType.DEPOSIT, openingDeposit,
                "Account opening deposit"));

        return new AuthResponse(jwtService.createToken(email));
    }

    public AuthResponse login(LoginRequest request) {
        User user = users.findByEmail(request.email().toLowerCase())
                .filter(u -> passwordEncoder.matches(request.password(), u.getPasswordHash()))
                .orElseThrow(() -> new BankException("Invalid email or password."));

        return new AuthResponse(jwtService.createToken(user.getEmail()));
    }

    private String newAccountNumber() {
        String number;
        do {
            number = "BE" + ThreadLocalRandom.current().nextLong(1_000_000_000L, 10_000_000_000L);
        } while (accounts.existsByAccountNumber(number));
        return number;
    }
}
