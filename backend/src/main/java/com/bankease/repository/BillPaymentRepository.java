package com.bankease.repository;

import com.bankease.model.BillPayment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BillPaymentRepository extends JpaRepository<BillPayment, Long> {
    List<BillPayment> findByUserEmailOrderByIdDesc(String email);
}
