import React, { useEffect, useState } from "react";
import "./CategoryGrid.css";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
const BASE_URL = import.meta.env.VITE_BASE_URL;
const IMG_URL = import.meta.env.VITE_IMG_URL;

// const categories = [
//   {
//     name: "Paan Corner",
//     img: "https://cdn.grofers.com/layout-engine/2022-12/paan-corner_web.png",
//   },
//   {
//     name: "Dairy, Bread & Eggs",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-2_10.png",
//   },
//   {
//     name: "Fruits & Vegetables",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-3_9.png",
//   },
//   {
//     name: "Paan Corner",
//     img: "https://cdn.grofers.com/layout-engine/2022-12/paan-corner_web.png",
//   },
//   {
//     name: "Dairy, Bread & Eggs",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-2_10.png",
//   },
//   {
//     name: "Fruits & Vegetables",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-3_9.png",
//   },
//   {
//     name: "Paan Corner",
//     img: "https://cdn.grofers.com/layout-engine/2022-12/paan-corner_web.png",
//   },
//   {
//     name: "Dairy, Bread & Eggs",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-2_10.png",
//   },
//   {
//     name: "Fruits & Vegetables",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-3_9.png",
//   },
//   {
//     name: "Paan Corner",
//     img: "https://cdn.grofers.com/layout-engine/2022-12/paan-corner_web.png",
//   },
//   {
//     name: "Dairy, Bread & Eggs",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-2_10.png",
//   },
//   {
//     name: "Fruits & Vegetables",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-3_9.png",
//   },
//   {
//     name: "Paan Corner",
//     img: "https://cdn.grofers.com/layout-engine/2022-12/paan-corner_web.png",
//   },
//   {
//     name: "Dairy, Bread & Eggs",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-2_10.png",
//   },
//   {
//     name: "Fruits & Vegetables",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-3_9.png",
//   },
//   {
//     name: "Cold Drinks & Juices",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-4_9.png",
//   },
//   {
//     name: "Snacks & Munchies",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-5_4.png",
//   },
//   {
//     name: "Breakfast & Instant Food",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-6_5.png",
//   },
//   {
//     name: "Sweet Tooth",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-7_3.png",
//   },
//   {
//     name: "Bakery & Biscuits",
//     img: "https://cdn.grofers.com/layout-engine/2022-11/Slice-8_4.png",
//   },
// ];

const CategoryGrid = () => {
  const navigate=useNavigate()
  const [category,setCatgory]=useState([])
  useEffect(() => {
      fetch(`${BASE_URL}/categories`)
        .then((res) => res.json())
        .then((data) => {
          console.log(data, "categorydatat");
          setCatgory(data);
        });
    }, []);
  return (
    <Box
      sx={{
        maxWidth: "1280px",
        mt: {xs: "6rem", sm: "6rem", md: 0},
        // px: 2,
        // py: 2,
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(4, 1fr)",   // mobile
          sm: "repeat(5, 1fr)",   // small tablet
          md: "repeat(8, 1fr)",   // tablet
          lg: "repeat(10, 1fr)",  // desktop
        },
        // gap: "22px 18px",
      }}
    >
      {category.map((item, index) => (
        <Box
        // onClick={()=>navigate(`/products/${item.id}`)}
        onClick={()=>navigate(`/category/${item.categoryKey}`)}
          key={index}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",   // 🔥 FIX
            cursor: "pointer",
          }}
        >
          {/* IMAGE BOX */}
          <Box
            sx={{
              width: "100%",
              // maxWidth: {
              //   xs: "100%",
              //   sm: "100%",
              //   md: "100%",
              // },
              // height: {
              //   xs: "100%",
              //   sm: "100%",
              //   md: "100%",
              // },
              // background: "#f7f8fa",
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              p: 1,
              transition: "0.2s",
              "&:hover": {
                transform: "scale(1.05)",
              },
            }}
          >
            <img
              src={`${IMG_URL}/${item.imageUrl}`}
              alt={item.name}
              style={{
                width: "100%",
                height: "100%",
                aspectRatio:'1/1',
                objectFit: "contain", // 🔥 IMPORTANT
              }}
            />
          </Box>

          {/* TITLE */}
          <Typography
            sx={{
              mt: 1,
              fontSize: {
                xs: "11px",
                sm: "12px",
                md: "13px",
              },
              fontWeight: 500,
              textAlign: "center",
              color: "#1c1c1c",
              lineHeight: 1.2,
              maxWidth: "90px",
            }}
          >
            {item.name}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

export default CategoryGrid;
