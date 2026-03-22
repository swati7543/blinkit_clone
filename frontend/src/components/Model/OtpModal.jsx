import React, { useRef, useState } from "react";
import ModalLayout from "./ModalLayout";
import { Box, Typography } from "@mui/material";

const OtpModal = ({ open, onClose, goToLogin, mobile }) => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputs = useRef([]);

  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // auto focus next
    if (value && index < 3) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };
  return (
    <>
      <ModalLayout open={open} onClose={onClose} onBack={goToLogin}>
        <Box
          sx={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
          }}
        >
          {/* Header */}
          <Box
            sx={{
              height: "3rem",
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              borderBottom: "1px solid #e0e0e0",
              fontWeight: 600,
              fontSize: "1.1rem",
              boxShadow:1
            }}
          >
            OTP Verification
          </Box>

          {/* Content */}
          <Box
            sx={{
              mt: 4,
              textAlign: "center",
            }}
          >
            <Typography sx={{ color: "#666", fontSize: "14px" }}>
              We have sent a verification code to
            </Typography>

            <Typography
              sx={{
                fontWeight: 700,
                mt: 1,
                fontSize: "1.1rem",
              }}
            >
              +91-{mobile}
            </Typography>

            {/* OTP Boxes */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                gap: 2,
                mt: 4,
              }}
            >
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputs.current[index] = el)}
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  maxLength={1}
                  style={{
                    width: "55px",
                    height: "55px",
                    textAlign: "center",
                    fontSize: "20px",
                    borderRadius: "10px",
                    border: "1px solid #ccc",
                    outline: "none",
                  }}
                />
              ))}
            </Box>

            {/* Resend */}
            <Typography
              sx={{
                mt: 4,
                color: "#0c831f",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Resend Code
            </Typography>
          </Box>
        </Box>
      </ModalLayout>
    </>
  );
};

export default OtpModal;
