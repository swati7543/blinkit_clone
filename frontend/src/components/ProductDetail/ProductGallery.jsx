import React, { useState } from "react";
import { Box } from "@mui/material";
import ImageZoom from "../ImageZoom/ImageZoom";
import ProductDetailsSection from "./ProductDetailsSection";

const ProductGallery = () => {
const images = [
  "https://images.unsplash.com/photo-1582281298055-e25b84a30b0b",
  "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
  "https://images.unsplash.com/photo-1615485290382-441e4d049cb5",
  "https://images.unsplash.com/photo-1592928306558-7c8c1c60b8fa",
];
  const [selectedImage, setSelectedImage] = useState(images[1]);

  return (
    <Box>
      
      {/* MAIN IMAGE */}
      <ImageZoom src={selectedImage} />


      {/* THUMBNAILS */}
      <Box sx={{width:'100%',display:{xs: "none", md: "flex"},gap:2 ,mt:2,justifyContent:'center'}}>
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            width="80"
            style={{
              cursor: "pointer",
              border:
                selectedImage === img
                  ? "2px solid green"
                  : "1px solid #ccc",
              borderRadius: "6px",
            }}
            onClick={() => setSelectedImage(img)} // hover change
          />
        ))}
      </Box>

      <ProductDetailsSection/>
    </Box>
  );
};

export default ProductGallery;