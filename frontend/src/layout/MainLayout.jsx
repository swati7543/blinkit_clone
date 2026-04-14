import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./MainLayout.css";
import BottomBar from "../components/CartContent/BottomBar";
import { Box } from "@mui/material";

const MainLayout = ({ children }) => {
  return (
    <div className="layout">
      <nav className="layout-navbar">
        <Navbar />
      </nav>
      <div className="layout-content">
        <main className="layout-main">{children}</main>
      </div>
      <Box sx={{mt:5}}>
      <BottomBar />
      </Box>

      <footer className="layout-footer">
        <Footer />
      </footer>
    </div>
  );
};

export default MainLayout;
