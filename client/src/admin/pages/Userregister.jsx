import React, { useState, useEffect } from "react";
import {
    Box,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    CircularProgress,
} from "@mui/material";
import Dashboardnavbar from "../../user/dashboard/Dashboardnavbar";
import Api from "../../apiconfig/Api";

const Userregister = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const token = localStorage.getItem("token");

    // Fetch users from API
    const fetchUsers = async () => {
        if (!token) {
            setError("Unauthorized: Please login as admin to view this page.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await fetch(Api?.ADMIN_USERS, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            });

            // Handle unauthorized or failed response
            if (!response.ok) {
                if (response.status === 401 || response.status === 403) {
                    throw new Error("Access denied: Only admin can access this page.");
                } else {
                    throw new Error(`Error: ${response.statusText}`);
                }
            }

            const data = await response.json();

            // Validate data format
            if (!Array.isArray(data)) {
                throw new Error("Invalid response format from server.");
            }

            setUsers(data);
        } catch (error) {
            console.error("Error fetching users:", error);
            setError(error.message || "Failed to fetch user list.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <>
            <Dashboardnavbar />
            <Box sx={{ p: 4 }}>
                <Typography
                    variant="h5"
                    sx={{
                        mb: 3,
                        textAlign: "center",
                        fontWeight: 600,
                        color: "#007BB5",
                    }}
                >
                    Registered Users
                </Typography>

                {/* Loading State */}
                {loading && (
                    <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
                        <CircularProgress color="primary" />
                    </Box>
                )}

                {/* Error Message */}
                {error && (
                    <Typography
                        color="error"
                        sx={{ textAlign: "center", mt: 2, fontWeight: 500 }}
                    >
                        {error}
                    </Typography>
                )}

                {/* Table Display */}
                {!loading && !error && (
                    <TableContainer
                        component={Paper}
                        sx={{
                            maxWidth: 1000,
                            mx: "auto",
                            borderRadius: 3,
                            boxShadow: 3,
                            backgroundColor: "#f9fafb",
                        }}
                    >
                        <Table>
                            <TableHead>
                                <TableRow sx={{ backgroundColor: "#007BB5" }}>
                                    <TableCell sx={{ color: "white", fontWeight: 600 }}>
                                        S.No
                                    </TableCell>
                                    <TableCell sx={{ color: "white", fontWeight: 600 }}>
                                        Name
                                    </TableCell>
                                    <TableCell sx={{ color: "white", fontWeight: 600 }}>
                                        Email
                                    </TableCell>
                                    <TableCell sx={{ color: "white", fontWeight: 600 }}>
                                        Role
                                    </TableCell>
                                    <TableCell sx={{ color: "white", fontWeight: 600 }}>
                                        Date
                                    </TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {users && users.length > 0 ? (
                                    users.map((user, index) => (
                                        <TableRow
                                            key={user.id || index}
                                            sx={{
                                                "&:nth-of-type(odd)": {
                                                    backgroundColor: "#f1f1f1",
                                                },
                                                "&:hover": {
                                                    backgroundColor: "#e0f7fa",
                                                },
                                            }}
                                        >
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{user.name || "N/A"}</TableCell>
                                            <TableCell>{user.email || "N/A"}</TableCell>
                                            <TableCell>{user.role || "user"}</TableCell>
                                            <TableCell>
                                                {user.createdAt
                                                    ? new Date(user.createdAt).toLocaleDateString()
                                                    : "N/A"}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={5} align="center">
                                            No users found
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </Box>
        </>
    );
};

export default Userregister;
