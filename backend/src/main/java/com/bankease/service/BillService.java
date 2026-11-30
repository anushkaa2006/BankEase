package com.bankease.service;

import com.bankease.dto.BillRequest;
import com.bankease.dto.BillResponse;
import com.bankease.model.Account;
import com.bankease.model.BillPayment;
import com.bankease.repository.BillPaymentRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BillService {

    private final BillPaymentRepository bills;
    private final AccountService accountService;

    public BillService(BillPaymentRepository bills, AccountService accountService) {
        this.bills = bills;
        this.accountService = accountService;
    }

    @Transactional
    public BillResponse pay(String email, BillRequest request) {
        Account account = accountService.withdraw(email, request.amount(),
                "Bill payment: " + request.biller());
        BillPayment bill = new BillPayment(account.getUser(), request.biller(),
                request.consumerReference().trim(), request.amount());
        return BillResponse.from(bills.save(bill));
    }

    public List<BillResponse> list(String email) {
        return bills.findByUserEmailOrderByIdDesc(email).stream().map(BillResponse::from).toList();
    }
}
