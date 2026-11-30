package com.bankease.service;

import com.bankease.dto.DashboardResponse;
import com.bankease.dto.TransactionResponse;
import com.bankease.dto.TransferReceipt;
import com.bankease.dto.TransferRequest;
import com.bankease.exception.BankException;
import com.bankease.model.Account;
import com.bankease.model.Transaction;
import com.bankease.model.TransactionType;
import com.bankease.repository.AccountRepository;
import com.bankease.repository.TransactionRepository;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Set;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Balance, history and transfers. Every balance change goes through here. */
@Service
public class AccountService {

    private final AccountRepository accounts;
    private final TransactionRepository transactions;

    public AccountService(AccountRepository accounts, TransactionRepository transactions) {
        this.accounts = accounts;
        this.transactions = transactions;
    }

    public DashboardResponse dashboard(String email) {
        Account account = findByEmail(email);
        List<TransactionResponse> recent = history(email).stream().limit(5).toList();
        var monthStart = LocalDate.now().withDayOfMonth(1).atStartOfDay();
        BigDecimal moneyIn = orZero(transactions.totalSince(email,
                Set.of(TransactionType.DEPOSIT, TransactionType.TRANSFER_CREDIT), monthStart));
        BigDecimal moneyOut = orZero(transactions.totalSince(email,
                Set.of(TransactionType.TRANSFER_DEBIT, TransactionType.BILL_PAYMENT), monthStart));
        return new DashboardResponse(account.getUser().getFullName(), "Savings Account",
                account.getAccountNumber(), account.getBalance(), moneyIn, moneyOut, recent);
    }

    public List<TransactionResponse> history(String email) {
        return transactions.findTop50ByAccountUserEmailOrderByIdDesc(email).stream()
                .map(TransactionResponse::from)
                .toList();
    }

    @Transactional // both sides of the transfer succeed, or neither does
    public TransferReceipt transfer(String email, TransferRequest request) {
        Account from = findByEmail(email);
        Account to = accounts.findByAccountNumber(request.recipientAccount().trim().toUpperCase())
                .orElseThrow(() -> new BankException("Recipient account was not found."));
        if (from.getAccountNumber().equals(to.getAccountNumber())) {
            throw new BankException("You cannot transfer to your own account.");
        }

        BigDecimal amount = request.amount();
        from.debit(amount);
        to.credit(amount);

        String note = request.note() == null || request.note().isBlank() ? "" : " - " + request.note().trim();
        Transaction debit = record(from, TransactionType.TRANSFER_DEBIT, amount,
                "Transfer to " + to.getUser().getFullName() + note);
        record(to, TransactionType.TRANSFER_CREDIT, amount,
                "Transfer from " + from.getUser().getFullName() + note);
        return new TransferReceipt(debit.getReference(), to.getUser().getFullName(), amount);
    }

    /** Takes money out of the user's account and notes it in the history. */
    @Transactional
    public Account withdraw(String email, BigDecimal amount, String description) {
        Account account = findByEmail(email);
        account.debit(amount);
        record(account, TransactionType.BILL_PAYMENT, amount, description);
        return account;
    }

    private static BigDecimal orZero(BigDecimal value) {
        return value == null ? BigDecimal.ZERO : value;
    }

    private Account findByEmail(String email) {
        return accounts.findByUserEmail(email)
                .orElseThrow(() -> new BankException("Account not found."));
    }

    private Transaction record(Account account, TransactionType type, BigDecimal amount, String description) {
        accounts.save(account);
        return transactions.save(new Transaction(account, type, amount, description));
    }
}
