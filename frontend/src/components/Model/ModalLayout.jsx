import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { TextField } from "@mui/material";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "35rem",
  height: "21rem",
  bgcolor: "background.paper",
  // border: "2px solid #000",
  borderRadius: "1rem",
  boxShadow: 24,
//   p: 3,
};

const ModalLayout = ({
  onClose = () => {},
  onBack,
  open = false,
  children,
}) => {
  return (
    <>
      <Modal
        open={open}
        onClose={onClose}
        // aria-labelledby="modal-modal-title"
        // aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <ArrowBackIcon
            onClick={onBack || onClose}
            sx={{
              cursor: "pointer",
              position: "absolute",
              top: "1rem",
              left: "1rem",
            }}
          />
          {children}
        </Box>
      </Modal>
    </>
  );
};

export default ModalLayout;
