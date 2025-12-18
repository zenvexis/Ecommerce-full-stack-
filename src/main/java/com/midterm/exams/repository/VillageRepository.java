package com.midterm.exams.repository;

import com.midterm.exams.entity.Village;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface VillageRepository extends JpaRepository<Village, Long> {
    Optional<Village> findByCode(String code);
    Optional<Village> findByName(String name);
    boolean existsByCode(String code);
    List<Village> findByCellCode(String cellCode);
}


