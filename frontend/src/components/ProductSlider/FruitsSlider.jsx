import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CardMedia,
  Slide,
} from "@mui/material";
import Slider from "./Slider";
const BASE_URL = import.meta.env.VITE_BASE_URL;
// const products = [
//   {
//     name: "Amul Masti Pouch Curd",
//     weight: "390 g",
//     price: 35,
//     off: "29% OFF",
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/3af56c86-9a93-4d0c-a8d5-cf38493e4120.png",
//   },
//   {
//     name: "Amul Masti Cup Curd",
//     weight: "200 g",
//     price: 24,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/e47341cd-d920-4c0a-a9f2-20d663976cd0.png",
//   },
//   {
//     name: "Amul Salted Butter",
//     weight: "100 g",
//     price: 58,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/613787ac-f983-4cfb-b534-e219c8d47b39.png",
//   },
//   {
//     name: "Sanchi Plain Pouch Curd",
//     weight: "400 g",
//     price: 34,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/f766a72d-a63e-4c51-9ced-80a07bcad4f3.png",
//   },
//   {
//     name: "Yolkers Classic White Eggs",
//     weight: "30 pcs",
//     price: 199,
//     oldPrice: 305,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/876111fb-d06d-4025-a58f-922e6492476e.png",
//   },
//   {
//     name: "Amul Salted Butter",
//     weight: "100 g",
//     price: 58,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/613787ac-f983-4cfb-b534-e219c8d47b39.png",
//   },
//   {
//     name: "Sanchi Plain Pouch Curd",
//     weight: "400 g",
//     price: 34,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/f766a72d-a63e-4c51-9ced-80a07bcad4f3.png",
//   },
//   {
//     name: "Yolkers Classic White Eggs",
//     weight: "30 pcs",
//     price: 199,
//     oldPrice: 305,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/876111fb-d06d-4025-a58f-922e6492476e.png",
//   },
//   {
//     name: "Amul Salted Butter",
//     weight: "100 g",
//     price: 58,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/613787ac-f983-4cfb-b534-e219c8d47b39.png",
//   },
//   {
//     name: "Sanchi Plain Pouch Curd",
//     weight: "400 g",
//     price: 34,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/f766a72d-a63e-4c51-9ced-80a07bcad4f3.png",
//   },
//   {
//     name: "Yolkers Classic White Eggs",
//     weight: "30 pcs",
//     price: 199,
//     oldPrice: 305,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/876111fb-d06d-4025-a58f-922e6492476e.png",
//   },
//   {
//     name: "Amul Salted Butter",
//     weight: "100 g",
//     price: 58,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/613787ac-f983-4cfb-b534-e219c8d47b39.png",
//   },
//   {
//     name: "Sanchi Plain Pouch Curd",
//     weight: "400 g",
//     price: 34,
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/f766a72d-a63e-4c51-9ced-80a07bcad4f3.png",
//   },
//   {
//     name: "Yolkers Classic White Eggs",
//     weight: "30 pcs",
//     price: 199,
//     oldPrice: 305,
//     off: "29% OFF",
//     img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,w=270/da/cms-assets/cms/product/876111fb-d06d-4025-a58f-922e6492476e.png",
//   },
// ];

const FruitsSlider = () => {
  const [products, setProducts] = useState([]);
  console.log(BASE_URL, "BASE_URL");
  // API call
  useEffect(() => {
    fetch(`${BASE_URL}/products/category/fruits-vegetables`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data, "fruits data");
        setProducts(data);
      });
  }, []);
  return (
    // <Box sx={{ width: "100%", py: 3 ,}}>
    //   {/* Header */}
    //   <Box
    //     sx={{
    //       display: "flex",
    //       justifyContent: "space-between",
    //       alignItems: "center",
    //       mb: 2,
    //     }}
    //   >
    //     <Typography variant="h6" fontWeight={700} sx={{fontSize:'1.5rem',px:1}}>
    //       Dairy, Bread & Eggs
    //     </Typography>

    //     <Typography
    //       sx={{
    //         color: "#0c831f",
    //         cursor: "pointer",
    //         fontWeight: 600,
    //       }}
    //     >
    //       see all
    //     </Typography>
    //   </Box>

    //   {/* Slider */}
    //   <Box
    //     sx={{
    //       display: "flex",
    //       overflowX: "auto",
    //       gap: 2,
    //       p: 1,
    //       "&::-webkit-scrollbar": { display: "none" },
    //     }}
    //   >
    //     {products.map((item, index) => (
    //       <Card
    //         key={index}
    //         sx={{
    //           minWidth: 160,
    //           maxWidth: 180,
    //           flex: "0 0 auto",
    //           borderRadius: 3,
    //           boxShadow: "0 1px 6px rgba(0,0,0,0.1)",
    //         }}
    //       >
    //         {/* Image */}
    //         <CardMedia
    //           component="img"
    //           image={item.img}
    //           alt={item.name}
    //           sx={{
    //             height: 120,
    //             objectFit: "contain",
    //             p: 1,
    //           }}
    //         />

    //         <CardContent sx={{ p: 1.5 }}>
    //           {/* ETA */}
    //           <Box
    //             sx={{
    //               display: "inline-block",
    //               bgcolor: "#f5f5f5",
    //               px: 1,
    //               py: "2px",
    //               borderRadius: 1,
    //               fontSize: 10,
    //               fontWeight: 700,
    //               mb: 1,
    //             }}
    //           >
    //             ⏱ 17 MINS
    //           </Box>

    //           {/* Title */}
    //           <Typography
    //             variant="body2"
    //             sx={{
    //               fontWeight: 600,
    //               fontSize: 13,
    //               height: 36,
    //               overflow: "hidden",
    //             }}
    //           >
    //             {item.name}
    //           </Typography>

    //           {/* Weight */}
    //           <Typography variant="caption" color="text.secondary">
    //             {item.weight}
    //           </Typography>

    //           {/* Price + Button */}
    //           <Box
    //             sx={{
    //               display: "flex",
    //               justifyContent: "space-between",
    //               alignItems: "center",
    //               mt: 1,
    //             }}
    //           >
    //             <Box>
    //               <Typography fontWeight={700} fontSize={13}>
    //                 ₹{item.price}
    //               </Typography>
    //               {item.oldPrice && (
    //                 <Typography
    //                   sx={{
    //                     fontSize: 11,
    //                     textDecoration: "line-through",
    //                     color: "gray",
    //                   }}
    //                 >
    //                   ₹{item.oldPrice}
    //                 </Typography>
    //               )}
    //             </Box>

    //             <Button
    //               variant="outlined"
    //               size="small"
    //               sx={{
    //                 borderColor: "#0c831f",
    //                 color: "#0c831f",
    //                 fontWeight: 700,
    //                 borderRadius: 2,
    //                 px: 2,
    //                 minWidth: "auto",
    //               }}
    //             >
    //               ADD
    //             </Button>
    //           </Box>
    //         </CardContent>
    //       </Card>
    //     ))}
    //   </Box>
    // </Box>
    <>
      <Slider title={"Dairy, Bread & Eggs"} products={products} />
    </>
  );
};

export default FruitsSlider;
