import React from "react";
import { Box, Breadcrumbs, Link, Typography, Button } from "@mui/material";

const ProductInfo = () => {
  return (
    <Box sx={{ p: { xs: 2, md: 0 } }}>
      {/* 🔹 Breadcrumb */}
      <Breadcrumbs sx={{ mb: 2, fontSize: 13 }}>
        <Link underline="hover" color="inherit" href="/">
          Home
        </Link>
        <Link underline="hover" color="inherit" href="/">
          Fresh Vegetables
        </Link>
        <Typography color="text.primary" fontSize={13}>
          Onion (Pyaz)
        </Typography>
      </Breadcrumbs>

      {/* 🔹 Main Section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 3,
        }}
      >
        {/* LEFT SIDE */}
        <Box>
          {/* Title */}
          <Typography fontWeight={700} fontSize={20} mb={1}>
            Onion (Pyaz)
          </Typography>

          {/* Weight */}
          <Typography color="text.secondary" mb={1}>
            1 kg
          </Typography>

          {/* Price Row */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography fontWeight={700} fontSize={20}>
              ₹27
            </Typography>

            <Typography
              sx={{
                textDecoration: "line-through",
                color: "gray",
                fontSize: 14,
              }}
            >
              ₹35
            </Typography>

            {/* Discount Badge */}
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
              22% OFF
            </Box>
          </Box>

          {/* Tax */}
          <Typography fontSize={12} color="text.secondary" mt={0.5}>
            (Inclusive of all taxes)
          </Typography>
        </Box>

        {/* RIGHT SIDE BUTTON */}
        {/* <Box
          sx={{
            display: "flex",
            alignItems: "center",
          }}
        >
          <Button
            variant="contained"
            sx={{
              bgcolor: "#318616",
             
              px: 4,
              py: 1,
              textTransform:'none',
              fontWeight: 700,
              fontSize: 16,
              borderRadius: 2,
              "&:hover": {
                bgcolor: "#2b7513",
              },
            }}
          >
            Add to cart
          </Button>
        </Box> */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
          }}
        >
          <button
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

      {/* 🔹 WHY SHOP SECTION */}
      <Box sx={{ mt: 5 }}>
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
