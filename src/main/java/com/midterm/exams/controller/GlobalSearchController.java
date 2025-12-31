package com.midterm.exams.controller;

import com.midterm.exams.dto.GlobalSearchResult;
import com.midterm.exams.service.GlobalSearchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/search")
@CrossOrigin(origins = "*")
public class GlobalSearchController {

    @Autowired
    private GlobalSearchService globalSearchService;

    @GetMapping
    public ResponseEntity<GlobalSearchResult> globalSearch(@RequestParam String q) {
        GlobalSearchResult results = globalSearchService.search(q);
        return ResponseEntity.ok(results);
    }
}

