package com.midterm.exams.service;

import com.midterm.exams.dto.GlobalSearchResult;
import com.midterm.exams.entity.*;
import com.midterm.exams.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class GlobalSearchService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    public GlobalSearchResult search(String query) {
        if (query == null || query.trim().isEmpty()) {
            return new GlobalSearchResult(new ArrayList<>(), new ArrayList<>(), new ArrayList<>(), new ArrayList<>(), 0);
        }

        String searchTerm = query.trim().toLowerCase();

        // Search products
        List<Product> products = productRepository.findByNameContainingIgnoreCase(searchTerm);
        List<GlobalSearchResult.SearchItem> productItems = products.stream()
                .limit(5)
                .map(p -> new GlobalSearchResult.SearchItem(
                        p.getId(),
                        p.getName(),
                        p.getDescription() != null ? (p.getDescription().length() > 100 ? p.getDescription().substring(0, 100) + "..." : p.getDescription()) : "",
                        "product",
                        "/products/" + p.getId()
                ))
                .collect(Collectors.toList());

        // Search categories
        List<Category> categories = categoryRepository.findByNameContainingIgnoreCase(searchTerm);
        List<GlobalSearchResult.SearchItem> categoryItems = categories.stream()
                .limit(5)
                .map(c -> new GlobalSearchResult.SearchItem(
                        c.getId(),
                        c.getName(),
                        c.getDescription() != null ? (c.getDescription().length() > 100 ? c.getDescription().substring(0, 100) + "..." : c.getDescription()) : "",
                        "category",
                        "/products?category=" + c.getId()
                ))
                .collect(Collectors.toList());

        // Search orders by order number
        List<Order> orders = orderRepository.findByOrderNumberContainingIgnoreCase(searchTerm)
                .stream()
                .limit(5)
                .collect(Collectors.toList());
        List<GlobalSearchResult.SearchItem> orderItems = orders.stream()
                .map(o -> new GlobalSearchResult.SearchItem(
                        o.getId(),
                        "Order #" + o.getOrderNumber(),
                        "Status: " + o.getStatus() + (o.getUser() != null ? " - User: " + o.getUser().getUsername() : ""),
                        "order",
                        "/orders"
                ))
                .collect(Collectors.toList());

        // Search users by username, email, first name, or last name
        List<User> users = new ArrayList<>();
        users.addAll(userRepository.findByUsernameContainingIgnoreCase(searchTerm));
        users.addAll(userRepository.findByEmailContainingIgnoreCase(searchTerm));
        users.addAll(userRepository.findByFirstNameContainingIgnoreCase(searchTerm));
        users.addAll(userRepository.findByLastNameContainingIgnoreCase(searchTerm));
        
        // Remove duplicates and limit results
        users = users.stream()
                .distinct()
                .limit(5)
                .collect(Collectors.toList());
        List<GlobalSearchResult.SearchItem> userItems = users.stream()
                .map(u -> new GlobalSearchResult.SearchItem(
                        u.getId(),
                        u.getUsername(),
                        (u.getFirstName() != null ? u.getFirstName() : "") + " " + (u.getLastName() != null ? u.getLastName() : ""),
                        "user",
                        "/admin/users"
                ))
                .collect(Collectors.toList());

        int totalResults = productItems.size() + categoryItems.size() + orderItems.size() + userItems.size();

        return new GlobalSearchResult(productItems, categoryItems, orderItems, userItems, totalResults);
    }
}

