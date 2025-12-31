package com.midterm.exams.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GlobalSearchResult {
    private List<SearchItem> products;
    private List<SearchItem> categories;
    private List<SearchItem> orders;
    private List<SearchItem> users;
    private int totalResults;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SearchItem {
        private Long id;
        private String title;
        private String description;
        private String type; // "product", "category", "order", "user"
        private String url; // URL to navigate to this item
    }
}

