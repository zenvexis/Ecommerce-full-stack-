package com.midterm.exams.repository;

import com.midterm.exams.entity.District;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DistrictRepository extends JpaRepository<District, Long> {
    Optional<District> findByCode(String code);
    Optional<District> findByName(String name);
    boolean existsByCode(String code);
    List<District> findByProvinceCode(String provinceCode);
    List<District> findByProvinceName(String provinceName);
    Page<District> findAll(Pageable pageable);
}


