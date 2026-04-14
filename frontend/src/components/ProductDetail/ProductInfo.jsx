import React from "react";
import { Box, Breadcrumbs, Link, Typography, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { addToCart } from "../../features/cart/cartSlice";

const ProductInfo = ({ productDetails }) => {
  console.log(productDetails, "producrdaata");

  const dispatch = useDispatch();
  if (!productDetails) return null;

  const discount =
    productDetails.oldPrice && productDetails.price
      ? Math.round(
          ((productDetails.oldPrice - productDetails.price) /
            productDetails.oldPrice) *
            100,
        )
      : 0;

  return (
    <Box sx={{ p: { xs: 2, md: 0 } }}>
      {/* 🔹 Breadcrumb */}
      <Breadcrumbs
        sx={{ mb: 2, fontSize: 13, display: { xs: "none", md: "flex" } }}
      >
        <Link underline="hover" color="inherit" href="/">
          Home
        </Link>
        <Link
          underline="hover"
          color="inherit"
          href={`/category/${productDetails?.subCategory?.category?.categoryKey}`}
        >
          {productDetails?.subCategory?.category?.name}
        </Link>
        <Typography color="text.primary" fontSize={13}>
          {productDetails.name}
        </Typography>
      </Breadcrumbs>

      {/* 🔹 Main Section */}
      <Box
        sx={{
          display: { md: "flex", xs: "none", sm: "none" },
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 3,
        }}
      >
        {/* LEFT SIDE */}
        <Box sx={{}}>
          {/* Title */}
          <Typography fontWeight={700} fontSize={20} mb={1}>
            {productDetails.name}
          </Typography>

          {/* Weight */}
          <Typography color="text.secondary" mb={1}>
            {productDetails.weight}
          </Typography>

          {/* Price Row */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography fontWeight={700} fontSize={20}>
              ₹{productDetails.price}
            </Typography>

            {productDetails.oldPrice && (
              <Typography
                sx={{
                  textDecoration: "line-through",
                  color: "gray",
                  fontSize: 14,
                }}
              >
                ₹{productDetails.oldPrice}
              </Typography>
            )}

            {discount > 0 && (
              <Box
                sx={{
                  bgcolor: "#4f83cc",
                  color: "#fff",
                  px: 1,
                  py: "2px",
                  borderRadius: "4px",
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                {discount}% OFF
              </Box>
            )}
          </Box>

          {/* Tax */}
          <Typography fontSize={12} color="text.secondary" mt={0.5}>
            (Inclusive of all taxes)
          </Typography>
        </Box>

        {/* RIGHT SIDE BUTTON */}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
          }}
        >
          <button
            onClick={() => dispatch(addToCart(productDetails))}
            style={{
              backgroundColor: "#318616",
              padding: "8px 24px",
              fontWeight: 700,
              fontSize: "16px",
              borderRadius: "8px",
              border: "none",
              color: "#fff",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#2b7513")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#318616")}
          >
            Add to cart
          </button>
        </Box>
      </Box>

      {/* responsive */}

      <Box
        sx={{
          display: { xs: "block", md: "none" },
          position: "fixed",
          bottom: 0,
          left: 0,
          width: "100%",
          bgcolor: "#fff",
          boxShadow: "0 -2px 10px rgba(0,0,0,0.08)",
          px: { xs: 2, sm: 3, md: 6 },
          py: { xs: 1.2, sm: 1.5 },
          zIndex: 1000,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {/* LEFT SIDE */}
          <Box>
            {/* Weight */}
            <Typography fontSize={{ xs: 12, sm: 13 }} color="text.secondary">
              {productDetails.weight}
            </Typography>

            {/* Price Row */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: 0.5, sm: 1 },
                flexWrap: "wrap",
              }}
            >
              <Typography fontWeight={700} fontSize={{ xs: 16, sm: 18 }}>
                ₹{productDetails.price}
              </Typography>

              {productDetails.oldPrice && (
                <Typography
                  sx={{
                    textDecoration: "line-through",
                    color: "gray",
                    fontSize: { xs: 11, sm: 13 },
                  }}
                >
                  ₹{productDetails.oldPrice}
                </Typography>
              )}

              {discount > 0 && (
                <Box
                  sx={{
                    bgcolor: "#4f83cc",
                    color: "#fff",
                    px: 0.8,
                    py: "2px",
                    borderRadius: "4px",
                    fontSize: { xs: 10, sm: 11 },
                    fontWeight: 600,
                  }}
                >
                  {discount}% OFF
                </Box>
              )}
            </Box>

            {/* Tax */}
            <Typography fontSize={{ xs: 10, sm: 11 }} color="text.secondary">
              Inclusive of all taxes
            </Typography>
          </Box>

          {/* RIGHT BUTTON */}
          <Button
            variant="contained"
            fullWidth={false}
            sx={{
              bgcolor: "#318616",
              px: { xs: 2.5, sm: 4 },
              py: { xs: 0.8, sm: 1 },
              minWidth: { xs: "120px", sm: "150px" },
              textTransform: "none",
              fontWeight: 700,
              fontSize: { xs: 13, sm: 15 },
              borderRadius: 2,
              whiteSpace: "nowrap",
              "&:hover": {
                bgcolor: "#2b7513",
              },
            }}
          >
            Add to cart
          </Button>
        </Box>
      </Box>

      {/* 🔹 WHY SHOP SECTION */}
      <Box sx={{ mt: 5, display: { md: "block", xs: "none" } }}>
        <Typography
          fontWeight={700}
          fontSize={16}
          mb={2}
          sx={{ color: "#9c9c9c" }}
        >
          Why shop from blinkit?
        </Typography>

        {/* ITEM 1 */}
        <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
          <Box
            component="img"
            src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=90/assets/web/blinkit-promises/10_minute_delivery.png"
            sx={{ width: 50, height: 50 }}
          />
          <Box>
            <Typography fontWeight={600} fontSize={12}>
              Round The Clock Delivery
            </Typography>
            <Typography fontSize={12} color="text.secondary">
              Get items delivered to your doorstep from dark stores near you,
              whenever you need them.
            </Typography>
          </Box>
        </Box>

        {/* ITEM 2 */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
          <Box
            component="img"
            src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=90/assets/web/blinkit-promises/Best_Prices_Offers.png"
            sx={{ width: 50, height: 50 }}
          />
          <Box>
            <Typography fontWeight={600} fontSize={12}>
              Best Prices & Offers
            </Typography>
            <Typography fontSize={12} color="text.secondary">
              Best price destination with offers directly from the
              manufacturers.
            </Typography>
          </Box>
        </Box>

        {/* ITEM 3 */}
        <Box sx={{ display: "flex", gap: 2 }}>
          <Box
            component="img"
            src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=90/assets/web/blinkit-promises/Wide_Assortment.png"
            sx={{ width: 50, height: 50 }}
          />
          <Box>
            <Typography fontWeight={600} fontSize={12}>
              Wide Assortment
            </Typography>
            <Typography fontSize={12} color="text.secondary">
              Choose from 30,000+ products across food, personal care, household
              & other categories.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ProductInfo;
