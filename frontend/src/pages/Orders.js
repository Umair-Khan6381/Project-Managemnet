import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Visibility,
  LocalShipping,
  CheckCircle,
  Schedule,
  ShoppingBag,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const mockOrders = [
  {
    _id: 'ORD-001',
    createdAt: '2024-01-15',
    items: [
      { product: { name: 'Wireless Headphones', price: 79.99 }, quantity: 1 },
      { product: { name: 'Phone Case', price: 19.99 }, quantity: 2 },
    ],
    total: 119.97,
    status: 'delivered',
    shippingAddress: '123 Main St, New York, NY 10001',
  },
  {
    _id: 'ORD-002',
    createdAt: '2024-01-20',
    items: [
      { product: { name: 'Smart Watch', price: 199.99 }, quantity: 1 },
    ],
    total: 199.99,
    status: 'shipped',
    shippingAddress: '123 Main St, New York, NY 10001',
  },
  {
    _id: 'ORD-003',
    createdAt: '2024-01-25',
    items: [
      { product: { name: 'Bluetooth Speaker', price: 49.99 }, quantity: 1 },
      { product: { name: 'USB Cable', price: 9.99 }, quantity: 3 },
    ],
    total: 79.96,
    status: 'processing',
    shippingAddress: '123 Main St, New York, NY 10001',
  },
];

const statusConfig = {
  delivered: { label: 'Delivered', color: 'success', icon: <CheckCircle fontSize="small" /> },
  shipped: { label: 'Shipped', color: 'info', icon: <LocalShipping fontSize="small" /> },
  processing: { label: 'Processing', color: 'warning', icon: <Schedule fontSize="small" /> },
  cancelled: { label: 'Cancelled', color: 'error', icon: <CheckCircle fontSize="small" /> },
};

const Orders = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedOrder(null);
  };

  if (mockOrders.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 4, textAlign: 'center' }}>
        <ShoppingBag sx={{ fontSize: 80, color: 'grey.300', mb: 2 }} />
        <Typography variant="h6" sx={{ mb: 2 }}>
          No orders yet
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Start shopping to see your orders here.
        </Typography>
        <Button component={Link} to="/products" variant="contained" size="large">
          Browse Products
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 4 }}>
        My Orders
      </Typography>

      {/* Mobile View - Cards */}
      {isMobile ? (
        <Grid container spacing={2}>
          {mockOrders.map((order) => (
            <Grid item xs={12} key={order._id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {order._id}
                    </Typography>
                    <Chip
                      icon={statusConfig[order.status]?.icon}
                      label={statusConfig[order.status]?.label}
                      color={statusConfig[order.status]?.color}
                      size="small"
                    />
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    {order.items.length} item{order.items.length > 1 ? 's' : ''} - ${order.total.toFixed(2)}
                  </Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Visibility />}
                    onClick={() => handleViewDetails(order)}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        /* Desktop View - Table */
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: 'grey.50' }}>
                <TableCell>Order ID</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Items</TableCell>
                <TableCell>Total</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {mockOrders.map((order) => (
                <TableRow key={order._id} hover>
                  <TableCell>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {order._id}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    {order.items.length} item{order.items.length > 1 ? 's' : ''}
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontWeight: 600 }}>
                      ${order.total.toFixed(2)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      icon={statusConfig[order.status]?.icon}
                      label={statusConfig[order.status]?.label}
                      color={statusConfig[order.status]?.color}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={() => handleViewDetails(order)}
                    >
                      <Visibility />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Order Details Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Order Details - {selectedOrder?._id}
          </Typography>
        </DialogTitle>
        <DialogContent dividers>
          {selectedOrder && (
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Order Date:
                </Typography>
                <Typography variant="body2">
                  {new Date(selectedOrder.createdAt).toLocaleDateString()}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Status:
                </Typography>
                <Chip
                  icon={statusConfig[selectedOrder.status]?.icon}
                  label={statusConfig[selectedOrder.status]?.label}
                  color={statusConfig[selectedOrder.status]?.color}
                  size="small"
                />
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  Shipping Address:
                </Typography>
                <Typography variant="body2">
                  {selectedOrder.shippingAddress}
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
                Items
              </Typography>

              {selectedOrder.items.map((item, index) => (
                <Box
                  key={index}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    py: 1,
                    borderBottom: 1,
                    borderColor: 'divider',
                  }}
                >
                  <Box>
                    <Typography variant="body2">
                      {item.product.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Qty: {item.quantity}
                    </Typography>
                  </Box>
                  <Typography variant="body2">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </Typography>
                </Box>
              ))}

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  Total
                </Typography>
                <Typography variant="subtitle1" color="primary" sx={{ fontWeight: 700 }}>
                  ${selectedOrder.total.toFixed(2)}
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Orders;
