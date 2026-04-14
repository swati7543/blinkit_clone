import React from "react";
import { Box, Typography, Button, Card, CardContent } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ProductDesc from "./ProductDesc";
import { useDispatch } from "react-redux";
import { addToCart } from "../../features/cart/cartSlice";

const ProductLayout = ({
  products = [],
  categories = [],
  title = "",
  onCategoryClick,
  activeKey,
}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1280px",
        margin: "auto",
        border: "1px solid #eee",
        // borderRadius: 2,
        bgcolor: "#fff",

        mb:2,
        boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
      }}
    >
      {/* 🔝 HEADER */}
      <Box sx={{ borderBottom: "1px solid #eee", height: '2.2rem', display: "flex", alignItems: "center", px: 2 }}>
        <Typography sx={{ fontSize: 16, fontWeight: 700 }}>{title}</Typography>
      </Box>

      {/* 🔥 MAIN LAYOUT */}
      <Box sx={{ display: "flex", height: "75vh" }}>
        {/* 🟢 LEFT SIDEBAR */}
        <Box
          sx={{
            width: "85px",
            borderRight: "1px solid #eee",
            p: 1,
            overflowY: "auto",
            // bgcolor: "#fafafa",
          }}
        >
          {categories.map((item) => (
            <Box
              key={item.id}
              onClick={() => onCategoryClick(item.key)}
              sx={{
                mb: 2,
                textAlign: "center",
                cursor: "pointer",
                position: "relative",
              }}
            >
              {/* Active indicator */}
              {activeKey === item.key && (
                <Box
                  sx={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: "4px",
                    bgcolor: "#54b226",
                    borderRadius: 2,
                  }}
                />
              )}

              {/* Image */}
              <Box
                sx={{
                  height: 50,
                  width: 50,
                  mx: "auto",
                  borderRadius: 2,
                  bgcolor: "#fff",
                  border:
                    activeKey === item.key
                      ? "1px solid #54b226"
                      : "1px solid #eee",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Box
                  component="img"
                  src={item.image}
                  alt={item.name}
                  sx={{
                    maxHeight: "100%",
                    maxWidth: "100%",
                    objectFit: "contain",
                  }}
                />
              </Box>

              {/* Name */}
              <Typography
                sx={{
                  fontSize: 10,
                  fontWeight: activeKey === item.key ? 700 : 500,
                  mt: 0.5,
                  color: activeKey === item.key ? "#000" : "#555",
                }}
              >
                {item.name}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* 🟡 RIGHT PRODUCTS */}
        <Box
          sx={{
            flex: 1,
            p: 1,
            display: "flex",
            flexWrap: "wrap",
            width: "100%",
            height: "100%",
            // gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: 1,
            // justifyContent:'space-between',
            overflowY: "auto",
          }}
        >
          {products.map((item) => (
            <Box
              key={item.id}
              onClick={() => navigate(`/products/${item.id}`)}
              sx={{
                borderRadius: 2,
                cursor: "pointer",
                width: { md: "180px", xs: "48%", sm: "48%" },
                height: "290px",
                border: "1px solid #eee",
                boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                // p: 1,
                p: " 0 10px 1px 10px",

                position: "relative",
                transition: "0.2s",
                "&:hover": {
                  boxShadow: "0 3px 10px rgba(0,0,0,0.15)",
                },
              }}
            >
              {/* 🔵 Discount */}
              {item.discount > 0 && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 12,
                    bgcolor: "#2563eb",
                    color: "#fff",
                    fontSize: 10,
                    fontWeight: 700,
                    px: 1,
                    py: "2px",
                    borderBottomLeftRadius: 4,
                    borderBottomRightRadius: 4,
                  }}
                >
                  {item.discount}% OFF
                </Box>
              )}

              {/* 🖼 IMAGE */}
              <Box
                sx={{
                  height: 140,
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Box
                  component="img"
                  src={item.image}
                  alt={item.name}
                  sx={{
                    height: "100%",
                    width: "100%",
                    objectFit: "cover",
                    borderRadius: 2,
                  }}
                />
              </Box>

              {/* 📦 CONTENT */}
              <Box sx={{ p: 0.5 }}>
                {/* ⏱ TIME */}
                <Box
                  sx={{
                    bgcolor: "#f1f5f9",
                    px: 1,
                    py: "2px",
                    borderRadius: 1,
                    fontSize: 10,
                    fontWeight: 600,
                    display: "inline-block",
                    mb: 0.5,
                  }}
                >
                  ⏱ {item.time}
                </Box>

                {/* TITLE */}
                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: 600,
                    height: 40,
                    overflow: "hidden",
                  }}
                >
                  {item.name}
                </Typography>

                {/* WEIGHT */}
                <Typography fontSize={11} color="text.secondary">
                  {item.weight}
                </Typography>

                {/* PRICE */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mt: 1.5,
                  }}
                >
                  <Box>
                    <Typography fontSize={14} fontWeight={700}>
                      ₹{item.price}
                    </Typography>

                    {item.oldPrice && (
                      <Typography
                        sx={{
                          fontSize: 11,
                          textDecoration: "line-through",
                          color: "#888",
                        }}
                      >
                        ₹{item.oldPrice}
                      </Typography>
                    )}
                  </Box>

                  <Button
                  onClick={(e)=>{
                    e.stopPropagation()
                    dispatch(addToCart(item))
                    console.log("Adding to cart", item)
                    }
                  }
                    variant="outlined"
                    size="small"
                    sx={{
                      borderColor: "#0c831f",
                      color: "#0c831f",
                      fontWeight: 700,
                      borderRadius: 1.5,
                      px: 2.5,
                      height: "30px",
                      "&:hover": {
                        bgcolor: "#0c831f",
                        color: "#fff",
                      },
                    }}
                  >
                    ADD
                  </Button>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
{/* bottom desc */}
      <ProductDesc/>
    </Box>
  );
};

export default ProductLayout;
