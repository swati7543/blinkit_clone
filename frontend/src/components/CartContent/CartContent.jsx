// import { Box, Typography } from "@mui/material";
// import { useSelector } from "react-redux";

// const CartContent = () => {
//   const { cartItems } = useSelector((state) => state.cart);

//   const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
//   const totalPrice = cartItems.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0,
//   );

//   return (
//     <Box>
//       <Typography variant="h6">Your Cart</Typography>

//       {totalItems === 0 ? (
//         <Typography fontWeight={600}>My Cart</Typography>
//       ) : (
//         <Box>
//           <Typography fontSize={14} fontWeight={700} lineHeight={1}>
//             {totalItems} item{totalItems > 1 ? "s" : ""}
//           </Typography>
//           <Typography fontSize={13} fontWeight={600} lineHeight={1} mt={"2px"}>
//             ₹{totalPrice}
//           </Typography>
//         </Box>
//       )}
//     </Box>
//   );
// };

// export default CartContent;
import { Box, Typography, Button, IconButton, Divider } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

import {
  increaseQty,
  decreaseQty,
  removeFromCart,
} from "../../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
const IMG_URL = import.meta.env.VITE_IMG_URL;

const CartContent = ({ setOpenCart }) => {
  const navigate = useNavigate();
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const totalItems = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  const totalMrp = cartItems.reduce(
    (acc, item) => acc + (item.oldPrice || item.price) * item.quantity,
    0,
  );

  const savings = totalMrp - totalPrice;

  useEffect(() => {
    if (cartItems.length === 0) {
      setTimeout(() => {
        setOpenCart(false);
      }, 500); // 👈 drawer close
    }
  }, [cartItems, setOpenCart]);
  return (
    <>
      <Box sx={{ bgcolor: "#f5f5f5", minHeight: "100vh", pb: "1px" }}>
        {/* HEADER */}
        <Box
          sx={{
            display: "flex",
            top: 0,
            left: 0,
            right: 0,
            position: "sticky",
            zIndex: 100,
            alignItems: "center",
            justifyContent: "space-between",
            p: 2,
            bgcolor: "#fff",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ArrowBackIcon
              onClick={() => {
                navigate("/");
                setOpenCart(false);
              }}
              sx={{ cursor: "pointer" }}
            />
            <Typography fontWeight={700}>My Cart</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ShoppingCartOutlinedIcon sx={{ fontSize: 20 }} />
            <Typography fontWeight={600}>Share</Typography>
          </Box>
        </Box>

        {/* SAVINGS */}
        <Box
          sx={{
            m: 2,
            p: 1.5,
            borderRadius: 2,
            bgcolor: "#dbe7ff",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Typography fontWeight={600}>Your total savings</Typography>
          <Typography fontWeight={700}>₹{savings}</Typography>
        </Box>

        {/* DELIVERY BOX */}
        <Box
          sx={{
            m: 2,
            p: 2,
            borderRadius: 3,
            bgcolor: "#fff",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box>
              <img
                src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=180/assets/eta-icons/30-mins-filled.png"
                alt="img"
                style={{ width: 50, height: 50 }}
              />
            </Box>
            <Box>
              <Typography fontWeight={700}>Delivery in 8 minutes</Typography>
              <Typography fontSize={13} color="text.secondary" mb={2}>
                Shipment of {totalItems} items
              </Typography>
            </Box>
          </Box>

          {/* ITEMS */}
          {cartItems.map((item) => (
            <Box
              key={item.id}
              sx={{
                display: "flex",
                gap: 2,
                mb: 2,
                alignItems: "center",
              }}
            >
              {/* IMAGE */}
              <Box
                component="img"
                src={
                  item.images?.[0] ? `${IMG_URL}/${item.images[0]}` : item.image
                }
                sx={{ width: 60, height: 60, objectFit: "contain" }}
              />

              {/* INFO */}
              <Box sx={{ flex: 1 }}>
                <Typography fontSize={14} fontWeight={600}>
                  {item.name}
                </Typography>
                <Typography fontSize={12} color="text.secondary">
                  {item.weight}
                </Typography>

                <Box sx={{ display: "flex", gap: 1 }}>
                  <Typography fontWeight={700}>₹{item.price}</Typography>

                  {item.oldPrice && (
                    <Typography
                      sx={{
                        textDecoration: "line-through",
                        fontSize: 12,
                        color: "gray",
                      }}
                    >
                      ₹{item.oldPrice}
                    </Typography>
                  )}
                </Box>
              </Box>

              {/* QTY BUTTON */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  bgcolor: "#1f8f2f",
                  borderRadius: 2,
                  px: 1,
                }}
              >
                <IconButton
                  size="small"
                  // onClick={() => dispatch(decreaseQty(item.id))}
                  onClick={() => {
                    if (item.quantity === 1) {
                      dispatch(removeFromCart(item.id));
                    } else {
                      dispatch(decreaseQty(item.id));
                    }
                  }}
                  sx={{ color: "#fff" }}
                >
                  -
                </IconButton>

                <Typography color="#fff">{item.quantity}</Typography>

                <IconButton
                  size="small"
                  onClick={() => dispatch(increaseQty(item.id))}
                  sx={{ color: "#fff" }}
                >
                  +
                </IconButton>
              </Box>
            </Box>
          ))}
        </Box>

        {/* BILL DETAILS */}
        <Box
          sx={{
            m: 2,
            p: 2,
            borderRadius: 3,
            bgcolor: "#fff",
          }}
        >
          <Typography fontWeight={700} mb={1}>
            Bill details
          </Typography>

          <Box display="flex" justifyContent="space-between">
            <Typography>Items total</Typography>
            <Typography>
              ₹{totalMrp} ₹{totalPrice}
            </Typography>
          </Box>

          <Box display="flex" justifyContent="space-between">
            <Typography>Delivery charge</Typography>
            <Typography color="green">FREE</Typography>
          </Box>

          <Box display="flex" justifyContent="space-between">
            <Typography>Handling charge</Typography>
            <Typography>₹2</Typography>
          </Box>

          <Divider sx={{ my: 1 }} />

          <Box display="flex" justifyContent="space-between">
            <Typography fontWeight={700}>Grand total</Typography>
            <Typography fontWeight={700}>₹{totalPrice + 2}</Typography>
          </Box>
        </Box>
        {/* CANCELLATION POLICY */}
        <Box
          sx={{
            m: 2,
            p: 2,
            borderRadius: 3,
            bgcolor: "#fff",
          }}
        >
          <Typography fontWeight={700} mb={1}>
            Cancellation Policy
          </Typography>

          <Typography fontSize={12}>
            Orders cannot be cancelled once packed for delivery. In case of
            unexpected delays, a refund will be provided, if applicable.
          </Typography>
        </Box>

        {/* BOTTOM BAR */}
        {/* <Box
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: "#fff",
          p: 2,
          boxShadow: "0 -2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <Box
          sx={{
            bgcolor: "#1f8f2f",
            color: "#fff",
            borderRadius: 2,
            p: 1.5,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box>
            <Typography fontWeight={700}>₹{totalPrice + 2}</Typography>
            <Typography fontSize={12}>TOTAL</Typography>
          </Box>

          <Typography fontWeight={700}>Login to Proceed →</Typography>
        </Box>
      </Box> */}
      </Box>
    </>
  );
};

export default CartContent;
