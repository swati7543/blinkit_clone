import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { TextField } from "@mui/material";
import { useState } from "react";
import ModalLayout from "./ModalLayout";

const LoginModal = ({ onClose,open,goToOtp,setMobile  }) => {
  // const [mobile, setMobile] = useState("");
  const [input, setInput] = useState("");
  const isValid = input.length === 10;


  const handleChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setInput(value);
    setMobile(value);   // ✅ parent me bhej diya
  };
  return (
    <>
      <ModalLayout
        open={open}
        onClose={onClose}
        // aria-labelledby="modal-modal-title"
        // aria-describedby="modal-modal-description"
      >
        {/* <Box sx={style}> */}
        <Box sx={{ display: "flex", justifyContent: "center", mb: 2,mt:2 }}>
          <img
            src="https://cdn.grofers.com/layout-engine/2023-11/app_logo.svg"
            alt=""
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography
            variant="h6"
            component="h2"
            sx={{ fontSize: "1.5rem", fontWeight: 600, letterSpacing: 1 }}
          >
            India's last minute app
          </Typography>
          <Typography>Log in or Sign up.</Typography>
          <Box
            sx={{
              display: "flex",
              width: "18rem",
              height: "3rem",
              pl: 1,
              justifyContent: "left",
              alignItems: "center",
              border: "1px solid gray",
              borderRadius: 3,
              mt: 2,
            }}
          >
            <Box sx={{ fontWeight: 600 }}>+91</Box>
            <TextField
              value={input}
              onChange={handleChange}
              placeholder="Enter mobile number"
              type="tel"
              slotProps={{
                htmlInput: {
                  maxLength: 10,
                  inputMode: "numeric",
                  pattern: "[0-9]*",
                },
              }}
              sx={{
                flex: 1,

                "& .MuiOutlinedInput-root": {
                  height: "100%",
                  "& fieldset": {
                    border: "none",
                  },
                },
                "& input": {
                  padding: "10px",
                },
              }}
            />
          </Box>
          <Box>
            <Button
            onClick={goToOtp }
              sx={{
                display: "flex",
                width: "18rem",
                height: "3rem",
                bgcolor: isValid ? "#0c831f" : "#9c9c9c",
                justifyContent: "center",
                alignItems: "center",
                border: "1px solid gray",
                borderRadius: 3,
                mt: 2,
                textTransform: "none",
                "&:hover": {
                  bgcolor: isValid ? "#0a6e1a" : "#ccc",
                },
              }}
              variant="contained"
            >
              Continue
            </Button>
          </Box>
          <Typography
            variant="body1"
            color="initial"
            sx={{
              mt: 2,
              fontSize: "13px",
              color: "#8d8c8b",
              "& span": {
                textDecoration: "underline dotted",
                cursor: "pointer",
                color: "#8d8c8b",
                transition: "all 0.2s ease",
                "&:hover": {
                  textDecoration: "underline solid",
                },
              },
            }}
          >
            By continuing, you agree to our{" "}
            <span style={{}}>Terms of service</span> &{" "}
            <span>Privacy policy</span>
          </Typography>
        </Box>
        {/* </Box> */}
      </ModalLayout>
    </>
  );
};

export default LoginModal;
