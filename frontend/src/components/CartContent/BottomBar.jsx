import { Box, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
const BottomBar = () => {
  const navigate = useNavigate();

  const { cartItems } = useSelector((state) => state.cart);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const finalPrice = totalPrice + 2; // handling

  // ❌ Mobile nahi to kuch bhi render mat karo
  if (!isMobile || totalItems === 0) return null;

  return (
    <>
      {cartItems.length > 0 && (
        <Box
          onClick={() => navigate("/cart")}
          sx={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center", // 🔥 center for desktop
            p: 2,
            zIndex: 1000,
          }}
        >
          <Box
            sx={{
              width: {
                xs: "100%", // mobile full width
                sm: "100%",
                md: "500px", // 🔥 desktop fixed width
              },
              bgcolor: "#1f8f2f",
              color: "#fff",
              borderRadius: 2,
              p: 1,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 -2px 10px rgba(0,0,0,0.2)",
              cursor: "pointer",
            }}
          >
            <Box>
              <Typography fontWeight={700}>₹{finalPrice}</Typography>
              <Typography fontSize={12}>
                {totalItems} item{totalItems > 1 ? "s" : ""}
              </Typography>
            </Box>

            <Typography
              fontWeight={700}
              sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
            >
              View Cart <ArrowRightIcon />
            </Typography>
          </Box>
        </Box>
      )}
    </>
  );
};

export default BottomBar;
