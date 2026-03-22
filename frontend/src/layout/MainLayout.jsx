import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./MainLayout.css";

const MainLayout = ({ children }) => {
  return (
    <div className="layout">
      <nav className="layout-navbar">
        <Navbar />
      </nav>
      <div className="layout-content">
        <main className="layout-main">{children}</main>
      </div>

      <footer className="layout-footer">
        <Footer />
      </footer>
    </div>
  );
};

export default MainLayout;
