import React from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Slider = ({ title, products }) => {
  console.log(products, "dl");
  const navigate=useNavigate()
  return (
    <Box sx={{ width: "100%", py: 3 }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h6" fontWeight={700}>
          {title}
        </Typography>

        <Typography
          sx={{
            color: "#0c831f",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          see all
        </Typography>
      </Box>

      {/* Slider */}
      <Box
        sx={{
          display: "flex",
          overflowX: "auto",
          gap: 2,
          p: 1,
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {products.map((item, index) => (
          <Card
          // onClick={()=>navigate(`/product/${item.id}`)}
          onClick={()=>navigate(`/productsdetail`)}
            key={index}
            sx={{
              minWidth: 160,
              maxWidth: 180,
              flex: "0 0 auto",
              cursor: "pointer",
              borderRadius: 3,
              boxShadow: "0 1px 6px rgba(0,0,0,0.1)",
              position: "relative",
            }}
          >
            {/* OFFER TAG */}
            {item.off && (
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  left: "1rem",
                  height: "20px",
                  width: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "#538CEE",
                  color: "#fff",
                  fontSize: 10,
                  fontWeight: 700,
                  p: 1,
                  borderBottomLeftRadius: 5,
                  borderBottomRightRadius: 5,
                  zIndex: 2,
                }}
              >
                {item.off}
              </Box>
            )}

            {/* Image */}
            <CardMedia
              component="img"
              image={item.img}
              alt={item.name}
              sx={{
                height: 120,
                objectFit: "contain",
                p: 1,
              }}
            />

            <CardContent sx={{ p: 1.5 }}>
              {/* ETA */}
              <Box
                sx={{
                  display: "inline-block",
                  bgcolor: "#f5f5f5",
                  px: 1,
                  py: "2px",
                  borderRadius: 1,
                  fontSize: 10,
                  fontWeight: 700,
                  mb: 1,
                }}
              >
                ⏱ 17 MINS
              </Box>

              {/* Title */}
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  fontSize: 13,
                  height: 36,
                  overflow: "hidden",
                }}
              >
                {item.name}
              </Typography>

              {/* Weight */}
              <Typography variant="caption" color="text.secondary">
                {item.weight}
              </Typography>

              {/* Price */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mt: 1,
                }}
              >
                <Box>
                  <Typography fontWeight={700} fontSize={13}>
                    ₹{item.price}
                  </Typography>

                  {item.oldPrice && (
                    <Typography
                      sx={{
                        fontSize: 11,
                        textDecoration: "line-through",
                        color: "gray",
                      }}
                    >
                      ₹{item.oldPrice}
                    </Typography>
                  )}
                </Box>

                <Button
                  variant="outlined"
                  size="small"
                  sx={{
                    borderColor: "#0c831f",
                    color: "#0c831f",
                    fontWeight: 700,
                    borderRadius: 2,
                    px: 2,
                    minWidth: "auto",
                  }}
                >
                  ADD
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Slider;
