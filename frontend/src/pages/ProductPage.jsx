import { Box } from "@mui/material";
import React from "react";
import DailyEssentials from "../components/ProductCards/DailyEssentials";

const ProductPage = () => {
  return (
    <>
      <Box sx={{ marginTop:{md: "5.5rem",xs:'6.5rem',sm:'6.5rem'} }}>
        <DailyEssentials />
      </Box>
    </>
  );
};

export default ProductPage;
