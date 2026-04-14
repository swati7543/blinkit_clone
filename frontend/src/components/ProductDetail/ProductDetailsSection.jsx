import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
const ProductDetailsSection = ({ productDetails }) => {
  const [showMore, setShowMore] = useState(false);

  return (
    <Box
      sx={{
        borderTop: { md: "1px solid #e0e0e0", xs: "none", sm: "none" },
        pt: { md: 2, xs: 0, sm: 0 },
        mt: { md: 2, xs: 0, sm: 0 },
        maxWidth: "700px",
      }}
    >
      {/* Heading */}
      <Typography variant="h6" fontWeight={600}>
        Product Details
      </Typography>

      {/* Always visible content */}
      {/* <Box mb={1}>
        <Typography fontWeight={400}>Health Benefits</Typography>
        <Typography color="text.secondary">
          Enhances Skin & Hair Health
        </Typography>
      </Box> */}

      {/* Expandable Content */}
      {showMore && (
        <Box sx={{ color: "#444", fontSize: "12px", lineHeight: "22px" }}>
          <Typography fontWeight={400} mt={1} fontSize={14}>
            Description
          </Typography>
          <Typography fontSize={12}>
            {productDetails?.details?.description}
          </Typography>

          <Typography fontWeight={400} fontSize={14}>
            Unit
          </Typography>
          <Typography fontSize={12}>{productDetails?.weight}</Typography>

          <Typography fontWeight={400} fontSize={14}>
            Shelf Life
          </Typography>
          <Typography fontSize={12}>
            {productDetails?.details?.expiry}
          </Typography>

          <Typography fontWeight={400} fontSize={14}>
            Brand
          </Typography>
          <Typography fontSize={12}>
            {productDetails?.details?.brand}
          </Typography>
          <Typography fontWeight={400} fontSize={14}>
            Nutrition
          </Typography>
          <Typography fontSize={12}>
            {productDetails?.details?.nutrition}
          </Typography>
          <Typography fontWeight={400} fontSize={14}>
            Ingredients
          </Typography>
          <Typography fontSize={12}>
            {productDetails?.details?.ingredients}
          </Typography>

          <Typography fontWeight={400} fontSize={14}>
            Customer Care Details
          </Typography>
          <Typography fontSize={12}>Email: info@xsz.com</Typography>

          <Typography fontWeight={400} fontSize={14}>
            Country of Origin
          </Typography>
          <Typography fontSize={12}>India</Typography>

          <Typography fontWeight={400} fontSize={14}>
            Return Policy
          </Typography>
          <Typography fontSize={12}>
            The product is non-returnable. For damaged or incorrect items, you
            can request a replacement within 48 hours.
          </Typography>

          <Typography fontWeight={400} fontSize={14}>
            Seller
          </Typography>
          <Typography fontSize={12}>
            TOMATO HYPERPURE PRIVATE LIMITED <br />
            Bhopal 462001
          </Typography>

          <Typography fontWeight={400} fontSize={14}>
            Seller FSSAI
          </Typography>
          <Typography fontSize={12}>148582xxxxxxxx37</Typography>
        </Box>
      )}

      {/* Toggle Button */}
      <Box
        onClick={() => setShowMore(!showMore)}
        sx={{
          display: "flex",
          alignItems: "center",
          color: "green",
          fontWeight: 600,
          cursor: "pointer",
          mt: 1,
          width: "fit-content",
        }}
      >
        {showMore ? "View less details" : "View more details"}
        {showMore ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
      </Box>
    </Box>
  );
};

export default ProductDetailsSection;
