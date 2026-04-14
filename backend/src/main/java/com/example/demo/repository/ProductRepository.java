package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.model.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {

    // 🔥 Category → all products (via subcategory)
    List<Product> findBySubCategory_Category_CategoryKeyIgnoreCase(String categoryKey);

    // 🔥 SubCategory → products
    List<Product> findBySubCategory_SubCategoryKeyIgnoreCase(String subCategoryKey);

    // ✅ Search
    List<Product> findByNameContainingIgnoreCase(String keyword);
}
// explaination
// 🧠 Ye kyu?
// 👉 Ye hamara database manager hai
// 👉 hame SQL likhne ki zarurat nahi