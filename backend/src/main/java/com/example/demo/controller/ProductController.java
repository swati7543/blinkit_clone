package com.example.demo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.Product;
import com.example.demo.service.ProductService;

@RestController
@RequestMapping("/api/products")
@CrossOrigin
public class ProductController {
    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    // All products
    @GetMapping
    public List<Product> getAllProducts() {
        return service.getAllProducts();
    }

    @PostMapping
    public Product addProduct(@RequestBody Product product) {
        return service.addProduct(product);
    }

    // Category wise products
    @GetMapping("/category/{categoryKey}")
    public List<Product> getByCategory(@PathVariable String categoryKey) {
        return service.getByCategory(categoryKey);
    }

    // SubCategory wise  products

    @GetMapping("/subcategory/{subCategoryKey}")
    public List<Product> getBySubCategory(@PathVariable String subCategoryKey) {
        return service.getBySubCategory(subCategoryKey);
    }

    // Search
    @GetMapping("/search")
    public List<Product> searchProducts(@RequestParam("q") String keyword) {
        return service.searchProducts(keyword);
    }

    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return service.getProductById(id);
    }

}

// explain

// Ye kyu?

// 👉 Ye frontend ko data dega
// 👉 URL:

// GET /api/products
// POST /api/products