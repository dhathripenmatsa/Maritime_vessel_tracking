import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar
} from '@mui/material';
import DirectionsBoatIcon from '@mui/icons-material/DirectionsBoat';
import TimelineIcon from '@mui/icons-material/Timeline';
import SecurityIcon from '@mui/icons-material/Security';
import HistoryIcon from '@mui/icons-material/History';
import { getUser, removeToken } from '../services/authService';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = getUser();
    if (!currentUser) {
      navigate('/login');
    } else {
      setUser(currentUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    removeToken();
    localStorage.removeItem('user');
    navigate('/');
  };

  const features = [
    {
      title: 'Live Vessel Tracking',
      description: 'Real-time tracking of vessels worldwide',
      icon: <DirectionsBoatIcon fontSize="large" />,
      color: '#1976d2',
      status: 'Coming Soon'
    },
    {
      title: 'Port Analytics',
      description: 'Analyze port congestion and wait times',
      icon: <TimelineIcon fontSize="large" />,
      color: '#2e7d32',
      status: 'Coming Soon'
    },
    {
      title: 'Safety Overlays',
      description: 'Weather, piracy, and accident zones',
      icon: <SecurityIcon fontSize="large" />,
      color: '#ed6c02',
      status: 'Coming Soon'
    },
    {
      title: 'Historical Replay',
      description: 'Replay past voyages and audits',
      icon: <HistoryIcon fontSize="large" />,
      color: '#9c27b0',
      status: 'Coming Soon'
    }
  ];

  return (
    <Container maxWidth="lg">
      {/* Header */}
      <Box sx={{ my: 4 }}>
        <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="h4" gutterBottom>
                Welcome back, {user?.username || 'User'}!
              </Typography>
              <Typography variant="subtitle1" color="textSecondary">
                Role: {user?.role?.toUpperCase() || 'ANALYST'} | 
                Email: {user?.email || 'No email'}
              </Typography>
            </Box>
            <Button variant="outlined" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        </Paper>

        {/* Features Grid */}
        <Typography variant="h5" gutterBottom sx={{ mt: 4, mb: 2 }}>
          Maritime Platform Dashboard
        </Typography>
        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ textAlign: 'center', py: 4 }}>
                  <Avatar sx={{ 
                    bgcolor: feature.color, 
                    width: 60, 
                    height: 60, 
                    mx: 'auto', 
                    mb: 2 
                  }}>
                    {feature.icon}
                  </Avatar>
                  <Typography variant="h6" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                    {feature.description}
                  </Typography>
                  <Typography variant="caption" color="primary">
                    {feature.status}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        
        {/* Project Milestones section has been removed as requested */}
      </Box>
    </Container>
  );
};

export default Dashboard;