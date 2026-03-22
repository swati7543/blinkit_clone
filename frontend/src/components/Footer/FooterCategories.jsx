import React from "react";

const categories = [
  "Vegetables & Fruits",
  "Dairy & Breakfast",
  "Munchies",
  "Cold Drinks & Juices",
  "Instant Food",
  "Tea & Coffee",
  "Bakery & Biscuits",
  "Sweet Tooth",
  "Atta, Rice & Dal",
  "Masala & Oil",
  "Sauces & Spreads",
  "Chicken, Meat & Fish",
  "Baby Care",
  "Pharma & Wellness",
  "Cleaning Essentials",
  "Personal Care",
  "Pet Care",
  "Beauty & Cosmetics",
  "Books",
  "Toys & Games",
];

const FooterCategories = () => {
  return (
    <div>
      <div className="category-header">
        <h3>Categories</h3>
        <a href="/categories">See All</a>
      </div>

      <ul className="category-list">
        {categories.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default FooterCategories;