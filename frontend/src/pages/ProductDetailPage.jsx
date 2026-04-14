import React, { useEffect, useState } from "react";
import ProductGallery from "../components/ProductDetail/ProductGallery";
import { Box, CircularProgress, Divider, Typography } from "@mui/material";
import ProductInfo from "../components/ProductDetail/ProductInfo";
import { useParams } from "react-router-dom";
import ProductDetailsSection from "../components/ProductDetail/ProductDetailsSection";

const ProductDetailPage = () => {
  const { id } = useParams();
  const [productDetails, setProductDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch(`http://localhost:8080/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProductDetails(data);
        setLoading(false);
      });
  }, [id]);

  // ✅ loader
  if (loading) {
    return (
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }
  if (!productDetails) return <h2>No Product Found</h2>;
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
            p: { md: 5, xs: 0, sm: 0 },
            boxSizing: "border-box",
            minWidth: 0,
          }}
        >
          <ProductGallery productDetails={productDetails} />
        </Box>
        {/* 🔥 MOBILE CARD */}
        <Box
          sx={{
            display: { xs: "block", md: "none" },
            mt: "-40px",
            position: "relative",
           
            borderTopLeftRadius: "16px",
            borderTopRightRadius: "16px",
            px: 2,
            pt: 2,
            pb: 2,
            boxShadow: "0 -2px 10px rgba(0,0,0,0.05)",
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              bgcolor: "#fff",
              px: 1,
              py: "10px",
              borderRadius: "8px",
              fontSize: 12,
              fontWeight: 600,
              mb: 1,
            }}
          >
            ⏱ 25 MINS
          </Box>

          <Typography fontWeight={700} fontSize={18}>
            {productDetails.name}
          </Typography>

          <Typography
            sx={{
              color: "#318616",
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
              mt: 1,
            }}
          >
            <ProductDetailsSection />
          </Typography>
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
          <ProductInfo productDetails={productDetails} />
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
