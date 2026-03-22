import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
const ProductDetailsSection = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <Box
      sx={{
        borderTop: "1px solid #e0e0e0",
        pt: 2,
        mt: 2,
        maxWidth: "700px",
      }}
    >
      {/* Heading */}
      <Typography variant="h6" fontWeight={600}>
        Product Details
      </Typography>

      {/* Always visible content */}
      <Box mb={1}>
        <Typography fontWeight={400}>Health Benefits</Typography>
        <Typography color="text.secondary">
          Enhances Skin & Hair Health
        </Typography>
      </Box>

      {/* Expandable Content */}
      {showMore && (
        <Box sx={{ color: "#444", fontSize: "12px", lineHeight: "22px" }}>
          <Typography fontWeight={400} mt={1} fontSize={14}>
            Description
          </Typography>
          <Typography fontSize={12}>
            Onion is a staple in India and are commonly chopped and used as an
            ingredient in various hearty warm dishes. They are versatile and can
            be baked, boiled, braised, grilled, fried, roasted, sautéed, or
            eaten raw in salads.
          </Typography>

          <Typography fontWeight={400}  fontSize={14}>
            Unit
          </Typography>
          <Typography fontSize={12}>1 kg</Typography>

          <Typography fontWeight={400} fontSize={14}>
            Shelf Life
          </Typography>
          <Typography fontSize={12}>3 days</Typography>

          <Typography fontWeight={400} fontSize={14}>
            Disclaimer
          </Typography>
          <Typography fontSize={12}>
            Every effort is made to maintain the accuracy of all information. However, actual product packaging and materials may contain more and/or different information. It is recommended not to solely rely on the information presented.
          </Typography>

          <Typography fontWeight={400} fontSize={14}>
            Customer Care Details
          </Typography>
          <Typography fontSize={12}>Email: info@blinkit.com</Typography>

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
            ZOMATO HYPERPURE PRIVATE LIMITED <br />
            Bhopal 462001
          </Typography>

          <Typography fontWeight={400} fontSize={14}>
            Seller FSSAI
          </Typography>
          <Typography fontSize={12}>10020064002537</Typography>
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
        {showMore ? (
          <ArrowDropUpIcon />
        ) : (
          <ArrowDropDownIcon />
        )}
      </Box>
    </Box>
  );
};

export default ProductDetailsSection;