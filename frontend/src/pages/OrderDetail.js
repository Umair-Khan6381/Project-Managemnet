import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  Divider,
  Stepper,
  Step,
  StepLabel,
  StepConnector,
  stepConnectorClasses,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  LocalShipping,
  CheckCircle,
  Schedule,
  ShoppingBag,
  ArrowBack,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';

const OrderDetail = () => {
  const { id } = useParams();
  const { clearCart } = useCart();

  // Mock order data
  const order = {
    _id: id || 'ORD-001',
    createdAt: '2024-01-15',
    items: [
      { product: { name: 'Wireless Headphones', price: 79.99 }, quantity: 1 },
      { product: { name: 'Phone Case', price: 19.99 }, quantity: 2 },
    ],
    total: 119.97,
    status: 'delivered',
    shippingAddress: '123 Main St, New York, NY 10001',
    paymentMethod: 'Cash on Delivery',
  };

  const steps = ['Order Placed', 'Processing', 'Shipped', 'Delivered'];

  const getActiveStep = (status) => {
    switch (status) {
      case 'delivered': return 3;
      case 'shipped': return 2;
      case 'processing': return 1;
      default: return 0;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered': return 'success';
      case 'shipped': return 'info';
      case 'processing': return 'warning';
      default: return 'default';
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button
        component={Link}
        to="/orders"
        startIcon={<ArrowBack />}
        sx={{ mb: 3 }}
      >
        Back to Orders
      </Button>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Order Details
        </Typography>
        <Chip
          label={order.status.toUpperCase()}
          color={getStatusColor(order.status)}
        />
      </Box>

      {/* Order Progress */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 3 }}>
            Order Progress
          </Typography>
          <Stepper activeStep={getActiveStep(order.status)} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </CardContent>
      </Card>

      {/* Order Info */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={4}>
              <Typography variant="subtitle2" color="text.secondary">
                Order ID
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                {order._id}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="subtitle2" color="text.secondary">
                Order Date
              </Typography>
              <Typography variant="body1">
                {new Date(order.createdAt).toLocaleDateString()}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="subtitle2" color="text.secondary">
                Payment Method
              </Typography>
              <Typography variant="body1">
                {order.paymentMethod}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Shipping Address */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Shipping Address
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {order.shippingAddress}
          </Typography>
        </CardContent>
      </Card>

      {/* Order Items */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Items
          </Typography>
          {order.items.map((item, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                py: 2,
                borderBottom: 1,
                borderColor: 'divider',
                '&:last-child': { borderBottom: 0 },
              }}
            >
              <Box>
                <Typography variant="body1">{item.product.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Qty: {item.quantity} x ${item.product.price}
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                ${(item.product.price * item.quantity).toFixed(2)}
              </Typography>
            </Box>
          ))}
        </CardContent>
      </Card>

      {/* Order Summary */}
      <Card>
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Order Summary
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Subtotal
            </Typography>
            <Typography variant="body2">
              ${order.total.toFixed(2)}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Shipping
            </Typography>
            <Typography variant="body2">
              FREE
            </Typography>
          </Box>
          <Divider sx={{ my: 2 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Total
            </Typography>
            <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
              ${order.total.toFixed(2)}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default OrderDetail;
