import React from "react";
// import { Box, Typography, Button, CardMedia, CardContent } from "@mui/material";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";

const ProductLayout = ({ products = [], categories = [], title }) => {
  return (
    <>
      <Box
        sx={{
          width: "100%",
          border: "1px solid #e0e0e0",
          borderRadius: 2,
          position: "relative",
        }}
      >
        {/* top */}
        <Box sx={{ border: "1px solid #e0e0e0", p: 1 }}>
          <Typography variant="h6" fontWeight={600} sx={{fontSize:'14px'}}>
            {`${title} `}
          </Typography>
        </Box>
        {/* center */}
        <Box sx={{ display: "flex", height: "70vh" }}>
          <Box
            sx={{
              width: '5rem',
              height: "100%",
              border: "1px solid #e0e0e0",
              display: "flex",
              justifyContent: "flex-start",
              flexDirection: "column",
              p: 1,
              overflowY: "scroll",
              cursor: "pointer",
              position: "relative",
              //   "&::-webkit-scrollbar": { display: "none" }
            }}
          >
            {categories.map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center", // ✅ center horizontally
                  justifyContent: "center",
                  width: "100%",
                  mb: 2,
                }}
              >
                {/* Image Box */}
                <Box
                  sx={{
                    height: "50px",
                    width: "50px",
                    borderRadius: "8px",
                    background: "#f5f5f5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    component="img"
                    src={item.image}
                    sx={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain",
                    }}
                  />
                </Box>

                {/* Name */}
                <Typography
                  variant="caption"
                  sx={{
                    // mt: 1,
                    textAlign: "center",
                    fontWeight: "600",
                    fontSize: 10,
                    color: "#000",
                    // fontWeight: item.active ? "600" : "400",
                    // color: item.active ? "#000" : "#777",
                  }}
                >
                  {item.name}
                </Typography>

                {/* Active Indicator */}
                {/* {item.active && (
                  <Box
                    sx={{
                      position: "absolute",
                      right: 0,
                      height: "10%",
                      width: "4px",
                      background: "#54b226",
                      borderRadius: "4px",
                    }}
                  />
                )} */}
              </Box>
            ))}
          </Box>
          <Box
            sx={{
              width: "95%",
              height: "100%",
              p: 1,
              display: "flex",
              gap: 2,
              flexWrap: "wrap",
              overflowY: "scroll",
              
            }}
          >
            {products.map((item) => (
              <Card
                key={item.id}
                sx={{
                  minWidth: '183px',
                  maxWidth: 200,
                  cursor : 'pointer',
                  //   height: "18rem",
                  // flex: "0 0 auto",
                  borderRadius: 3,
                  border: "1px solid #e0e0e0",
                  boxShadow: "0 1px 6px rgba(0,0,0,0.1)",
                  position: "relative",
                }}
              >
                {/* OFFER TAG */}
                {/* {item.off && ( */}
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
                  {item.discount ? `${item.discount}% OFF` : ""}
                </Box>
                {/* )} */}

                {/* Image */}

                <CardMedia
                  component="img"
                  image={item.image}
                  alt={item.name}
                  sx={{
                    height: 160,
                    width: "100%",
                    objectFit: "contain",
                    // borderRadius: 4,
                  }}
                />
                {/* <img src={item.image} alt={item.name} style={{ height: 160,
                    width: "100%",objectFit:'contain',}}/> */}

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
                    {`⏱ ${item.time}`}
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
        {/* bottom */}
        <Box>
          <p>nsbjank</p>
        </Box>
      </Box>
    </>
  );
};

export default ProductLayout;









// import React from "react";
// // import { Box, Typography, Button, CardMedia, CardContent } from "@mui/material";
// import {
//   Box,
//   Typography,
//   Button,
//   Card,
//   CardContent,
//   CardMedia,
// } from "@mui/material";

// const ProductLayout = ({ products = [], categories = [], title }) => {
//   return (
//     <>
//       <Box
//         sx={{
//           width: "100%",

//           border: "1px solid #e0e0e0",
//           borderRadius: 2,
//           position: "relative",
//         }}
//       >
//         {/* top */}
//         <Box sx={{ border: "1px solid #e0e0e0", p: 1 }}>
//           <Typography variant="h6" fontWeight={600} sx={{ fontSize: "14px" }}>
//             {`${title} `}
//           </Typography>
//         </Box>
//         {/* center */}
//         <Box sx={{ display: "flex", height: "70vh" }}>
//           <Box
//             sx={{
//               width: "5rem",
//               height: "100%",
//               border: "1px solid #e0e0e0",
//               display: "flex",
//               justifyContent: "flex-start",
//               flexDirection: "column",
//               p: 1,
//               overflowY: "scroll",
//               cursor: "pointer",
//               position: "relative",
//               //   "&::-webkit-scrollbar": { display: "none" }
//             }}
//           >
//             {categories.map((item) => (
//               <Box
//                 key={item.id}
//                 sx={{
//                   display: "flex",
//                   flexDirection: "column",
//                   alignItems: "center", // ✅ center horizontally
//                   justifyContent: "center",
//                   width: "100%",
//                   mb: 2,
//                 }}
//               >
//                 {/* Image Box */}
//                 <Box
//                   sx={{
//                     height: "50px",
//                     width: "50px",
//                     borderRadius: "8px",
//                     background: "#f5f5f5",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     // overflow: "hidden",
//                   }}
//                 >
//                   <Box
//                     component="img"
//                     src={item.image}
//                     sx={{
//                       maxWidth: "100%",
//                       maxHeight: "100%",
//                       objectFit: "contain",
//                     }}
//                   />
//                 </Box>

//                 {/* Name */}
//                 <Typography
//                   variant="caption"
//                   sx={{
//                     // mt: 1,
//                     textAlign: "center",
//                     fontWeight: "600",
//                     fontSize: 10,
//                     color: "#000",
//                     // fontWeight: item.active ? "600" : "400",
//                     // color: item.active ? "#000" : "#777",
//                   }}
//                 >
//                   {item.name}
//                 </Typography>

//                 {/* Active Indicator */}
//                 {/* {item.active && (
//                   <Box
//                     sx={{
//                       position: "absolute",
//                       right: 0,
//                       height: "10%",
//                       width: "4px",
//                       background: "#54b226",
//                       borderRadius: "4px",
//                     }}
//                   />
//                 )} */}
//               </Box>
//             ))}
//           </Box>
//           <Box
//             sx={{
//               // width: "95%",
//               // height: "100%",
//               // p: 1,
//               // maxWidth: "1280px",
//               // display: "grid",
//               // gridTemplateColumns: {
//               //   xs: "repeat(2, 1fr)", // mobile
//               //   sm: "repeat(2, 1fr)", // small tablet
//               //   md: "repeat(6, 1fr)", // tablet
//               //   lg: "repeat(10, 1fr)", // desktop
//               // },
//               // justifyContent: "center",
//               // gap: { md: 1, xs: 2 },
//               // flexWrap: "wrap",
//               // overflowY: "scroll",

//               flex: 1,
//               p: 1,
//               height: "70vh",

//               display: "grid",
//               gridTemplateColumns: {
//                 xs: "repeat(2, 1fr)",
//                 sm: "repeat(2, 1fr)",
//                 md: "repeat(6, 1fr)",
//                 lg: "repeat(6, 1fr)",
//               },
//               gap: { md: 2, xs: 1, sm: 2 },
//               overflowY: "scroll",
//             }}
//           >
//             {products.map((item) => (
//               <Card
//                 key={item.id}
//                 sx={{
//                   width: "100%", // 🔥 important for grid
//                   height: { xs: "17rem", sm: "22rem", md: "19rem" },
//                   // height: "100%",
//                   cursor: "pointer",
//                   borderRadius: 3,
//                   border: "1px solid #e0e0e0",
//                   boxShadow: "0 1px 6px rgba(0,0,0,0.1)",
//                   position: "relative",

//                   display: "flex",
//                   flexDirection: "column",
//                   justifyContent: "space-between",
//                 }}
//               >
//                 {/* OFFER TAG */}
//                 {/* {item.off && ( */}
//                 <Box
//                   sx={{
//                     position: "absolute",
//                     top: 0,
//                     left: "1rem",
//                     height: "20px",
//                     width: "20px",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     bgcolor: "#538CEE",
//                     color: "#fff",
//                     fontSize: 10,
//                     fontWeight: 700,
//                     p: 1,
//                     borderBottomLeftRadius: 5,
//                     borderBottomRightRadius: 5,
//                     zIndex: 2,
//                   }}
//                 >
//                   {item.discount ? `${item.discount}% OFF` : ""}
//                 </Box>
//                 {/* )} */}

//                 {/* Image */}

//                 {/* <CardMedia
//                   component="img"
//                   image={item.image}
//                   alt={item.name}
//                   sx={{
//                     height: { xs: 110, sm: 200, md: 150 },
//                     width: "100%",
//                     objectFit: "contain",
//                   }}
//                 /> */}
//                 <Box
//                   sx={{
//                     height: { xs: 120, sm: 140 },
//                     width: "100%",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     // p: 1,
//                   }}
//                 >
//                   <Box
//                     component="img"
//                     src={item.image}
//                     alt={item.name}
//                     sx={{
//                       maxHeight: "100%",
//                       maxWidth: "100%",
//                       objectFit: "contain", // 🔥 important
//                     }}
//                   />
//                 </Box>

//                 <CardContent sx={{ p: { xs: 1, sm: 1.5 }, flexGrow: 1 }}>
//                   {/* ETA */}
//                   <Box
//                     sx={{
//                       display: "inline-block",
//                       bgcolor: "#f5f5f5",
//                       px: 1,
//                       py: "2px",
//                       borderRadius: 1,
//                       fontSize: 10,
//                       fontWeight: 700,
//                       mb: 1,
//                     }}
//                   >
//                     {`⏱ ${item.time}`}
//                   </Box>

//                   {/* Title */}
//                   <Typography
//                     variant="body2"
//                     sx={{
//                       fontWeight: 600,
//                       fontSize: 13,
//                       height: 36,
//                       overflow: "hidden",
//                     }}
//                   >
//                     {item.name}
//                   </Typography>

//                   {/* Weight */}
//                   <Typography variant="caption" color="text.secondary">
//                     {item.weight}
//                   </Typography>

//                   {/* Price */}
//                   <Box
//                     sx={{
//                       display: "flex",
//                       justifyContent: "space-between",
//                       alignItems: "center",
//                       mt: 1,
//                     }}
//                   >
//                     <Box>
//                       <Typography fontWeight={700} fontSize={13}>
//                         ₹{item.price}
//                       </Typography>

//                       {item.oldPrice && (
//                         <Typography
//                           sx={{
//                             fontSize: 11,
//                             textDecoration: "line-through",
//                             color: "gray",
//                           }}
//                         >
//                           ₹{item.oldPrice}
//                         </Typography>
//                       )}
//                     </Box>

//                     <Button
//                       variant="outlined"
//                       size="small"
//                       sx={{
//                         borderColor: "#0c831f",
//                         color: "#0c831f",
//                         fontWeight: 700,
//                         borderRadius: 2,
//                         px: 2,
//                         minWidth: "auto",
//                       }}
//                     >
//                       ADD
//                     </Button>
//                   </Box>
//                 </CardContent>
//               </Card>
//             ))}
//           </Box>
//         </Box>
//         {/* bottom */}
//         <Box>
//           <p>nsbjank</p>
//         </Box>
//       </Box>
//     </>
//   );
// };

// export default ProductLayout;
