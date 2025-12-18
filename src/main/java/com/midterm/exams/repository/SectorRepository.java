package com.midterm.exams.repository;

import com.midterm.exams.entity.Sector;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SectorRepository extends JpaRepository<Sector, Long> {
    Optional<Sector> findByCode(String code);
    Optional<Sector> findByName(String name);
    boolean existsByCode(String code);
    List<Sector> findByDistrictCode(String districtCode);
    List<Sector> findByDistrictName(String districtName);
}


