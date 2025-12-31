package com.midterm.exams.repository;

import com.midterm.exams.entity.Sector;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SectorRepository extends JpaRepository<Sector, Long> {
    Optional<Sector> findByCode(String code);
    Optional<Sector> findByName(String name);
    boolean existsByCode(String code);
    
    @Query("SELECT s FROM Sector s JOIN FETCH s.district WHERE s.district.code = :districtCode")
    List<Sector> findByDistrictCode(@Param("districtCode") String districtCode);
    
    @Query("SELECT s FROM Sector s JOIN FETCH s.district WHERE s.district.name = :districtName")
    List<Sector> findByDistrictName(@Param("districtName") String districtName);
    
    @Query("SELECT DISTINCT s FROM Sector s LEFT JOIN FETCH s.district")
    List<Sector> findAllWithDistrict();
}


