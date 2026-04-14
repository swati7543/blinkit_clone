import { Box, Typography } from "@mui/material";
import React from "react";

const ProductDesc = () => {
  return (
    <Box
      sx={{
        bgcolor: "#fff",
        p: 3,
        borderRadius: 2,
        lineHeight: 1.6,
      }}
    >
      {/* Title */}
      <Typography
        sx={{
          fontSize: "20px",
          fontWeight: 600,
          mb: 1,
        }}
      >
        Buy Fresh Vegetables Online
      </Typography>

      {/* Paragraph */}
      <Typography sx={{ fontSize: "14px", color: "#555", mb: 2 }}>
        Fresh vegetables are an important part of daily meals in every household.
        From simple home-cooked dishes to healthy snacks, vegetables add nutrition,
        taste, and variety to food. Buying fresh vegetables online makes it easy
        to get quality produce without visiting crowded markets.
      </Typography>

      <Typography sx={{ fontSize: "14px", color: "#555", mb: 3 }}>
        With online shopping, you can explore a wide range of vegetables including
        leafy greens, root vegetables, and seasonal items—all in one place. This
        helps save time and ensures you always have the right ingredients for your
        daily cooking needs.
      </Typography>

      {/* Section Heading */}
      <Typography
        sx={{
          fontSize: "16px",
          fontWeight: 600,
          mb: 1,
        }}
      >
        Why Fresh Vegetables Matter
      </Typography>

      <Typography sx={{ fontSize: "14px", color: "#555", mb: 3 }}>
        Vegetables are naturally rich in vitamins, minerals, and fibre. Including
        them in your daily diet helps maintain good health and supports overall
        wellbeing.
      </Typography>

      {/* Bullet Section */}
      <Typography
        sx={{
          fontSize: "16px",
          fontWeight: 600,
          mb: 1,
        }}
      >
        Types of Vegetables
      </Typography>

      <Box sx={{ pl: 2 }}>
        <Typography sx={{ fontSize: "14px", color: "#555", mb: 1 }}>
          • Daily essentials: Onion, potato, tomato
        </Typography>
        <Typography sx={{ fontSize: "14px", color: "#555", mb: 1 }}>
          • Leafy greens: Coriander, spinach, mint
        </Typography>
        <Typography sx={{ fontSize: "14px", color: "#555", mb: 1 }}>
          • Salad items: Cucumber, carrot, capsicum
        </Typography>
        <Typography sx={{ fontSize: "14px", color: "#555", mb: 2 }}>
          • Seasonal vegetables: Pumpkin, sweet corn
        </Typography>
      </Box>

      {/* Another Section */}
      <Typography
        sx={{
          fontSize: "16px",
          fontWeight: 600,
          mb: 1,
        }}
      >
        Storage Tips
      </Typography>

      <Typography sx={{ fontSize: "14px", color: "#555" }}>
        Store root vegetables in a dry place, keep leafy vegetables refrigerated,
        and wash vegetables only before use to maintain freshness and taste.
      </Typography>
    </Box>
  );
};

export default ProductDesc;