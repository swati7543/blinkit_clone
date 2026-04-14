import React, { useEffect, useState } from "react";
import Slider from "./Slider";
const BASE_URL = import.meta.env.VITE_BASE_URL;

// const snacksProducts = [
//   {
//     name: "Beanly Choco Hazelnut Spread with Breadsticks",
//     weight: "52 g",
//     price: 99,
//     oldPrice: 133,
//     off: "25% OFF",
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/2a55bb8b-bf09-454b-9233-cc00404c6a5c.png",
//   },
//   {
//     name: "Red Rock Deli Baked Chips (Greek Salad)",
//     weight: "53 g",
//     price: 51,
//     oldPrice: 60,
//     off: "15% OFF",
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/ede9cc90-b8f0-4786-ada6-d40f8ba2b37c.png",
//   },
//   {
//     name: "Red Rock Deli Kettle Chips (Basil Thai)",
//     weight: "58 g",
//     price: 51,
//     oldPrice: 60,
//     off: "15% OFF",
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/af0c0ce3-e062-4ea6-9a04-5097781adb9b.png",
//   },
//   {
//     name: "Red Rock Deli Baked Chips (Risotto)",
//     weight: "53 g",
//     price: 51,
//     oldPrice: 60,
//     off: "15% OFF",
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/5ffdaa42-46cd-432a-b060-6dd71352dfa4.png",
//   },
//   {
//     name: "Moi Soi White Rice Paper",
//     weight: "100 g",
//     price: 74,
//     oldPrice: 190,
//     off: "61% OFF",
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/e6154435-bbb6-45bb-963d-728dbef78b74.png",
//   },
//   {
//     name: "Protein Chef Baked Coated Peanuts",
//     weight: "50 g",
//     price: 69,
//     oldPrice: 70,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/3eae3870-eb2a-43eb-ad30-967d17f7d691.png",
//   },
//   {
//     name: "Pringles Original Potato Chips",
//     weight: "107 g",
//     price: 101,
//     oldPrice: 110,
//     off: "8% OFF",
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/eba3f8cd-ef5f-4840-8617-525dade57896.png",
//   },
//   {
//     name: "Beanly Dark Chocolate Spread with Breadsticks",
//     weight: "52 g",
//     price: 99,
//     oldPrice: 133,
//     off: "25% OFF",
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/rc-upload-1771780767527-1900.png",
//   },
//   {
//     name: "Kettle Studio Sweet Chilli Chips",
//     weight: "60 g",
//     price: 49,
//   },
//   {
//     name: "Kettle Studio Himalayan Pink Salt Chips",
//     weight: "113 g",
//     price: 99,
//   },
//   {
//     name: "Orion Korean Kimchi Onion Rings",
//     weight: "70 g",
//     price: 48,
//     oldPrice: 60,
//     off: "20% OFF",
//   },
// ];
const SnacksSlider = () => {
  const [snacks, setSnacks] = useState([]);
  console.log(BASE_URL, "BASE_URL");
  // API call
  useEffect(() => {
    fetch(`${BASE_URL}/products/category/snacks`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data, "bhghjcgvhb");
        setSnacks(data);
      });
  }, []);
  return (
    <>
      <Slider title="Snacks & Branded Foods" products={snacks} />
    </>
  );
};

export default SnacksSlider;
