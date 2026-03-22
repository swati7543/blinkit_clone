package com.example.demo.model;
public class Product {



    
}   


// package com.example.demo.model;

// import jakarta.persistence.*;

// @Entity
// @Table(name = "products") // optional (table ka naam define kar diya)
// public class Product {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     @Column(nullable = false)
//     private String name;

//     private double price;

//     private String image;

//     private String category;

//     // 🔹 Default constructor (IMPORTANT for JPA)
//     public Product() {
//     }

//     // 🔹 Parameterized constructor
//     public Product(String name, double price, String image, String category) {
//         this.name = name;
//         this.price = price;
//         this.image = image;
//         this.category = category;
//     }

//     // 🔹 Getters & Setters

//     public Long getId() {
//         return id;
//     }

//     // id ka setter generally nahi dete (auto generate hoti hai)

//     public String getName() {
//         return name;
//     }

//     public void setName(String name) {
//         this.name = name;
//     }

//     public double getPrice() {
//         return price;
//     }

//     public void setPrice(double price) {
//         this.price = price;
//     }

//     public String getImage() {
//         return image;
//     }

//     public void setImage(String image) {
//         this.image = image;
//     }

//     public String getCategory() {
//         return category;
//     }

//     public void setCategory(String category) {
//         this.category = category;
//     }
// }