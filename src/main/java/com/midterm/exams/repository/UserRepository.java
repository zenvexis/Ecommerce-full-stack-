package com.midterm.exams.repository;

import com.midterm.exams.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // findBy methods
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    List<User> findByFirstName(String firstName);
    List<User> findByLastName(String lastName);
    List<User> findByEnabled(boolean enabled);
    List<User> findByFirstNameAndLastName(String firstName, String lastName);

    // existsBy methods
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
    boolean existsByEmailAndIdNot(String email, Long id);

    // Find by Location (Village, Sector, District, Province)
    List<User> findByVillageCode(String villageCode);
    List<User> findByVillageCodeOrderByFirstNameAsc(String villageCode);
    
    @Query("SELECT u FROM User u WHERE u.village.cell.sector.district.province.code = :provinceCode")
    List<User> findByProvinceCode(@Param("provinceCode") String provinceCode);
    
    @Query("SELECT u FROM User u WHERE u.village.cell.sector.district.province.name = :provinceName")
    List<User> findByProvinceName(@Param("provinceName") String provinceName);
    
    @Query("SELECT u FROM User u WHERE u.village.cell.sector.district.code = :districtCode")
    List<User> findByDistrictCode(@Param("districtCode") String districtCode);
    
    @Query("SELECT u FROM User u WHERE u.village.cell.sector.code = :sectorCode")
    List<User> findBySectorCode(@Param("sectorCode") String sectorCode);

    // Pagination and Sorting
    Page<User> findByEnabled(boolean enabled, Pageable pageable);
    List<User> findAll(Sort sort);
    Page<User> findAll(Pageable pageable);
    
    // Sorting examples
    List<User> findAllByOrderByFirstNameAsc();
    List<User> findAllByOrderByLastNameDesc();
    List<User> findAllByOrderByCreatedAtDesc();
    
    // Search methods
    List<User> findByUsernameContainingIgnoreCase(String username);
    List<User> findByEmailContainingIgnoreCase(String email);
    List<User> findByFirstNameContainingIgnoreCase(String firstName);
    List<User> findByLastNameContainingIgnoreCase(String lastName);
}


