import { Button, Box, Typography, Paper } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import photo from "../assets/photo.jpeg";
import { TypeAnimation } from "react-type-animation";

const AboutMe = () => {
  return (
    <Box
      sx={{
        minHeight: "50vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #f3e7ff, #e0c3fc)",
        padding: 3,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          maxWidth: 750,
          width: "100%",
          textAlign: "center",
          padding: 5,
          borderRadius: 4,
        }}
      >
        {/* Profile Image */}
        <Box
          component="img"
          src={photo}
          alt="Syalima Sabu"
          sx={{
            width: 220,          // 🔥 Enlarged
            height: 250,
            borderRadius: "50%", // Perfect circle
            objectFit: "cover",
            boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
            mb: 3,
            transition: "0.4s",
            "&:hover": {
              transform: "scale(1.05)",
            },
          }}
        />

        {/* Name */}
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", color: "#6a1b9a", mb: 2 }}
        >
          Syalima Sabu
        </Typography> 
        <Typography>
          <TypeAnimation sequence={["MERN STACK DEVELOPER",2000]}/>

        </Typography>

        {/* Description */}
        <Typography sx={{ mb: 2, color: "#444", lineHeight: 1.8 }}>
          Hello! I am a <strong>MERN Stack Student</strong> passionate about
          building modern, responsive and user-friendly web applications.
        </Typography>

        <Typography sx={{ mb: 4, color: "#444", lineHeight: 1.8 }}>
          I have hands-on experience with <strong>React, Node.js, and MongoDB</strong> 
          and continuously work on improving my full-stack development skills.
        </Typography>

        {/* Buttons */}
        <Box>
          <Button
            component={Link}
            to="/skill"
            variant="contained"
            sx={{
              backgroundColor: "#7C83FD",
              px: 4,
              py: 1,
              mr: 2,
              borderRadius: 3,
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "#5a61d6",
              },
            }}
          >
            Skills
          </Button>

          <Button
            component={Link}
            to="/education"
            variant="contained"
            sx={{
              backgroundColor: "#7C83FD",
              px: 4,
              py: 1,
              mr: 2,
              borderRadius: 3,
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "#5a61d6",
              },
            }}
          >
            Education
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default AboutMe;