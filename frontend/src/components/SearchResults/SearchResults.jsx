import { Box, Button, Typography } from "@mui/material";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../../features/cart/cartSlice";

const IMG_URL = import.meta.env.VITE_IMG_URL;

const SearchResults = ({ products }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(2, 1fr)",
          sm: "repeat(3, 1fr)",
          md: "repeat(4, 1fr)",
          lg: "repeat(6, 1fr)",
        },
        gap: 2,
        p: " 0 10px 1px 10px",
      }}
    >
      {products.map((item) => (
        <Box
          key={item.id}
          onClick={() => navigate(`/products/${item.id}`)}
          sx={{
            bgcolor: "#fff",
            borderRadius: 2,
            cursor: "pointer",
            p: " 0 10px 1px 10px",
            // p: 1,
            border: "1px solid #eee",
            transition: "0.3s",
            "&:hover": {
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            },
          }}
        >
          {/* Image */}
          <Box
            sx={{
              width: "100%",
              height: { md: 120, xs: "100px", sm: "100px" },
              // display: "flex",
              // alignItems: "flex-start",
              // justifyContent: "center",
              // mb: 1,
            }}
          >
            <img
              src={
                item?.images?.length > 0
                  ? `${IMG_URL}/${item.images[0]}`
                  : "/fallback.png"
              }
              alt={item.name}
              style={{ height: "100%", width: "100%", objectFit: "cover" }}
            />
          </Box>

          {/* Content */}
          <Box>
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
              ⏱ 10mins
              {/* {item.time} */}
            </Box>

            {/* TITLE */}
            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              {item.name}
            </Typography>

            {/* WEIGHT */}
            <Typography fontSize={11} color="text.secondary">
              {item.weight}
            </Typography>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mt: 1.5,
                pb: 1,
              }}
            >
              <Box>
                {/* <Typography
                fontSize="14px"
                fontWeight={600}
                noWrap
                title={item.name}
              >
                {item.name}
              </Typography>

              <Typography fontSize="12px" color="#777" sx={{ mb: 0.5 }}>
                {item.weight}
              </Typography> */}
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
                )}{" "}
              </Box>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch(addToCart(item));
                }}
                variant="outlined"
                size="small"
                sx={{
                  alignSelf: "flex-end",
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
  );
};

export default SearchResults;
