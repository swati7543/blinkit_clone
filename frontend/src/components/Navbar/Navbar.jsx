import React, { useEffect, useState } from "react";
import "./navbar.css";
import SearchIcon from "@mui/icons-material/Search";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Divider from "@mui/material/Divider";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import LoginModal from "../Model/LoginModal";
import OtpModal from "../Model/OtpModal";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch, useSelector } from "react-redux";
import CartPage from "../../pages/CartPage";
import { openLogin, closeLogin } from "../../features/auth/authSlice";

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
  const location = useLocation();

  // const isMobile = window.innerWidth <= 768;

  const [index, setIndex] = useState(0);

  // const [open, setOpen] = React.useState(false);

  const dispatch = useDispatch();
  const { isLoginOpen } = useSelector((state) => state.auth);

  const [view, setView] = useState("login"); // login | otp
  const [mobile, setMobile] = useState("");

  const [search, setSearch] = useState("");

  const [openCart, setOpenCart] = useState(false);

  const isSearchActive = location.pathname === "/search";

  const { cartItems } = useSelector((state) => state.cart);

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const isMobile = window.innerWidth <= 768;
  useEffect(() => {
    if (location.pathname !== "/search") return;

    const timer = setTimeout(() => {
      if (search.trim()) {
        navigate(`/search?q=${search}`);
      } else {
        navigate("/search");
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [search, location.pathname, navigate]);
  const handleOpen = () => {
    dispatch(openLogin());
    setView("login");
  };
  const onClose = () => dispatch(closeLogin());
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % suggestions.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleHomeClick = () => {
    setSearch("");
    navigate("/");
  };
  return (
    <>
      <Box className="navbar">
        <Box
          onClick={handleHomeClick}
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
          {!isSearchActive && (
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
          )}
          {/* Search */}
          <Box
            className="search"
            sx={{
              flex: 1,
              width: isSearchActive ? "100%" : "auto",
            }}
          >
            <SearchIcon className="search-icon" />
            <input
              // value={search}
              value={isSearchActive ? search : ""}
              onClick={() => {
                if (location.pathname !== "/search") {
                  setSearch("");
                }
                navigate("/search");
              }}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search "${suggestions[index]}"`}
              style={{
                flex: 1,
                padding: "10px",
                width: isSearchActive ? "100%" : "300px", // 🔥 dynamic width
                transition: "0.3s",
              }}
            />
            {isSearchActive && (
              <CloseIcon
                onClick={() => {
                  setSearch("");
                  navigate("/search");
                }}
                sx={{ cursor: "pointer" }}
              />
            )}
          </Box>

          {/* Desktop Login */}
          {!isSearchActive && (
            <Box onClick={() => handleOpen()} className="login">
              <button>Login</button>
            </Box>
          )}
          {/* Cart */}
          <Box
            onClick={() => {
              if (totalItems === 0) return;

              if (isMobile) {
                navigate("/cart"); // 📱 mobile
              } else {
                setOpenCart(true); // 💻 desktop
              }
            }}
            sx={{
              display: { md: "flex", xs: "none", sm: "none" },
              alignItems: "center",
              gap: 1,
              // px: 1,
              py: 1.5,
              borderRadius: "10px",
              cursor: totalItems > 0 ? "pointer" : "not-allowed",
              bgcolor: totalItems > 0 ? "#0c831f" : "#e5e5e5",
              color: totalItems > 0 ? "#fff" : "#9e9e9e",
              minWidth: "110px",
              justifyContent: "center",
              transition: "0.3s",
            }}
          >
            {/* ICON */}
            <ShoppingCartOutlinedIcon
              sx={{
                fontSize: 26,
                color: "inherit",
              }}
            />

            {/* TEXT */}
            {totalItems === 0 ? (
              <Typography fontWeight={600}>My Cart</Typography>
            ) : (
              <Box>
                <Typography fontSize={14} fontWeight={700} lineHeight={1}>
                  {totalItems} item{totalItems > 1 ? "s" : ""}
                </Typography>
                <Typography
                  fontSize={13}
                  fontWeight={600}
                  lineHeight={1}
                  mt={"2px"}
                >
                  ₹{totalPrice}
                </Typography>
              </Box>
            )}
          </Box>
        </div>
      </Box>

      {/* <LoginModal onClose={onClose} open={open} /> */}
      {view === "login" && (
        <LoginModal
          open={isLoginOpen}
          onClose={onClose}
          goToOtp={() => setView("otp")}
          setMobile={setMobile}
        />
      )}

      {view === "otp" && (
        <OtpModal
          open={isLoginOpen}
          onClose={onClose}
          goToLogin={() => setView("login")}
          mobile={mobile}
        />
      )}

      {/* Cart Drawer */}
      {/* {isMobile && totalItems > 0 && (
        <Box onClick={() => setOpenCart(true)}>
          {totalItems} items | ₹{totalPrice}
        </Box>
      )} */}
      {/* {openCart && <CartPage openCart={openCart} setOpenCart={setOpenCart} />} */}
      {!isMobile && openCart && (
        <CartPage
          openCart={openCart}
          setOpenCart={setOpenCart}
          // onLoginClick={handleOpen}
        />
      )}
    </>
  );
};

export default Navbar;
