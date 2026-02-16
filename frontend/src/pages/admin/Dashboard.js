import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Skeleton,
} from '@mui/material';
import {
  People,
  ShoppingCart,
  Inventory,
  TrendingUp,
} from '@mui/icons-material';

const API_URL = process.env.REACT_APP_API_URL || '/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    users: { totalUsers: 0, todaySignups: 0 },
    orders: { totalOrders: 0, pendingOrders: 0, todayOrders: 0, totalRevenue: 0 },
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [userRes, orderRes] = await Promise.all([
          axios.get(`${API_URL}/users/admin/stats`),
          axios.get(`${API_URL}/orders/admin/stats`),
        ]);
        setStats({
          users: userRes.data.data,
          orders: orderRes.data.data,
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <Grid container spacing={3}>
        {[...Array(4)].map((_, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Skeleton variant="rectangular" height={120} />
          </Grid>
        ))}
      </Grid>
    );
  }

  const statCards = [
    {
      title: 'Total Users',
      value: stats.users.totalUsers,
      subtitle: `${stats.users.todaySignups} new today`,
      icon: <People />,
      color: '#1976d2',
    },
    {
      title: 'Total Orders',
      value: stats.orders.totalOrders,
      subtitle: `${stats.orders.pendingOrders} pending`,
      icon: <ShoppingCart />,
      color: '#ff9800',
    },
    {
      title: 'Total Revenue',
      value: `$${stats.orders.totalRevenue.toFixed(2)}`,
      subtitle: `${stats.orders.todayOrders} orders today`,
      icon: <TrendingUp />,
      color: '#4caf50',
    },
    {
      title: 'Products',
      value: '...',
      subtitle: 'Loading...',
      icon: <Inventory />,
      color: '#9c27b0',
    },
  ];

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 600 }}>
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        {statCards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      {card.title}
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 700, my: 1 }}>
                      {card.value}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {card.subtitle}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      bgcolor: `${card.color}20`,
                      color: card.color,
                      p: 1.5,
                      borderRadius: 2,
                    }}
                  >
                    {card.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Recent Activity Placeholder */}
      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3 }}>
            Recent Activity
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Activity feed will be displayed here.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Dashboard;
