package com.bankease.controller;

import com.bankease.dto.BillRequest;
import com.bankease.dto.BillResponse;
import com.bankease.service.BillService;
import jakarta.validation.Valid;
import java.security.Principal;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bills")
public class BillController {

    private final BillService billService;

    public BillController(BillService billService) {
        this.billService = billService;
    }

    @GetMapping
    public List<BillResponse> list(Principal user) {
        return billService.list(user.getName());
    }

    @PostMapping("/pay")
    public BillResponse pay(Principal user, @Valid @RequestBody BillRequest request) {
        return billService.pay(user.getName(), request);
    }
}
