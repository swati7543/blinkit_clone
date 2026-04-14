package com.example.demo.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.*;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private double price;
    private String weight;
    private Double oldPrice;
    // private String imageUrl;

    // ✅ ONLY SubCategory relation
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "subcategory_id")
    @JsonIgnoreProperties({ "hibernateLazyInitializer", "handler" })
    private SubCategory subCategory;

    @Transient
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String subCategoryKey;

    // 🔥 MULTIPLE IMAGES
    @ElementCollection
    @CollectionTable(name = "product_images", joinColumns = @JoinColumn(name = "product_id"))
    @Column(name = "image_url")
    private List<String> images;

    // 🔥 EMBEDDED DETAILS
    @Embedded
    private ProductDetails details;

    public Product() {
    }

    // ✅ constructor (Category object use hoga)
    // public Product(String name, double price, String imageUrl,
    // Category category, String weight, Double oldPrice) {
    // this.name = name;
    // this.price = price;
    // this.imageUrl = imageUrl;
    // this.category = category;
    // this.weight = weight;
    // this.oldPrice = oldPrice;
    // }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public String getWeight() {
        return weight;
    }

    public void setWeight(String weight) {
        this.weight = weight;
    }

    public Double getOldPrice() {
        return oldPrice;
    }

    public void setOldPrice(Double oldPrice) {
        this.oldPrice = oldPrice;
    }

    public String getSubCategoryKey() {
        return subCategoryKey;
    }

    public void setSubCategoryKey(String subCategoryKey) {
        this.subCategoryKey = subCategoryKey;
    }

    public SubCategory getSubCategory() {
        return subCategory;
    }

    public void setSubCategory(SubCategory subCategory) {
        this.subCategory = subCategory;
    }

    public List<String> getImages() {
        return images;
    }

    public void setImages(List<String> images) {
        this.images = images;
    }

    public ProductDetails getDetails() {
        return details;
    }

    public void setDetails(ProductDetails details) {
        this.details = details;
    }
}