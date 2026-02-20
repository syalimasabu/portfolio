import React from "react";
import { Card, CardContent, Typography, Grid } from "@mui/material";

const Skill = () => {
  return (
    <div
      style={{
        padding: "60px 20px",
        background: "linear-gradient(135deg, #f3e7ff, #e0c3fc)",
        minHeight: "100vh",
        textAlign: "center",
      }}
    >
      <Typography
        variant="h4"
        sx={{ mb: 5, fontWeight: "bold", color: "#6a1b9a" }}
      >
        My Technical Skills
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        
        {/* Frontend Card */}
        <Grid item xs={12} md={5}>
          <Card
            sx={{
              padding: 3,
              borderRadius: 4,
              boxShadow: 5,
              transition: "0.3s",
              "&:hover": { transform: "scale(1.05)" },
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                sx={{ mb: 2, color: "#7C83FD", fontWeight: "bold" }}
              >
                Frontend Development
              </Typography>

              <Typography>✔ HTML – Structured web pages</Typography>
              <Typography>✔ CSS – Responsive UI design</Typography>
              <Typography>✔ JavaScript – Dynamic behavior</Typography>
              <Typography>✔ React.js – SPA & reusable components</Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Backend Card */}
        <Grid item xs={12} md={5}>
          <Card
            sx={{
              padding: 3,
              borderRadius: 4,
              boxShadow: 5,
              transition: "0.3s",
              "&:hover": { transform: "scale(1.05)" },
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                sx={{ mb: 2, color: "#7C83FD", fontWeight: "bold" }}
              >
                Backend Development
              </Typography>

              <Typography>✔ Node.js – Server-side development</Typography>
              <Typography>✔ Express.js – RESTful APIs</Typography>
              <Typography>✔ MongoDB – NoSQL database management</Typography>
              <Typography>✔ API Testing</Typography>
            </CardContent>
          </Card>
        </Grid>

      </Grid>
    </div>
  );
};

export default Skill;