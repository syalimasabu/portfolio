import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <Box sx={{ background: "linear-gradient(135deg, #ffe6f0, #ffc1e3)"}}>
      <AppBar 
        position="static"
        sx={{
          background: "linear-gradient(45deg, #6a1b9a, #9c27b0)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
        }}
      >
        <Toolbar>
          
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            
          </IconButton>

          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: 1,
              fontWeight: "bold",
              letterSpacing: 2,
            }}
          >
            PORTFOLIO
          </Typography>

          <Link to="/aboutme" style={{ textDecoration: "none" }}>
            <Button
              sx={{color:'white',
                mx: 1,
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.2)",
                },
              }}
            >
              About Me
            </Button>
          </Link>

          <Link to="/skill" style={{ textDecoration: "none" }}>
            <Button
              sx={{color:'white',
                mx: 1,
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.2)",
                },
              }}
            >
              Skills
            </Button>
          </Link>

     <Link to='/education'> <Button
            sx={{color:'white',
              mx: 1,
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.2)",
              },
            }}
          >
            Education
          </Button></Link> 

          <Link to='/contact'> <Button
            sx={{color:'white',
               mx: 1,
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.2)",
              },
            }}
          >
            Contact
          </Button></Link> 

        </Toolbar>
      </AppBar>
    </Box>
  );
};
export default Navbar

