import { Box, Drawer, Typography } from "@mui/material";
import CartContent from "../components/CartContent/CartContent";
import { useEffect, useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import { useDispatch } from "react-redux";
import { openLogin } from "../features/auth/authSlice";
const CartPage = ({ openCart: propOpen, setOpenCart: propSetOpen }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const { cartItems } = useSelector((state) => state.cart);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const isControlled = propOpen !== undefined;

  const [localOpen, setLocalOpen] = useState(!isControlled);

  const openCart = isControlled ? propOpen : localOpen;
  const setOpenCart = isControlled ? propSetOpen : setLocalOpen;

  // 📱 Mobile route → auto open
  //   useEffect(() => {
  //     if (!isControlled) {
  //       setLocalOpen(true);
  //     }
  //   }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <Drawer
      anchor={isMobile ? "bottom" : "right"}
      //   anchor={window.innerWidth <= 768 ? "bottom" : "right"}
      open={openCart}
      onClose={() => {
        setOpenCart(false);

        // 📱 Mobile → back to home
        if (!isControlled) {
          navigate("/");
        }
      }}
      //   open={openCart}
      //   onClose={() => setOpenCart(false)}
    >
      <Box
        sx={{
          width: isMobile ? "100%" : 400,
          height: isMobile ? "100vh" : "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between", // 🔥 IMPORTANT
        }}
      >
        {/* TOP CONTENT */}
        <Box sx={{ overflowY: "auto", flex: 1 }}>
          <CartContent setOpenCart={setOpenCart} />
        </Box>

        {/* 🔥 DESKTOP BOTTOM */}
        {/* {isMobile && ( */}
        {cartItems.length > 0 && (
          <Box
            sx={{
              p: 2,
              borderTop: "1px solid #eee",
              bgcolor: "#fff",
            }}
          >
            <Box
              sx={{
                bgcolor: "#1f8f2f",
                color: "#fff",
                borderRadius: 2,
                p: 1.2,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ display: "block" }}>
                <Typography sx={{ fontSize: "14px" }}>
                  ₹{totalPrice + 2}
                </Typography>
                <Typography
                  sx={{ textTransform: "uppercase", fontSize: "12px" }}
                >
                  total
                </Typography>
              </Box>
              <Typography
                onClick={() => {
                  dispatch(openLogin());
                  // setOpenCart(false);
                }}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                  cursor: "pointer",
                }}
              >
                Login to Proceed <ArrowRightIcon />
              </Typography>
            </Box>
          </Box>
        )}
        {/* )} */}
      </Box>
    </Drawer>
  );
};

export default CartPage;
