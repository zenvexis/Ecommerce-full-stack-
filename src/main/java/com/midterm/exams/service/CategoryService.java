package com.midterm.exams.service;

import com.midterm.exams.entity.Category;
import com.midterm.exams.entity.Product;
import com.midterm.exams.repository.CategoryRepository;
import com.midterm.exams.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CategoryService {
    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProductRepository productRepository;

    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }

    public Category getCategoryById(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + id));
    }

    public boolean existsByName(String name) {
        return categoryRepository.existsByName(name);
    }

    public List<Category> findByNameContaining(String name) {
        return categoryRepository.findByNameContainingIgnoreCase(name);
    }

    @Transactional
    public Category createCategory(Category category) {
        return categoryRepository.save(category);
    }

    @Transactional
    public Category updateCategory(Long id, Category categoryDetails) {
        Category category = getCategoryById(id);
        category.setName(categoryDetails.getName());
        category.setDescription(categoryDetails.getDescription());
        return categoryRepository.save(category);
    }

    @Transactional
    public void deleteCategory(Long id) {
        Category category = getCategoryById(id);

        // Find all products linked to this category and delete them.
        // If a product can belong to multiple categories and you want to keep it,
        // you could instead remove only this category from its set.
        java.util.List<Product> products = productRepository.findAllByCategories_Id(id);
        for (Product p : products) {
            productRepository.delete(p);
        }

        categoryRepository.delete(category);
    }
}


