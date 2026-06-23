// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import {
//   Container,
//   Paper,
//   TextField,
//   Button,
//   Typography,
//   Box,
//   Alert,
//   CircularProgress
// } from '@mui/material';
// import { register, storeToken, storeUser } from '../../services/authService';

// const Register = () => {
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setSuccess('');

//     // Validation
//     if (formData.password !== formData.confirmPassword) {
//       setError('Passwords do not match');
//       return;
//     }

//     if (formData.password.length < 6) {
//       setError('Password must be at least 6 characters');
//       return;
//     }

//     setLoading(true);

//     try {
//       // remove confirmPassword before sending
//       const { confirmPassword, ...registerData } = formData;
      
//       const response = await register(registerData);
//       storeToken(response.tokens.access);
//       storeUser(response.user);
      
//       setSuccess('Registration successful! Redirecting...');
      
//       setTimeout(() => {
//         navigate('/dashboard');
//       }, 1500);
      
//     } catch (err) {
//       setError(err.response?.data?.error || 'Registration failed. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Container maxWidth="sm">
//       <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
//         <Paper elevation={3} sx={{ p: 4, width: '100%' }}>
//           <Typography component="h1" variant="h4" align="center" gutterBottom>
//             Create Account
//           </Typography>
//           <Typography variant="body2" align="center" color="textSecondary" gutterBottom>
//             Join the Maritime Tracking Platform
//           </Typography>

//           {error && (
//             <Alert severity="error" sx={{ mt: 2, mb: 2 }}>
//               {error}
//             </Alert>
//           )}

//           {success && (
//             <Alert severity="success" sx={{ mt: 2, mb: 2 }}>
//               {success}
//             </Alert>
//           )}

//           <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
//             <TextField
//               margin="normal"
//               required
//               fullWidth
//               id="username"
//               label="Username"
//               name="username"
//               autoComplete="username"
//               value={formData.username}
//               onChange={handleChange}
//               disabled={loading}
//             />
//             <TextField
//               margin="normal"
//               required
//               fullWidth
//               id="email"
//               label="Email Address"
//               name="email"
//               autoComplete="email"
//               value={formData.email}
//               onChange={handleChange}
//               disabled={loading}
//             />
//             <TextField
//               margin="normal"
//               required
//               fullWidth
//               name="password"
//               label="Password"
//               type="password"
//               id="password"
//               value={formData.password}
//               onChange={handleChange}
//               disabled={loading}
//               helperText="At least 6 characters"
//             />
//             <TextField
//               margin="normal"
//               required
//               fullWidth
//               name="confirmPassword"
//               label="Confirm Password"
//               type="password"
//               id="confirmPassword"
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               disabled={loading}
//             />
//             <Button
//               type="submit"
//               fullWidth
//               variant="contained"
//               sx={{ mt: 3, mb: 2, py: 1.5 }}
//               disabled={loading}
//             >
//               {loading ? <CircularProgress size={24} /> : 'Sign Up'}
//             </Button>
            
//             <Box sx={{ textAlign: 'center', mt: 2 }}>
//               <Typography variant="body2">
//                 Already have an account?{' '}
//                 <Link to="/login" style={{ textDecoration: 'none' }}>
//                   Sign in here
//                 </Link>
//               </Typography>
//             </Box>
//           </Box>
//         </Paper>
//       </Box>
//     </Container>
//   );
// };

// export default Register;
import React, { useState } from "react";
import { register } from "../../services/authService";
import { useNavigate } from "react-router-dom";
import "../../styles/login.css";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const result = register(form);

    if (result.success) {
      alert("Registration successful!");
      navigate("/login");
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Create Account</h2>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>

          <div className="auth-group">
            <label className="auth-label">Username</label>
            <input
              className="auth-input"
              name="username"
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-group">
            <label className="auth-label">Email</label>
            <input
              className="auth-input"
              type="email"
              name="email"
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-group">
            <label className="auth-label">Password</label>
            <input
              className="auth-input"
              type="password"
              name="password"
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-group">
            <label className="auth-label">Confirm Password</label>
            <input
              className="auth-input"
              type="password"
              name="confirmPassword"
              onChange={handleChange}
              required
            />
          </div>

          <button className="auth-button" type="submit">
            Register
          </button>

        </form>

        <div className="auth-switch">
          Already have an account?{" "}
          <span
            className="auth-link"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </div>
      </div>
    </div>
  );
};

export default Register;

