import React from "react";
import { Box, Grid, Typography, Link } from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        background: "#f7f7f7",
        px: { xs: 2, md: 10 },
        py: 6,
        color: "#1f1f1f",
      }}
    >
      {/* TOP SECTION */}
      <Grid container spacing={6}>
        
        {/* LEFT */}
        <Grid item xs={12} md={4}>
          <Typography fontWeight={600} fontSize={18} mb={3}>
            Useful Links
          </Typography>

          <Grid container spacing={4}>
            {[
              ["Blog", "Privacy", "Terms", "FAQs", "Security", "Contact"],
              ["Partner", "Franchise", "Seller", "Warehouse", "Deliver", "Resources"],
              ["Recipes", "Bistro", "District", "Blinkit Ambulance"],
            ].map((col, i) => (
              <Grid item xs={4} key={i}>
                {col.map((item, index) => (
                  <Typography
                    key={index}
                    sx={{
                      fontSize: "14px",
                      color: "#6b6b6b",
                      mb: 1.5,
                      cursor: "pointer",
                      "&:hover": { color: "#000" },
                    }}
                  >
                    {item}
                  </Typography>
                ))}
              </Grid>
            ))}
          </Grid>
        </Grid>

        {/* RIGHT */}
        <Grid item xs={12} md={8}>
          <Box display="flex" alignItems="center" gap={1}>
            <Typography fontWeight={600} fontSize={18}>
              Categories
            </Typography>

            <Typography
              sx={{
                color: "#0c831f",
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              see all
            </Typography>
          </Box>

          {/* 👇 IMPORTANT FIX: GRID LIKE BLINKIT */}
          <Box
            mt={3}
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                sm: "repeat(3, 1fr)",
                md: "repeat(4, 1fr)",
              },
              gap: "12px 40px",
            }}
          >
            {[
              "Vegetables & Fruits","Dairy & Breakfast","Munchies",
              "Cold Drinks & Juices","Instant & Frozen Food","Tea, Coffee & Milk Drinks",
              "Bakery & Biscuits","Sweet Tooth","Atta, Rice & Dal",
              "Dry Fruits, Masala & Oil","Sauces & Spreads","Chicken, Meat & Fish",
              "Paan Corner","Organic & Premium","Baby Care",
              "Pharma & Wellness","Cleaning Essentials","Home Furnishing & Decor",
              "Personal Care","Pet Care","Beauty & Cosmetics",
              "Magazines","Kitchen & Dining","Fashion & Accessories",
              "Electronics & Electricals","Stationery Needs","Books",
              "Toys & Games","Print Store","E-Gift Cards","Rakhi Gifts"
            ].map((item, i) => (
              <Typography
                key={i}
                sx={{
                  fontSize: "14px",
                  color: "#6b6b6b",
                  cursor: "pointer",
                  "&:hover": { color: "#000" },
                }}
              >
                {item}
              </Typography>
            ))}
          </Box>
        </Grid>
      </Grid>

      {/* BOTTOM SECTION */}
      <Box
        mt={6}
        sx={{
          background: "#eeeeee",
          borderRadius: "10px",
          px: 4,
          py: 3,
        }}
      >
        <Grid
          container
          alignItems="center"
          justifyContent="space-between"
          spacing={2}
        >
          {/* LEFT */}
          <Grid item xs={12} md={4}>
            <Typography fontSize="13px" color="#6b6b6b">
              © Blink Commerce Private Limited, 2016-2026
            </Typography>
          </Grid>

          {/* CENTER */}
          <Grid item xs={12} md={4}>
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              gap={2}
            >
              <Typography fontSize="14px" fontWeight={500}>
                Download App
              </Typography>

              <img src="/appstore.png" width="100" />
              <img src="/playstore.png" width="100" />
            </Box>
          </Grid>

          {/* RIGHT */}
          <Grid item xs={12} md={4}>
            <Box display="flex" justifyContent="flex-end" gap={2}>
              {["F", "X", "I", "in", "@"].map((item, i) => (
                <Box
                  key={i}
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "#1f1f1f",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "14px",
                    cursor: "pointer",
                  }}
                >
                  {item}
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* DISCLAIMER */}
      <Typography
        mt={3}
        fontSize="12px"
        color="#777"
        lineHeight={1.6}
      >
        “Blinkit” is owned & managed by "Blink Commerce Private Limited" and is not related,
        linked or interconnected in whatsoever manner or nature, to “GROFFR.COM”.
      </Typography>
    </Box>
  );
};

export default Footer;