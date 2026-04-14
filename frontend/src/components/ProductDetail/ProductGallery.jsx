import React, { useState } from "react";
import { Box } from "@mui/material";
import ImageZoom from "../ImageZoom/ImageZoom";
import ProductDetailsSection from "./ProductDetailsSection";
const VITE_IMG_URL = import.meta.env.VITE_IMG_URL;

const ProductGallery = ({ productDetails }) => {
  // const images = [
  //   "https://images.unsplash.com/photo-1582281298055-e25b84a30b0b",
  //   "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
  //   "https://images.unsplash.com/photo-1615485290382-441e4d049cb5",
  //   "https://images.unsplash.com/photo-1592928306558-7c8c1c60b8fa",
  // ];
  // const [selectedImage, setSelectedImage] = useState(images[1]);
  const [selectedImage, setSelectedImage] = useState("");
  const images = productDetails?.images || [];

  if (!selectedImage && images.length > 0) {
    setSelectedImage(images[0]);
  }
  return (
    <Box>
      {/* MAIN IMAGE */}
      <ImageZoom src={`${VITE_IMG_URL}/${selectedImage}`} />

      {/* THUMBNAILS */}
      <Box
        sx={{
          width: "100%",
          display: { xs: "none", md: "flex" },
          gap: 2,
          mt: 2,
          justifyContent: "center",
        }}
      >
        {productDetails?.images?.map((img, index) => (
          <img
            key={index}
            src={`${VITE_IMG_URL}/${img}`}
            width="80"
            style={{
              cursor: "pointer",
              border:
                selectedImage === img ? "2px solid green" : "1px solid #ccc",
              borderRadius: "6px",
              objectFit: "cover",
            }}
            onClick={() => setSelectedImage(img)} // hover change
          />
        ))}
      </Box>
      <Box sx={{ display: { xs: "none", md: "block" }, px: 2 }}>
        <ProductDetailsSection productDetails={productDetails} />
      </Box>
      {/* <ProductDetailsSection productDetails={productDetails}/> */}
    </Box>
  );
};

export default ProductGallery;
