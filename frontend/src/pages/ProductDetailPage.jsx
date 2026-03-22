import React from "react";
import ProductGallery from "../components/ProductDetail/ProductGallery";
import { Box, Divider } from "@mui/material";
import ProductInfo from "../components/ProductDetail/ProductInfo";

const ProductDetailPage = () => {
  return (
    <>
      <Box
        sx={{
          display: { md: "flex", xs: "column", sm: "column" },
          justifyContent: "center",
          alignItems: "flex-start",
          gap: 4,
          mt: { md: "5.5rem", xs: "6.2rem", sm: "6.2rem" },
          width: "100%",
        }}
      >
        {/* PRODUCT GALLERY */}
        <Box
          sx={{
            width: { md: "50%", xs: "100%", sm: "100%" },
            height: "100%",
            p: 5,
            boxSizing: "border-box",
            minWidth: 0,
          }}
        >
          <ProductGallery />
        </Box>
        <Divider orientation="vertical" flexItem />
        {/* PRODUCT INFO */}
        <Box
          sx={{
            p: 5,
            width: { md: "50%", xs: "100%", sm: "100%" },
            height: "100%",
            boxSizing: "border-box",
            minWidth: 0,
          }}
        >
          <ProductInfo />
        </Box>
      </Box>

      {/*   mobile view */}
      {/* <Box
        sx={{
          p: 2,
          width: "100%",
          height: "auto",
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          background: "#fff",
          borderTop: "1px solid #eee",
        }}
      >
        <ProductInfo />
      </Box> */}
    </>
  );
};

export default ProductDetailPage;
