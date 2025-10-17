import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  Paper,
  Typography,
  IconButton,
  CircularProgress,
  Alert,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Dashboardnavbar from '../dashboard/Dashboardnavbar';
import Api from "../../apiconfig/Api";

const Addtodo = () => {
  const [todo, setTodo] = useState('');
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  // ✅ Safe fetch todos with error handling
  const fetchTodos = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(Api?.GET_TODO, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch todos (status ${response.status})`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Invalid response format');
      }

      setTodos(data);
    } catch (error) {
      console.error('Fetch todos failed:', error);
      setError('Unable to load todos. Please try again later.');
      setTodos([]); // keep UI consistent
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // ✅ Safe Add Todo
  const handleAdd = async () => {
    if (!todo.trim()) return;

    const payload = { todo };
    try {
      const response = await fetch(Api?.ADD_TODO, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to add todo");
      alert('Todo Item Added successfully');
      setTodo('');
      fetchTodos();
    } catch (error) {
      console.error(error);
      alert('Failed to add todo. Please check your network or API.');
    }
  };

  // ✅ Edit handlers
  const handleEdit = (index) => {
    setTodo(todos[index].data);
    setEditIndex(index);
    setEditId(todos[index].id);
  };

  const handleUpdate = async () => {
    if (!todo.trim() || !editId) return;

    const payload = { todo };
    try {
      const response = await fetch(`${Api?.UPDATE_TODO}/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to update todo");

      alert('Todo updated successfully');
      setTodo('');
      setEditIndex(null);
      setEditId(null);
      fetchTodos();
    } catch (error) {
      console.error(error);
      alert('Failed to update todo. Please try again.');
    }
  };

  // ✅ Safe Delete
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${Api?.DELETE_TODO}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error('Failed to delete todo');
      alert('Todo deleted successfully');
      fetchTodos();
    } catch (error) {
      console.error(error);
      alert('Failed to delete todo. Please try again.');
    }
  };

  // ✅ Safe Add to Cart
  const handleAddCart = async (item) => {
    const cart = { cart: item?.data };
    try {
      const response = await fetch(Api?.ADD_CART, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(cart),
      });
      if (!response.ok) throw new Error('Failed to add to cart');
      alert(`Added "${item.data}" to cart!`);
      await handleDelete(item?.id);
    } catch (error) {
      console.error(error);
      alert('Failed to add to cart. Please try again.');
    }
  };

  return (
    <>
      <Dashboardnavbar />
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          mt: 6,
          px: 2,
        }}
      >
        <Paper
          elevation={4}
          sx={{
            p: 4,
            width: '100%',
            maxWidth: 600,
            borderRadius: 4,
            backgroundColor: '#f9fafb',
          }}
        >
          <Typography
            variant="h5"
            sx={{
              mb: 3,
              textAlign: 'center',
              fontWeight: 600,
              color: '#007BB5',
            }}
          >
            {editIndex !== null ? 'Edit To-Do' : 'Add a New To-Do'}
          </Typography>

          {/* Input + Add Button */}
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              flexDirection: { xs: 'column', sm: 'row' },
            }}
          >
            <TextField
              label="Enter your task"
              variant="outlined"
              fullWidth
              value={todo}
              onChange={(e) => setTodo(e.target.value)}
              sx={{ backgroundColor: 'white', borderRadius: 2 }}
            />
            <Button
              variant="contained"
              endIcon={editIndex !== null ? <EditIcon /> : <AddIcon />}
              onClick={editIndex !== null ? handleUpdate : handleAdd}
              sx={{
                backgroundColor: '#007BB5',
                px: 4,
                py: 1.5,
                fontWeight: 600,
                textTransform: 'none',
                borderRadius: 2,
                '&:hover': { backgroundColor: '#005f8c' },
              }}
            >
              {editIndex !== null ? 'Update' : 'Add'}
            </Button>
          </Box>

          {/* Error message */}
          {error && (
            <Alert severity="error" sx={{ mt: 3 }}>
              {error}
            </Alert>
          )}

          {/* Loading indicator */}
          {loading && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <CircularProgress />
            </Box>
          )}

          {/* Todo List */}
          {!loading && !error && (
            <Box sx={{ mt: 4 }}>
              {todos.length === 0 ? (
                <Typography textAlign="center" color="gray">
                  No tasks added yet
                </Typography>
              ) : (
                todos.map((item, index) => (
                  <Paper
                    key={item.id}
                    sx={{
                      p: 2,
                      mb: 2,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderRadius: 2,
                    }}
                  >
                    <Typography>{item.data}</Typography>
                    <Box>
                      <IconButton color="primary" onClick={() => handleEdit(index)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => handleDelete(item.id)}>
                        <DeleteIcon />
                      </IconButton>
                      <IconButton color="success" onClick={() => handleAddCart(item)}>
                        <ShoppingCartIcon />
                      </IconButton>
                    </Box>
                  </Paper>
                ))
              )}
            </Box>
          )}
        </Paper>
      </Box>
    </>
  );
};

export default Addtodo;
