import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <AppBar
      position="sticky"
      sx={{
        background: "linear-gradient(45deg, #6a1b9a, #9c27b0)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
      }}
    >
      <Toolbar sx={{ maxWidth: "1200px", width: "100%", mx: "auto" }}>
        
        {/* Logo / Title */}
        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            fontWeight: "bold",
            letterSpacing: 2,
            cursor: "pointer",
          }}
        >
          PORTFOLIO
        </Typography>

        {/* Navigation Buttons */}
        <Button
          component={Link}
          to="/aboutme"
          sx={navButtonStyle}
        >
          About Me
        </Button>



        <Button
          component={Link}
          to="/contact"
          sx={navButtonStyle}
        >
          Contact
        </Button>
      </Toolbar>
    </AppBar>
  );
};

const navButtonStyle = {
  color: "white",
  mx: 1,
  fontWeight: 500,
  position: "relative",
  "&:hover": {
    backgroundColor: "rgba(255,255,255,0.15)",
  },
};

export default Navbar;


