import React, { useState } from "react";
import { Box } from "@mui/material";

const ImageZoom = ({ src }) => {
  const [showZoom, setShowZoom] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  //   const img = src || "https://images.unsplash.com/photo-1582281298055-e25b84a30b0b"; // tomato image

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();

    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setPosition({ x, y });
  };

  return (
    <Box display="flex" gap={3} >
      {/* LEFT IMAGE */}
      <Box
        sx={{ position: "relative" }}
        onMouseEnter={() => setShowZoom(true)}
        onMouseLeave={() => setShowZoom(false)}
        onMouseMove={handleMouseMove}
      >
        <Box sx={{ width:'100%', height: {md: "500px",sm:'100%', xs: "100%"} }}>
          <img
            src={src}
            alt="product"
            style={{
              borderRadius: "10px",
              width: "100%",
              height: "100%",
              objectFit: "contain",
              border: "1px solid #ddd",
            }}
          />
        </Box>

        {/* HOVER LENS */}
        {showZoom && (
          <Box
            sx={{
              position: "absolute",
              width: "100px",
              height: "100px",
              display:{md: "block",xs: "none",sm:"none"},
              background: "rgba(255,255,255,0.3)",
              border: "1px solid #ccc",
              top: `${position.y}%`,
              left: `${position.x}%`,
              transform: "translate(-50%, -50%)",
              pointerEvents: "none",
            }}
          />
        )}
      </Box>

      {/* RIGHT ZOOM VIEW */}
      <Box 
      sx={{height:'700px',display:{md: "block",xs: "none",sm:"none"},position: "absolute", right: "20px", overflow: "hidden",}}
      >
        {showZoom && (
          <Box
            sx={{
              width: "700px",
              height: "500px",
              position: "relative",
              right: "10px",
              border: "1px solid #ddd",
              backgroundImage: `url(${src})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "200%",
              backgroundPosition: `${position.x}% ${position.y}%`,
            }}
          />
        )}
      </Box>
    </Box>
  );
};

export default ImageZoom;
