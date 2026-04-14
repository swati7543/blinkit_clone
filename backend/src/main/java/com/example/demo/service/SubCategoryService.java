package com.example.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.model.Category;
import com.example.demo.model.SubCategory;
import com.example.demo.repository.CategoryRepository;
import com.example.demo.repository.SubCategoryRepository;

@Service
public class SubCategoryService {

    private final SubCategoryRepository repo;
    private final CategoryRepository categoryRepo;

    public SubCategoryService(SubCategoryRepository repo, CategoryRepository categoryRepo) {
        this.repo = repo;
        this.categoryRepo = categoryRepo;
    }

    public List<SubCategory> getAllSubCategories() {
        return repo.findAll();
    }

    // ✅ Add SubCategory
    public SubCategory addSubCategory(SubCategory subCategory) {
        if (subCategory.getCategoryKey() == null) {
            throw new RuntimeException("Category key is required");
        }
        // 🔥 categoryKey se parent fetch karo
        Category category = categoryRepo
                .findByCategoryKeyIgnoreCase(subCategory.getCategoryKey())
                .orElseThrow(() -> new RuntimeException("Category not found"));

        subCategory.setCategory(category);

        try {
            return repo.save(subCategory);
        } catch (Exception e) {
            throw new RuntimeException("SubCategory already exists");
        }
    }

    // ✅ Get subcategories by category
    public List<SubCategory> getByCategoryKey(String categoryKey) {
        return repo.findByCategory_CategoryKeyIgnoreCase(categoryKey);
    }
}