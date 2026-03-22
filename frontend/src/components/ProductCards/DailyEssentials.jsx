import React from "react";
import ProductLayout from "./ProductLayout";

const products = [
  {
    id: 1,
    name: "Cauliflower (Phool Gobhi)",
    weight: "300 g",
    price: 49,
    oldPrice: 59,
    discount: 16,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/fb9365d2-03b3-4ca6-8ae9-4ed9f18d9ac4.png",
    time: "16 mins",
    outOfStock: false,
    options: null,
  },
  {
    id: 2,
    name: "Mint Leaves (Pudina)",
    weight: "100 g",
    price: 13,
    oldPrice: 15,
    discount: 13,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/f20bf9d3-fe3b-4339-a25d-c8ce092280e2.png",
    time: "16 mins",
    outOfStock: false,
  },
  {
    id: 3,
    name: "Lady Finger (Bhindi)",
    weight: "250 g",
    price: 25,
    oldPrice: 31,
    discount: 19,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/55b60fb8-ab99-491c-89df-08aa8959f060.png",
    time: "16 mins",
    options: "2 options",
  },
  {
    id: 4,
    name: "Green Peas (Matar)",
    weight: "250 g",
    price: 22,
    oldPrice: 28,
    discount: 21,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/182833d3-85c8-44fe-aaf8-48908c525a4e.png",
    time: "16 mins",
    options: "2 options",
  },
  {
    id: 5,
    name: "Spinach (Palak)",
    weight: "200 g",
    price: 21,
    oldPrice: 26,
    discount: 19,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/eb5e81ea-171e-49d6-b256-b7ffb7eb7d36.png",
    time: "16 mins",
  },
  {
    id: 3,
    name: "Lady Finger (Bhindi)",
    weight: "250 g",
    price: 25,
    oldPrice: 31,
    discount: 19,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/55b60fb8-ab99-491c-89df-08aa8959f060.png",
    time: "16 mins",
    options: "2 options",
  },
  {
    id: 4,
    name: "Green Peas (Matar)",
    weight: "250 g",
    price: 22,
    oldPrice: 28,
    discount: 21,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/182833d3-85c8-44fe-aaf8-48908c525a4e.png",
    time: "16 mins",
    options: "2 options",
  },
  {
    id: 5,
    name: "Spinach (Palak)",
    weight: "200 g",
    price: 21,
    oldPrice: 26,
    discount: 19,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/eb5e81ea-171e-49d6-b256-b7ffb7eb7d36.png",
    time: "16 mins",
  },
  {
    id: 3,
    name: "Lady Finger (Bhindi)",
    weight: "250 g",
    price: 25,
    oldPrice: 31,
    discount: 19,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/55b60fb8-ab99-491c-89df-08aa8959f060.png",
    time: "16 mins",
    options: "2 options",
  },
  {
    id: 4,
    name: "Green Peas (Matar)",
    weight: "250 g",
    price: 22,
    oldPrice: 28,
    discount: 21,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/182833d3-85c8-44fe-aaf8-48908c525a4e.png",
    time: "16 mins",
    options: "2 options",
  },
  {
    id: 5,
    name: "Spinach (Palak)",
    weight: "200 g",
    price: 21,
    oldPrice: 26,
    discount: 19,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/eb5e81ea-171e-49d6-b256-b7ffb7eb7d36.png",
    time: "16 mins",
  },
  {
    id: 3,
    name: "Lady Finger (Bhindi)",
    weight: "250 g",
    price: 25,
    oldPrice: 31,
    discount: 19,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/55b60fb8-ab99-491c-89df-08aa8959f060.png",
    time: "16 mins",
    options: "2 options",
  },
  {
    id: 4,
    name: "Green Peas (Matar)",
    weight: "250 g",
    price: 22,
    oldPrice: 28,
    discount: 21,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/182833d3-85c8-44fe-aaf8-48908c525a4e.png",
    time: "16 mins",
    options: "2 options",
  },
  {
    id: 5,
    name: "Spinach (Palak)",
    weight: "200 g",
    price: 21,
    oldPrice: 26,
    discount: 19,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/eb5e81ea-171e-49d6-b256-b7ffb7eb7d36.png",
    time: "16 mins",
  },
  {
    id: 6,
    name: "Out of Stock Item",
    weight: "500 g",
    price: 28,
    oldPrice: 33,
    discount: 10,
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/fb326622-ff7c-4c01-8705-778e458b67fe.png",
    time: "16 mins",
    outOfStock: true,
  },
];
const categories = [
  {
    id: 1,
    name: "Fresh Vegetables",
    image:
      "https://cdn.grofers.com/app/images/category/cms_images/rc-upload-1702463308432-3",
    active: true,
  },
  {
    id: 2,
    name: "Fresh Fruits",
    image:
      "https://cdn.grofers.com/app/images/collections/groupings/grouping_asset_apple_1767792472422",
    active: false,
  },
  {
    id: 3,
    name: "Exotics",
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=90/app/images/category/cms_images/icon/278_1678705041060.png",
    active: false,
  },
  {
    id: 4,
    name: "Seasonal",
    image:
      "https://cdn.grofers.com/app/images/category/cms_images/rc-upload-1702734004998-3",
    active: false,
  },
  {
    id: 5,
    name: "Trusted Organic",
    image:
      "https://cdn.grofers.com/app/images/category/cms_images/e953c670-78ef-4929-b8b5-0e97a79a5f25.",
    active: false,
  },
  {
    id: 6,
    name: "Leafies & Herbs",
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=90/66acfb51-c5fe-4718-a200-61efaf773556.png",
    active: false,
  },
  {
    id: 7,
    name: "Eggs",
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=90/app/images/category/cms_images/icon/1200_1657599895699.png",
    active: false,
  },
  {
    id: 8,
    name: "Milk",
    image:
      "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=90/app/images/category/cms_images/icon/922_1643384380004.png",
    active: true,
  },
];

const DailyEssentials = () => {
  return (
    <>
      <ProductLayout products={products} categories={categories} title="Stock up on daily essentials" />
    </>
  );
};

export default DailyEssentials;
