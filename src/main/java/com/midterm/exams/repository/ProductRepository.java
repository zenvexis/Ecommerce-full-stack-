package com.midterm.exams.repository;

import com.midterm.exams.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByName(String name);
    List<Product> findByPrice(BigDecimal price);
    List<Product> findByAvailable(boolean available);
    boolean existsByName(String name);
    boolean existsByPrice(BigDecimal price);
    
    // Sorting
    List<Product> findAllByOrderByPriceAsc();
    List<Product> findAllByOrderByPriceDesc();
    List<Product> findAllByOrderByNameAsc();
    
    // Between prices
    List<Product> findByPriceBetween(BigDecimal minPrice, BigDecimal maxPrice);
    
    // Pagination
    Page<Product> findByAvailable(boolean available, Pageable pageable);
    Page<Product> findAll(Pageable pageable);
    
    // Search by name contains
    List<Product> findByNameContainingIgnoreCase(String name);

    // By category
    List<Product> findAllByCategories_Id(Long categoryId);
}


