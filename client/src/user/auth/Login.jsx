import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Visibility, VisibilityOff, LockOutlined } from '@mui/icons-material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Navbar from '../../components/navbar/Navbar';
import Api from '../../apiconfig/Api';

const Login = ({setLoggedIn}) => {
  
  console.log(setLoggedIn, "setLoggedIn");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleTogglePassword = () => setShowPassword(!showPassword);


  const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email format').required('Email is required'),
    password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  });


  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const response = await fetch(Api?.LOGIN_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });

        const data = await response.json();

        if (response.ok) {
          localStorage.setItem('token', data?.access_token);
          alert('Login successful!');
          setLoggedIn(true);
          navigate('/user-Dashboard');
        } else {
          alert(data.message || 'Invalid credentials!');
        }
      } catch (error) {
        // console.error('Login error:', error);
        // alert('An error occurred during login.');
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(to right, #2193b0, #6dd5ed)',
        }}
      >
        <Paper
          elevation={8}
          sx={{
            p: 4,
            width: { xs: '85%', sm: 400 },
            borderRadius: 3,
            textAlign: 'center',
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            <LockOutlined sx={{ fontSize: 40, color: '#1976d2' }} />
          </Box>

          <Typography variant="h5" fontWeight={600} gutterBottom>
            Welcome Back
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>
            Please sign in to your account
          </Typography>

          <form onSubmit={formik.handleSubmit}>
            <TextField
              label="Email"
              fullWidth
              name="email"
              variant="outlined"
              sx={{ mb: 2 }}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              InputLabelProps={{ style: { color: '#555' } }}
            />

            <TextField
              label="Password"
              fullWidth
              name="password"
              type={showPassword ? 'text' : 'password'}
              variant="outlined"
              sx={{ mb: 2 }}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              InputLabelProps={{ style: { color: '#555' } }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleTogglePassword}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={formik.isSubmitting}
              sx={{
                backgroundColor: '#1976d2',
                color: '#fff',
                py: 1.2,
                fontSize: '1rem',
                fontWeight: 'bold',
                borderRadius: 2,
                '&:hover': { backgroundColor: '#115293' },
              }}
            >
              {formik.isSubmitting ? 'Logging in...' : 'Login'}
            </Button>
          </form>

          <Typography variant="body2" sx={{ mt: 3 }}>
            Don’t have an account?{' '}
            <Typography
              onClick={() => navigate('/user-register')}
              component="span"
              color="primary"
              sx={{ cursor: 'pointer', fontWeight: 600 }}
            >
              Sign up
            </Typography>
          </Typography>
        </Paper>
      </Box>
    </div>
  );
};

export default Login;
