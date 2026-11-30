package com.bankease.controller;

import com.bankease.dto.DashboardResponse;
import com.bankease.dto.TransactionResponse;
import com.bankease.dto.TransferReceipt;
import com.bankease.dto.TransferRequest;
import com.bankease.service.AccountService;
import jakarta.validation.Valid;
import java.security.Principal;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class AccountController {

    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @GetMapping("/dashboard")
    public DashboardResponse dashboard(Principal user) {
        return accountService.dashboard(user.getName());
    }

    @GetMapping("/transactions")
    public List<TransactionResponse> transactions(Principal user) {
        return accountService.history(user.getName());
    }

    @PostMapping("/transfers")
    public TransferReceipt transfer(Principal user, @Valid @RequestBody TransferRequest request) {
        return accountService.transfer(user.getName(), request);
    }
}
