import React, { useEffect } from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    IconButton,
    Box,
    Menu,
    MenuItem,
    Avatar,
    Tooltip,
    Button,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import LogoutIcon from "@mui/icons-material/Logout";
import ListAltIcon from "@mui/icons-material/ListAlt";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import { useNavigate } from "react-router-dom";
import Api from "../../apiconfig/Api";

const Dashboardnavbar = () => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const [user, setUser] = React.useState([]);
    const navigate = useNavigate();
    const token = localStorage.getItem("token");


    useEffect(() => {
        async function fetchUserdetails() {
            try {
                const response = await fetch(Api?.GET_PROFILE, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await response.json();
                setUser(data)
                console.log(data[0].id, "data");
            } catch (error) {
                console.log(error);

            }

        }

        fetchUserdetails()
    }, [])


    const handleProfileMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/user-login");
    };

    
    console.log(user, "userdetials")
    return (
        <AppBar
            position="sticky"
            sx={{
                background: "linear-gradient(90deg, #1976d2, #42a5f5)",
                boxShadow: 3,
                paddingX: 2,
            }}
        >
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                {/* Left: Logo / Title */}
                <Typography
                    variant="h6"
                    noWrap
                    component="div"
                    sx={{
                        fontWeight: 700,
                        cursor: "pointer",
                        letterSpacing: 0.5,
                        "&:hover": { color: "#e3f2fd" },
                    }}
                    onClick={() => navigate("/user-dashboard")}
                >
                    MyDashboard
                </Typography>

                {/* Center: Buttons */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        flexWrap: "wrap",
                    }}
                >
                    <Button
                        variant="contained"
                        startIcon={<ListAltIcon />}
                        sx={{
                            backgroundColor: "#64b5f6",
                            color: "#fff",
                            textTransform: "none",
                            fontWeight: 600,
                            "&:hover": {
                                backgroundColor: "#1e88e5",
                                transform: "scale(1.05)",
                                transition: "0.2s",
                            },
                        }}
                        onClick={() => navigate("/user-todo")}
                    >
                        TODO
                    </Button>

                    <Button
                        variant="contained"
                        startIcon={<ShoppingCartIcon />}
                        sx={{
                            backgroundColor: "#4caf50",
                            color: "#fff",
                            textTransform: "none",
                            fontWeight: 600,
                            "&:hover": {
                                backgroundColor: "#2e7d32",
                                transform: "scale(1.05)",
                                transition: "0.2s",
                            },
                        }}
                        onClick={() => navigate("/user-todolist")}
                    >
                        CART
                    </Button>

                    <Button
                        variant="contained"
                        startIcon={<AdminPanelSettingsIcon />}
                        sx={{
                            backgroundColor: "#ff7043",
                            color: "#fff",
                            textTransform: "none",
                            fontWeight: 600,
                            "&:hover": {
                                backgroundColor: "#d84315",
                                transform: "scale(1.05)",
                                transition: "0.2s",
                            },
                        }}
                        onClick={() => navigate("/admin-register")}
                    >
                        ADMIN
                    </Button>
                </Box>

                {/* Right: Profile and Logout */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Tooltip title="Profile Settings">
                        <IconButton onClick={handleProfileMenuOpen} color="inherit">
                            <Avatar sx={{ width: 34, height: 34, bgcolor: "#fff", color: "#1976d2", fontWeight: 600 }}>
                                S
                            </Avatar>
                        </IconButton>
                    </Tooltip>

                    <Tooltip title="Logout">
                        <IconButton color="inherit" onClick={handleLogout}>
                            <LogoutIcon />
                        </IconButton>
                    </Tooltip>
                </Box>

                {/* Profile dropdown */}
                <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                    PaperProps={{
                        sx: { mt: 1.5, minWidth: 150 },
                    }}
                >
                    <MenuItem
                        onClick={() => {
                            handleMenuClose();
                            navigate("/user-profile");
                        }}
                    >
                        Profile
                    </MenuItem>
                    <MenuItem
                        onClick={() => {
                            handleMenuClose();
                            handleLogout();
                        }}
                    >
                        Logout
                    </MenuItem>
                </Menu>
            </Toolbar>
        </AppBar>
    );
};

export default Dashboardnavbar;
