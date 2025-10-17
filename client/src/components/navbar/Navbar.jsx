import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate(); // 👈 for navigation

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    // { name: 'Login', path: '/user-login' },
    { name: 'Signup', path: '/user-register' },
  ];

  const handleNavigate = (path) => {
    navigate(path);
    handleClose(); // close mobile menu after navigation
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            TODO APP
          </Typography>

          {isMobile ? (
            <>
              <IconButton
                size="large"
                edge="start"
                color="inherit"
                aria-label="menu"
                onClick={handleMenu}
              >
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                {navLinks.map((link) => (
                  <MenuItem key={link.name} onClick={() => handleNavigate(link.path)}>
                    {link.name}
                  </MenuItem>
                ))}
              </Menu>
            </>
          ) : (
            navLinks.map((link) => (
              <Button
                key={link.name}
                color="inherit"
                onClick={() => handleNavigate(link.path)}
              >
                {link.name}
              </Button>
            ))
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
