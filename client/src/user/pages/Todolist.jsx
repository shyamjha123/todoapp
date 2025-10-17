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
  Alert,
  Button,
} from "@mui/material";
import Dashboardnavbar from "../../user/dashboard/Dashboardnavbar";
import Api from "../../apiconfig/Api";

const Todolist = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  // ✅ Safe fetch with full error handling
  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(Api?.GET_CART, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // if token invalid or API restricted
      if (response.status === 401 || response.status === 403) {
        throw new Error("Cart Items not listed");
      }

      if (!response.ok) {
        throw new Error(`Failed to fetch data (status ${response.status})`);
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid response format from server");
      }

      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
      setError(error.message || "Unable to load data. Please try again later.");
      setUsers([]); // keep consistent state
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
          CART
        </Typography>

        {/* ✅ Error message with Retry option */}
        {error && (
          <Alert
            severity="error"
            sx={{
              maxWidth: 600,
              mx: "auto",
              mb: 3,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {error}
            <Button
              variant="outlined"
              color="inherit"
              size="small"
              onClick={fetchUsers}
            >
              Retry
            </Button>
          </Alert>
        )}

        {/* ✅ Loading spinner */}
        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
            <CircularProgress />
          </Box>
        )}

        {/* ✅ Show table only when data available */}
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
                    Cart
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
                      key={user.id}
                      sx={{
                        "&:nth-of-type(odd)": { backgroundColor: "#f1f1f1" },
                        "&:hover": { backgroundColor: "#e0f7fa" },
                      }}
                    >
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{user.cart}</TableCell>
                      <TableCell>
                        {new Date(user.createdAt).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} align="center">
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

export default Todolist;
