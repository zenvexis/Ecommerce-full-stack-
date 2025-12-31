package com.midterm.exams.repository;

import com.midterm.exams.entity.District;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DistrictRepository extends JpaRepository<District, Long> {
    Optional<District> findByCode(String code);
    Optional<District> findByName(String name);
    boolean existsByCode(String code);
    
    @Query("SELECT d FROM District d JOIN FETCH d.province WHERE d.province.code = :provinceCode")
    List<District> findByProvinceCode(@Param("provinceCode") String provinceCode);
    
    @Query("SELECT d FROM District d JOIN FETCH d.province WHERE d.province.name = :provinceName")
    List<District> findByProvinceName(@Param("provinceName") String provinceName);
    
    @Query("SELECT DISTINCT d FROM District d LEFT JOIN FETCH d.province")
    List<District> findAllWithProvince();
    
    Page<District> findAll(Pageable pageable);
}


