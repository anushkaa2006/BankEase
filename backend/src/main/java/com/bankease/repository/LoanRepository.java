package com.bankease.repository;

import com.bankease.model.LoanApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LoanRepository extends JpaRepository<LoanApplication, Long> {
    List<LoanApplication> findByUserEmailOrderByIdDesc(String email);
}
