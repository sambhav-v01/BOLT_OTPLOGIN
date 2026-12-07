package com.example.otplogin.repository;

import com.example.otplogin.entity.CheckoutOrder;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CheckoutRepository extends JpaRepository<CheckoutOrder, Long> {
}
