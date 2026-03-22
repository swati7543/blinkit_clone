import React from "react";
import HeroSection from "../components/HeroSection/HeroSection";
import CategoryGrid from "../components/CategoryGrid/CategoryGrid";
import ProductSlider from "../components/ProductSlider/ProductSlider";
import Button from "@mui/material/Button";
import RollingProducts from "../components/ProductSlider/RollingProducts";
import SnacksSlider from "../components/ProductSlider/SnacksSlider";
import { Box } from "@mui/material";

const Home = () => {
  return (
    <>
      <Box sx={{p:2 ,mt:{md:'4.5rem'}}}>
        <Box sx={{display:{xs:"none",sm:'none',md:"block"}}}>
          <HeroSection />
        </Box>
          <CategoryGrid />
        <ProductSlider />
        <RollingProducts />
        <SnacksSlider />
      </Box>
    </>
  );
};

export default Home;
