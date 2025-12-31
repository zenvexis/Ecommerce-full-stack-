package com.midterm.exams.service;

import com.midterm.exams.entity.*;
import com.midterm.exams.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class LocationService {
    @Autowired
    private ProvinceRepository provinceRepository;

    @Autowired
    private DistrictRepository districtRepository;

    @Autowired
    private SectorRepository sectorRepository;

    @Autowired
    private CellRepository cellRepository;

    @Autowired
    private VillageRepository villageRepository;

    // Province CRUD
    public List<Province> getAllProvinces() {
        return provinceRepository.findAll();
    }

    public Province getProvinceById(Long id) {
        return provinceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Province not found"));
    }

    public boolean existsByCode(String code) {
        return provinceRepository.existsByCode(code);
    }

    public Optional<Province> findByCode(String code) {
        return provinceRepository.findByCode(code);
    }

    @Transactional
    public Province createProvince(Province province) {
        return provinceRepository.save(province);
    }

    @Transactional
    public Province updateProvince(Long id, Province provinceDetails) {
        Province province = getProvinceById(id);
        province.setName(provinceDetails.getName());
        province.setCode(provinceDetails.getCode());
        return provinceRepository.save(province);
    }

    @Transactional
    public void deleteProvince(Long id) {
        provinceRepository.deleteById(id);
    }

    // District CRUD
    public List<District> getAllDistricts() {
        return districtRepository.findAllWithProvince();
    }

    public District getDistrictById(Long id) {
        return districtRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("District not found"));
    }

    public List<District> findByProvinceCode(String provinceCode) {
        return districtRepository.findByProvinceCode(provinceCode);
    }

    @Transactional
    public District createDistrict(District district) {
        Province province = provinceRepository.findById(district.getProvince().getId())
                .orElseThrow(() -> new RuntimeException("Province not found"));
        district.setProvince(province);
        return districtRepository.save(district);
    }

    @Transactional
    public District updateDistrict(Long id, District districtDetails) {
        District district = getDistrictById(id);
        district.setName(districtDetails.getName());
        district.setCode(districtDetails.getCode());
        if (districtDetails.getProvince() != null && districtDetails.getProvince().getId() != null) {
            Province province = provinceRepository.findById(districtDetails.getProvince().getId())
                    .orElseThrow(() -> new RuntimeException("Province not found"));
            district.setProvince(province);
        }
        return districtRepository.save(district);
    }

    @Transactional
    public void deleteDistrict(Long id) {
        districtRepository.deleteById(id);
    }

    // Sector CRUD
    public List<Sector> getAllSectors() {
        return sectorRepository.findAll();
    }

    public Sector getSectorById(Long id) {
        return sectorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Sector not found"));
    }

    public List<Sector> findByDistrictCode(String districtCode) {
        return sectorRepository.findByDistrictCode(districtCode);
    }

    @Transactional
    public Sector createSector(Sector sector) {
        District district = districtRepository.findById(sector.getDistrict().getId())
                .orElseThrow(() -> new RuntimeException("District not found"));
        sector.setDistrict(district);
        return sectorRepository.save(sector);
    }

    @Transactional
    public Sector updateSector(Long id, Sector sectorDetails) {
        Sector sector = getSectorById(id);
        sector.setName(sectorDetails.getName());
        sector.setCode(sectorDetails.getCode());
        if (sectorDetails.getDistrict() != null && sectorDetails.getDistrict().getId() != null) {
            District district = districtRepository.findById(sectorDetails.getDistrict().getId())
                    .orElseThrow(() -> new RuntimeException("District not found"));
            sector.setDistrict(district);
        }
        return sectorRepository.save(sector);
    }

    @Transactional
    public void deleteSector(Long id) {
        sectorRepository.deleteById(id);
    }

    // Cell CRUD
    public List<Cell> getAllCells() {
        return cellRepository.findAllWithSector();
    }

    public Cell getCellById(Long id) {
        return cellRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cell not found"));
    }

    public List<Cell> findBySectorCode(String sectorCode) {
        return cellRepository.findBySectorCode(sectorCode);
    }

    @Transactional
    public Cell createCell(Cell cell) {
        Sector sector = sectorRepository.findById(cell.getSector().getId())
                .orElseThrow(() -> new RuntimeException("Sector not found"));
        cell.setSector(sector);
        return cellRepository.save(cell);
    }

    @Transactional
    public Cell updateCell(Long id, Cell cellDetails) {
        Cell cell = getCellById(id);
        cell.setName(cellDetails.getName());
        cell.setCode(cellDetails.getCode());
        if (cellDetails.getSector() != null && cellDetails.getSector().getId() != null) {
            Sector sector = sectorRepository.findById(cellDetails.getSector().getId())
                    .orElseThrow(() -> new RuntimeException("Sector not found"));
            cell.setSector(sector);
        }
        return cellRepository.save(cell);
    }

    @Transactional
    public void deleteCell(Long id) {
        cellRepository.deleteById(id);
    }

    // Village CRUD
    public List<Village> getAllVillages() {
        return villageRepository.findAllWithCell();
    }

    public Village getVillageById(Long id) {
        return villageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Village not found"));
    }

    public List<Village> findByCellCode(String cellCode) {
        return villageRepository.findByCellCode(cellCode);
    }

    @Transactional
    public Village createVillage(Village village) {
        Cell cell = cellRepository.findById(village.getCell().getId())
                .orElseThrow(() -> new RuntimeException("Cell not found"));
        village.setCell(cell);
        return villageRepository.save(village);
    }

    @Transactional
    public Village updateVillage(Long id, Village villageDetails) {
        Village village = getVillageById(id);
        village.setName(villageDetails.getName());
        village.setCode(villageDetails.getCode());
        if (villageDetails.getCell() != null && villageDetails.getCell().getId() != null) {
            Cell cell = cellRepository.findById(villageDetails.getCell().getId())
                    .orElseThrow(() -> new RuntimeException("Cell not found"));
            village.setCell(cell);
        }
        return villageRepository.save(village);
    }

    @Transactional
    public void deleteVillage(Long id) {
        villageRepository.deleteById(id);
    }
}


