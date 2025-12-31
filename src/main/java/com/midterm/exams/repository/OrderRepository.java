package com.midterm.exams.repository;

import com.midterm.exams.entity.Order;
import com.midterm.exams.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    Optional<Order> findByOrderNumber(String orderNumber);
    boolean existsByOrderNumber(String orderNumber);
    
    List<Order> findByUser(User user);
    List<Order> findByUserId(Long userId);
    List<Order> findByStatus(Order.OrderStatus status);
    
    List<Order> findAllByOrderByCreatedAtDesc();
    
    Page<Order> findByUser(User user, Pageable pageable);
    Page<Order> findByStatus(Order.OrderStatus status, Pageable pageable);
    
    // Search by order number
    List<Order> findByOrderNumberContainingIgnoreCase(String orderNumber);
}


