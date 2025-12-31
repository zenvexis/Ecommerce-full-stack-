package com.midterm.exams.repository;

import com.midterm.exams.entity.Village;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface VillageRepository extends JpaRepository<Village, Long> {
    Optional<Village> findByCode(String code);
    Optional<Village> findByName(String name);
    boolean existsByCode(String code);
    
    @Query("SELECT v FROM Village v JOIN FETCH v.cell WHERE v.cell.code = :cellCode")
    List<Village> findByCellCode(@Param("cellCode") String cellCode);
    
    @Query("SELECT DISTINCT v FROM Village v LEFT JOIN FETCH v.cell")
    List<Village> findAllWithCell();
}


