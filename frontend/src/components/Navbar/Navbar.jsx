import React, { useEffect, useState } from "react";
import "./navbar.css";
import SearchIcon from "@mui/icons-material/Search";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Divider from "@mui/material/Divider";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import LoginModal from "../Model/LoginModal";
import OtpModal from "../Model/OtpModal";
const suggestions = [
  "milk",
  "bread",
  "chips",
  "fruits",
  "vegetables",
  "cold drink",
  "eggs",
];
const Navbar = () => {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [open, setOpen] = React.useState(false);
  const [view, setView] = useState("login"); // login | otp
  const [mobile, setMobile] = useState("");

  const handleOpen = () => {
    setOpen(true);
    setView("login");
  };
  const onClose = () => setOpen(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % suggestions.length);
    }, 2000); // every 2 sec

    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <Box className="navbar">
        <Box
          onClick={() => navigate("/")}
          sx={{
            cursor: "pointer",
            width: "100px",
            height: "auto",
            display: { md: "flex", xs: "none", sm: "none" },
            alignItems: "center",
            textAlign: "right",
          }}
        >
          <Typography
            sx={{
              fontSize: "2.4rem",
              fontWeight: 900,
              fontFamily: "Arial, sans-serif",
              letterSpacing: "-3px",
              ml: 3,
            }}
          >
            <span style={{ color: "#f8cb46" }}>blink</span>
            <span style={{ color: "#54b226" }}>it</span>
          </Typography>
        </Box>

        <Divider
          orientation="vertical"
          flexItem
          sx={{
            display: { xs: "none", md: "block" },
            // mr: "1rem",
            ml: "4.5rem",
          }}
        />
        <div className="rightside">
          {/* Mobile Top Row (Delivery + Login) */}
          <Box className="mobile-top">
            <Box
              className="delivery"
              sx={{ cursor: "pointer", ":hover": { color: "#0c831f" } }}
            >
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: "1rem",
                  fontFamily: "Arial, sans-serif",
                }}
                color="initial"
              >
                Delivery in 16 minutes
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="body2" color="initial">
                  5C9C+MGV, F-Sector, Rajharsh
                </Typography>
                <ArrowDropDownIcon />
              </Box>
            </Box>
            <Box className="login_responsive">
              <button>
                <AccountCircleOutlinedIcon sx={{ fontSize: "2rem" }} />
              </button>
            </Box>
          </Box>

          {/* Desktop Delivery */}

          <Box
            sx={{
              cursor: "pointer",
              ":hover": { color: "#0c831f" },
              display: { xs: "none", md: "block" },
            }}
          >
            <Typography
              sx={{
                fontWeight: 900,
                fontSize: "1rem",
                fontFamily: "Arial, sans-serif",
              }}
              color="initial"
            >
              Delivery in 16 minutes
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Typography variant="body2" color="initial">
                5C9C+MGV, F-Sector, Rajharsh
              </Typography>
              <ArrowDropDownIcon />
            </Box>
          </Box>

          {/* Search */}
          <Box className="search">
            <SearchIcon className="search-icon" />
            <input
              // className="inputsearch"
              placeholder={`Search "${suggestions[index]}"`}
            />
          </Box>

          {/* Desktop Login */}
          <Box onClick={() => handleOpen()} className="login">
            <button>Login</button>
          </Box>

          {/* Cart */}
          <div className="cart">
            <ShoppingCartOutlinedIcon className="cart-icon" />
            <button disabled>My Cart</button>
          </div>
        </div>
      </Box>

      {/* <LoginModal onClose={onClose} open={open} /> */}
      {view === "login" && (
        <LoginModal
          open={open}
          onClose={onClose}
          goToOtp={() => setView("otp")}
          setMobile={setMobile} 
        />
      )}

      {view === "otp" && (
        <OtpModal
          open={open}
          onClose={onClose}
          goToLogin={() => setView("login")}
          mobile={mobile}
        />
      )}
    </>
  );
};

export default Navbar;
