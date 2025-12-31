package com.midterm.exams.repository;

import com.midterm.exams.entity.Cell;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CellRepository extends JpaRepository<Cell, Long> {
    Optional<Cell> findByCode(String code);
    Optional<Cell> findByName(String name);
    boolean existsByCode(String code);
    
    @Query("SELECT c FROM Cell c JOIN FETCH c.sector WHERE c.sector.code = :sectorCode")
    List<Cell> findBySectorCode(@Param("sectorCode") String sectorCode);
    
    @Query("SELECT DISTINCT c FROM Cell c LEFT JOIN FETCH c.sector")
    List<Cell> findAllWithSector();
}


