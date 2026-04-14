package com.example.demo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.SubCategory;
import com.example.demo.service.SubCategoryService;

@RestController
@CrossOrigin
@RequestMapping("/api/subcategories")
public class SubCategoryController {

    private final SubCategoryService service;

    public SubCategoryController(SubCategoryService service) {
        this.service = service;
    }

    @GetMapping
    public List<SubCategory> getAllSubCategories() {
        return service.getAllSubCategories();
    }

    // Add
    @PostMapping
    public SubCategory addSubCategory(@RequestBody SubCategory subCategory) {
        return service.addSubCategory(subCategory);
    }

    /// Get subcategories by category
    @GetMapping("/category/{categoryKey}")
    public List<SubCategory> getByCategoryKey(@PathVariable String categoryKey) {
        return service.getByCategoryKey(categoryKey);
    }
}