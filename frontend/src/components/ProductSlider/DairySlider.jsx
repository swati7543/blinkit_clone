import React, { useEffect, useState } from "react";
import Slider from "./Slider";
const BASE_URL = import.meta.env.VITE_BASE_URL;
// const rollingProducts = [
//   {
//     name: "Ultimate Rolling Paper with Filter Tips - Mozo",
//     weight: "32 pcs",
//     price: 90,
//     off: "29% OFF",
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/0f8ebd88-7b67-4542-bda1-87f8182d767d.png",
//   },
//   {
//     name: "Brown Rolling Paper + Tips - Blaze Up",
//     weight: "64 pcs",
//     price: 199,
//     oldPrice: 200,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/735bf21f-8827-4706-991a-3fce6076e758.png",
//   },
//   {
//     name: "Brown Ripper Rolling Paper - Stash Pro",
//     weight: "32 pcs",
//     price: 120,
//     off: "29% OFF",
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/500d636d-e59e-4835-a0e5-3d8e7ad26d3b.png",
//   },
//   {
//     name: "Brown Rolling Paper + Tips - Blaze Up",
//     weight: "64 pcs",
//     price: 199,
//     oldPrice: 200,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/735bf21f-8827-4706-991a-3fce6076e758.png",
//   },
//   {
//     name: "Brown Ripper Rolling Paper - Stash Pro",
//     weight: "32 pcs",
//     price: 120,

//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/500d636d-e59e-4835-a0e5-3d8e7ad26d3b.png",
//   },
//   {
//     name: "Brown Rolling Paper + Tips - Blaze Up",
//     weight: "64 pcs",
//     price: 199,
//     oldPrice: 200,

//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/735bf21f-8827-4706-991a-3fce6076e758.png",
//   },
//   {
//     name: "Brown Ripper Rolling Paper - Stash Pro",
//     weight: "32 pcs",
//     price: 120,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/500d636d-e59e-4835-a0e5-3d8e7ad26d3b.png",
//   },
//   {
//     name: "Brown Rolling Paper + Tips - Blaze Up",
//     weight: "64 pcs",
//     price: 199,
//     oldPrice: 200,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/735bf21f-8827-4706-991a-3fce6076e758.png",
//   },
//   {
//     name: "Brown Ripper Rolling Paper - Stash Pro",
//     weight: "32 pcs",
//     price: 120,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/500d636d-e59e-4835-a0e5-3d8e7ad26d3b.png",
//   },
//   {
//     name: "Rolling Paper Cones - Stash Pro",
//     weight: "6 pcs",
//     price: 90,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/e9adf1c2-104e-4a39-a51f-c19a7db68e55.png",
//   },
//   {
//     name: "Perfect Rolling Paper Pink - Bongchie",
//     weight: "3 packs",
//     price: 45,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/rc-upload-1770637399754-340.png",
//   },
//   {
//     name: "Rolling Paper with Crusher Tray - 4us",
//     weight: "33 pcs",
//     price: 177,
//     oldPrice: 250,
//     off: "29% OFF",
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/161227ca-a7d6-433a-98ef-ebae96535f1e.png",
//   },
// ];
const DairySlider = () => {
const [rollingProduct,setRollingProduct]=useState([])
  useEffect(() => {
      fetch(`${BASE_URL}/products/category/dairy-bread-eggs`)
        .then((res) => res.json())
        .then((data) => {
          console.log(data, "bhghjcgvhb");
          setRollingProduct(data);
        });
    }, []);
  return (
    <>
      <Slider title={"Rolling Papers & Cones"} products={rollingProduct} />
    </>
  );
};

export default DairySlider;
