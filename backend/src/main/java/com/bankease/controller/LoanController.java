package com.bankease.controller;

import com.bankease.dto.LoanRequest;
import com.bankease.dto.LoanResponse;
import com.bankease.service.LoanService;
import jakarta.validation.Valid;
import java.security.Principal;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/loans")
public class LoanController {

    private final LoanService loanService;

    public LoanController(LoanService loanService) {
        this.loanService = loanService;
    }

    @GetMapping
    public List<LoanResponse> list(Principal user) {
        return loanService.list(user.getName());
    }

    @PostMapping
    public LoanResponse apply(Principal user, @Valid @RequestBody LoanRequest request) {
        return loanService.apply(user.getName(), request);
    }
}
