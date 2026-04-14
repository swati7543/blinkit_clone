package com.example.demo.service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.example.demo.model.Product;
import com.example.demo.model.SubCategory;
import com.example.demo.repository.ProductRepository;
import com.example.demo.repository.SubCategoryRepository;

@Service
public class ProductService {

    private final ProductRepository repo;
    private final SubCategoryRepository subCategoryRepo;

    public ProductService(ProductRepository repo,
            SubCategoryRepository subCategoryRepo) {
        this.repo = repo;
        this.subCategoryRepo = subCategoryRepo;
    }

    // ✅ All products
    public List<Product> getAllProducts() {
        return repo.findAll();
    }

    // Add Product
    public Product addProduct(Product product) {
        if (product.getSubCategoryKey() == null) {
            throw new RuntimeException("SubCategory key is required");
        }
        SubCategory subCategory = subCategoryRepo
                .findBySubCategoryKeyIgnoreCase(product.getSubCategoryKey())
                .orElseThrow(() -> new RuntimeException("SubCategory not found"));

        product.setSubCategory(subCategory);

        return repo.save(product);
    }

    // ✅ category filter
    public List<Product> getByCategory(String categoryKey) {
        return repo.findBySubCategory_Category_CategoryKeyIgnoreCase(categoryKey);
    }
    
    
    // ✅ SubCategory filter
    public List<Product> getBySubCategory(String subCategoryKey) {
        return repo.findBySubCategory_SubCategoryKeyIgnoreCase(subCategoryKey);
    }


    // ✅ Search
    public List<Product> searchProducts(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return repo.findAll();
        }
        return repo.findByNameContainingIgnoreCase(keyword);
    }

    public Product getProductById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
    }
}
// explain
// 🧠 Ye kyu?
// 👉 Controller direct DB se baat nahi karega
// 👉 Beech me service layer → clean code