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
import { useNavigate } from 'react-router';
import { Visibility, VisibilityOff, PersonAddOutlined } from '@mui/icons-material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Navbar from '../../components/navbar/Navbar';
import Api from "../../apiconfig/Api";

const Signup = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const handleTogglePassword = () => setShowPassword(!showPassword);

    // ✅ Yup validation schema
    const validationSchema = Yup.object({
        name: Yup.string()
            .min(3, 'Name must be at least 3 characters')
            .required('Full name is required'),
        email: Yup.string()
            .email('Invalid email format')
            .required('Email is required'),
        password: Yup.string()
            .min(6, 'Password must be at least 6 characters')
            .required('Password is required'),
    });

    // ✅ Formik setup
    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            role:"USER"
        },
        validationSchema,
        onSubmit: async (values, { setSubmitting }) => {
            try {
                const response = await fetch(Api?.SIGN_UP_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(values),
                });

                const data = await response.json();
                if (response.ok) {
                    alert('Signup successful!');
                    navigate('/user-login');
                } else {
                    alert(data.message || 'Signup failed!');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('An error occurred while signing up.');
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <div style={{ display: 'flex', flexDirection: "column" }}>
            <Navbar />
            <Box
                sx={{
                    height: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(to right, #6a11cb, #2575fc)',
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
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mb: 2,
                        }}
                    >
                        <PersonAddOutlined sx={{ fontSize: 40, color: '#1976d2' }} />
                    </Box>

                    <Typography variant="h5" fontWeight={600} gutterBottom>
                        Create an Account
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={3}>
                        Fill in your details to get started
                    </Typography>

                    {/* ✅ Formik form */}
                    <form onSubmit={formik.handleSubmit}>
                        <TextField
                            label="Full Name"
                            fullWidth
                            name="name"
                            variant="outlined"
                            sx={{ mb: 2 }}
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={formik.touched.name && Boolean(formik.errors.name)}
                            helperText={formik.touched.name && formik.errors.name}
                            InputLabelProps={{ style: { color: '#555' } }}
                        />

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
                            variant="outlined"
                            type={showPassword ? 'text' : 'password'}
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
                            variant="contained"
                            type="submit"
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
                            {formik.isSubmitting ? 'Signing up...' : 'Signup'}
                        </Button>
                    </form>

                    <Typography variant="body2" sx={{ mt: 3 }}>
                        Already have an account?{' '}
                        <Typography
                            onClick={() => navigate('/user-login')}
                            component="span"
                            color="primary"
                            sx={{ cursor: 'pointer', fontWeight: 600 }}
                        >
                            Login
                        </Typography>
                    </Typography>
                </Paper>
            </Box>
        </div>
    );
};

export default Signup;
