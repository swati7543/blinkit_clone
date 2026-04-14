import React from "react";
import HeroSection from "../components/HeroSection/HeroSection";
import CategoryGrid from "../components/CategoryGrid/CategoryGrid";
import SnacksSlider from "../components/ProductSlider/SnacksSlider";
import { Box } from "@mui/material";
import FruitsSlider from "../components/ProductSlider/FruitsSlider";
import DairySlider from "../components/ProductSlider/DairySlider";

const Home = () => {
  return (
    <>
      <Box sx={{p:2 ,mt:{md:'4.5rem'}}}>
        <Box sx={{display:{xs:"none",sm:'none',md:"block"}}}>
          <HeroSection />
        </Box>
          <CategoryGrid />
        <FruitsSlider />
        <DairySlider />
        <SnacksSlider />
      </Box>
    </>
  );
};

export default Home;
