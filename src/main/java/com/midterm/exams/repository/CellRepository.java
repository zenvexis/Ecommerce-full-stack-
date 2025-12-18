package com.midterm.exams.repository;

import com.midterm.exams.entity.Cell;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CellRepository extends JpaRepository<Cell, Long> {
    Optional<Cell> findByCode(String code);
    Optional<Cell> findByName(String name);
    boolean existsByCode(String code);
    List<Cell> findBySectorCode(String sectorCode);
}


