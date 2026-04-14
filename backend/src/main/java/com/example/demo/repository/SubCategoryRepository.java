package com.example.demo.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.model.SubCategory;

public interface SubCategoryRepository extends JpaRepository<SubCategory, Long> {

    // 🔥 categoryKey se subcategories 
    List<SubCategory> findByCategory_CategoryKeyIgnoreCase(String categoryKey);

    // 🔥 subCategoryKey se single subcategory
    Optional<SubCategory> findBySubCategoryKeyIgnoreCase(String subCategoryKey);
}