package com.midterm.exams.controller;

import com.midterm.exams.entity.*;
import com.midterm.exams.service.LocationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/locations")
@CrossOrigin(origins = "*")
public class LocationController {

    @Autowired
    private LocationService locationService;

    // Province endpoints
    @GetMapping("/provinces")
    public ResponseEntity<List<Province>> getAllProvinces() {
        return ResponseEntity.ok(locationService.getAllProvinces());
    }

    @GetMapping("/provinces/{id}")
    public ResponseEntity<Province> getProvinceById(@PathVariable Long id) {
        try {
            Province province = locationService.getProvinceById(id);
            return ResponseEntity.ok(province);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("/provinces")
    public ResponseEntity<?> createProvince(@RequestBody Province province) {
        try {
            Province created = locationService.createProvince(province);
            return ResponseEntity.status(201).body(created);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/provinces/{id}")
    public ResponseEntity<?> updateProvince(@PathVariable Long id, @RequestBody Province province) {
        try {
            Province updated = locationService.updateProvince(id, province);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(e.getMessage());
        }
    }

    @DeleteMapping("/provinces/{id}")
    public ResponseEntity<Void> deleteProvince(@PathVariable Long id) {
        try {
            locationService.deleteProvince(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // District endpoints
    @GetMapping("/districts")
    public ResponseEntity<List<District>> getAllDistricts() {
        return ResponseEntity.ok(locationService.getAllDistricts());
    }

    @GetMapping("/districts/{id}")
    public ResponseEntity<District> getDistrictById(@PathVariable Long id) {
        try {
            District district = locationService.getDistrictById(id);
            return ResponseEntity.ok(district);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/districts/province/{provinceCode}")
    public ResponseEntity<List<District>> getDistrictsByProvince(@PathVariable String provinceCode) {
        try {
            if (provinceCode == null || provinceCode.trim().isEmpty()) {
                return ResponseEntity.badRequest().build();
            }
            List<District> districts = locationService.findByProvinceCode(provinceCode.trim());
            return ResponseEntity.ok(districts);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/districts")
    public ResponseEntity<?> createDistrict(@RequestBody District district) {
        try {
            District created = locationService.createDistrict(district);
            return ResponseEntity.status(201).body(created);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/districts/{id}")
    public ResponseEntity<?> updateDistrict(@PathVariable Long id, @RequestBody District district) {
        try {
            District updated = locationService.updateDistrict(id, district);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(e.getMessage());
        }
    }

    @DeleteMapping("/districts/{id}")
    public ResponseEntity<Void> deleteDistrict(@PathVariable Long id) {
        try {
            locationService.deleteDistrict(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Sector endpoints
    @GetMapping("/sectors")
    public ResponseEntity<List<Sector>> getAllSectors() {
        return ResponseEntity.ok(locationService.getAllSectors());
    }

    @GetMapping("/sectors/{id}")
    public ResponseEntity<Sector> getSectorById(@PathVariable Long id) {
        try {
            Sector sector = locationService.getSectorById(id);
            return ResponseEntity.ok(sector);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/sectors/district/{districtCode}")
    public ResponseEntity<List<Sector>> getSectorsByDistrict(@PathVariable String districtCode) {
        try {
            if (districtCode == null || districtCode.trim().isEmpty()) {
                return ResponseEntity.badRequest().build();
            }
            List<Sector> sectors = locationService.findByDistrictCode(districtCode.trim());
            return ResponseEntity.ok(sectors);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/sectors")
    public ResponseEntity<?> createSector(@RequestBody Sector sector) {
        try {
            Sector created = locationService.createSector(sector);
            return ResponseEntity.status(201).body(created);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/sectors/{id}")
    public ResponseEntity<?> updateSector(@PathVariable Long id, @RequestBody Sector sector) {
        try {
            Sector updated = locationService.updateSector(id, sector);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(e.getMessage());
        }
    }

    @DeleteMapping("/sectors/{id}")
    public ResponseEntity<Void> deleteSector(@PathVariable Long id) {
        try {
            locationService.deleteSector(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Cell endpoints
    @GetMapping("/cells")
    public ResponseEntity<List<Cell>> getAllCells() {
        return ResponseEntity.ok(locationService.getAllCells());
    }

    @GetMapping("/cells/{id}")
    public ResponseEntity<Cell> getCellById(@PathVariable Long id) {
        try {
            Cell cell = locationService.getCellById(id);
            return ResponseEntity.ok(cell);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/cells/sector/{sectorCode}")
    public ResponseEntity<List<Cell>> getCellsBySector(@PathVariable String sectorCode) {
        try {
            if (sectorCode == null || sectorCode.trim().isEmpty()) {
                return ResponseEntity.badRequest().build();
            }
            List<Cell> cells = locationService.findBySectorCode(sectorCode.trim());
            return ResponseEntity.ok(cells);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/cells")
    public ResponseEntity<?> createCell(@RequestBody Cell cell) {
        try {
            Cell created = locationService.createCell(cell);
            return ResponseEntity.status(201).body(created);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/cells/{id}")
    public ResponseEntity<?> updateCell(@PathVariable Long id, @RequestBody Cell cell) {
        try {
            Cell updated = locationService.updateCell(id, cell);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(e.getMessage());
        }
    }

    @DeleteMapping("/cells/{id}")
    public ResponseEntity<Void> deleteCell(@PathVariable Long id) {
        try {
            locationService.deleteCell(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Village endpoints
    @GetMapping("/villages")
    public ResponseEntity<List<Village>> getAllVillages() {
        return ResponseEntity.ok(locationService.getAllVillages());
    }

    @GetMapping("/villages/{id}")
    public ResponseEntity<Village> getVillageById(@PathVariable Long id) {
        try {
            Village village = locationService.getVillageById(id);
            return ResponseEntity.ok(village);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/villages/cell/{cellCode}")
    public ResponseEntity<List<Village>> getVillagesByCell(@PathVariable String cellCode) {
        try {
            if (cellCode == null || cellCode.trim().isEmpty()) {
                return ResponseEntity.badRequest().build();
            }
            List<Village> villages = locationService.findByCellCode(cellCode.trim());
            return ResponseEntity.ok(villages);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/villages")
    public ResponseEntity<?> createVillage(@RequestBody Village village) {
        try {
            Village created = locationService.createVillage(village);
            return ResponseEntity.status(201).body(created);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/villages/{id}")
    public ResponseEntity<?> updateVillage(@PathVariable Long id, @RequestBody Village village) {
        try {
            Village updated = locationService.updateVillage(id, village);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(e.getMessage());
        }
    }

    @DeleteMapping("/villages/{id}")
    public ResponseEntity<Void> deleteVillage(@PathVariable Long id) {
        try {
            locationService.deleteVillage(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}


