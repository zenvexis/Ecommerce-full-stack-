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
        return ResponseEntity.ok(locationService.findByProvinceCode(provinceCode));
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
        return ResponseEntity.ok(locationService.findByDistrictCode(districtCode));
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

    @PostMapping("/cells")
    public ResponseEntity<?> createCell(@RequestBody Cell cell) {
        try {
            Cell created = locationService.createCell(cell);
            return ResponseEntity.status(201).body(created);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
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

    @PostMapping("/villages")
    public ResponseEntity<?> createVillage(@RequestBody Village village) {
        try {
            Village created = locationService.createVillage(village);
            return ResponseEntity.status(201).body(created);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}


