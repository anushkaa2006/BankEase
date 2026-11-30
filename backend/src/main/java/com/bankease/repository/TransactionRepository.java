package com.bankease.repository;

import com.bankease.model.Transaction;
import com.bankease.model.TransactionType;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    List<Transaction> findTop50ByAccountUserEmailOrderByIdDesc(String email);

    @Query("""
            select sum(t.amount) from Transaction t
            where t.account.user.email = :email and t.type in :types and t.createdAt >= :since
            """)
    BigDecimal totalSince(@Param("email") String email,
                          @Param("types") Collection<TransactionType> types,
                          @Param("since") LocalDateTime since);
}
