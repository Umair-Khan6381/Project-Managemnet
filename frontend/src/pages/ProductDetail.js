import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  Rating,
  TextField,
  Tab,
  Tabs,
  Avatar,
  Divider,
  IconButton,
  Breadcrumbs,
  useTheme,
  useMediaQuery,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  Add,
  Remove,
  LocalShipping,
  Security,
  Autorenew,
  CheckCircle,
  Schedule,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { mockProducts, getAdminProducts } from '../data/mockData';
import { toast } from 'react-toastify';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const { user, isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const location = useLocation();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [tabValue, setTabValue] = useState(0);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [reviews, setReviews] = useState([]);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Refresh products when navigating back
  useEffect(() => {
    setRefreshTrigger(prev => prev + 1);
  }, [location.pathname]);

  // Get products added by admin
  const adminProducts = useMemo(() => getAdminProducts(), [refreshTrigger]);
  const availableProducts = useMemo(() => 
    adminProducts.length > 0 ? adminProducts : mockProducts.filter(p => p.addedBy === 'admin'),
    [adminProducts, refreshTrigger]
  );

  const product = useMemo(() => {
    return availableProducts.find(p => p.slug === slug);
  }, [slug, availableProducts]);

  // Add demo reviews
  useEffect(() => {
    if (product) {
      setReviews([
        {
          user: { name: 'John D.', avatar: '' },
          rating: 5,
          comment: 'Excellent product! Exactly as described and fast shipping.',
          createdAt: '2024-01-15T10:30:00Z',
        },
        {
          user: { name: 'Sarah M.', avatar: '' },
          rating: 4,
          comment: 'Great quality, very happy with my purchase. Would recommend!',
          createdAt: '2024-01-10T14:20:00Z',
        },
        {
          user: { name: 'Mike R.', avatar: '' },
          rating: 5,
          comment: 'Best purchase I have made this year. Highly recommend!',
          createdAt: '2024-01-05T09:15:00Z',
        },
      ]);
    }
  }, [product]);

  useEffect(() => {
    if (!product) {
      navigate('/products');
    }
  }, [product, navigate]);

  if (!product) {
    return null;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success('Added to cart!');
  };

  const handleQuantityChange = (delta) => {
    const newQty = quantity + delta;
    if (newQty >= 1 && newQty <= product.stock) {
      setQuantity(newQty);
    }
  };

  const handleSubmitReview = () => {
    if (!isAuthenticated) {
      toast.error('Please login to submit a review');
      return;
    }

    if (!review.comment.trim()) {
      toast.error('Please write a review');
      return;
    }

    const newReview = {
      user: { name: user?.name || 'You', avatar: '' },
      rating: review.rating,
      comment: review.comment,
      createdAt: new Date().toISOString(),
    };

    setReviews([newReview, ...reviews]);
    setReview({ rating: 5, comment: '' });
    toast.success('Review submitted!');
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
        <Link to="/products" style={{ color: 'inherit', textDecoration: 'none' }}>Products</Link>
        <Typography color="text.primary">{product.name}</Typography>
      </Breadcrumbs>

      <Grid container spacing={4}>
        {/* Images */}
        <Grid item xs={12} md={6}>
          <Box sx={{ mb: 2 }}>
            <Box
              component="img"
              src={product.images[selectedImage]?.url || 'https://via.placeholder.com/500x500'}
              alt={product.name}
              sx={{
                width: '100%',
                height: isMobile ? 300 : 450,
                objectFit: 'cover',
                borderRadius: 2,
              }}
            />
          </Box>
          
          {product.images.length > 1 && (
            <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto' }}>
              {product.images.map((image, index) => (
                <Box
                  key={index}
                  component="img"
                  src={image.url}
                  alt={`${product.name} ${index + 1}`}
                  onClick={() => setSelectedImage(index)}
                  sx={{
                    width: 80,
                    height: 80,
                    objectFit: 'cover',
                    borderRadius: 1,
                    cursor: 'pointer',
                    border: selectedImage === index ? 2 : 0,
                    borderColor: 'primary.main',
                  }}
                />
              ))}
            </Box>
          )}
        </Grid>

        {/* Product Info */}
        <Grid item xs={12} md={6}>
          <Typography variant="overline" color="text.secondary">
            {product.category?.replace('-', ' ')}
          </Typography>
          
          <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
            {product.name}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Rating value={product.rating?.average || 0} precision={0.5} readOnly />
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
              ({product.rating?.count || 0} reviews)
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 3 }}>
            <Typography variant="h4" color="primary" sx={{ fontWeight: 700 }}>
              ${product.price?.toFixed(2)}
            </Typography>
            {product.originalPrice > product.price && (
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ textDecoration: 'line-through', ml: 2 }}
              >
                ${product.originalPrice?.toFixed(2)}
              </Typography>
            )}
            {product.originalPrice > product.price && (
              <Chip
                label={`Save ${Math.round((1 - product.price / product.originalPrice) * 100)}%`}
                color="error"
                size="small"
                sx={{ ml: 2 }}
              />
            )}
          </Box>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {product.description}
          </Typography>

          {product.brand && (
            <Typography variant="body2" sx={{ mb: 2 }}>
              <strong>Brand:</strong> {product.brand}
            </Typography>
          )}

          <Typography variant="body2" sx={{ mb: 2 }}>
            <strong>Availability:</strong>{' '}
            {product.stock > 0 ? (
              <Chip label={`In Stock (${product.stock})`} color="success" size="small" />
            ) : (
              <Chip label="Out of Stock" color="error" size="small" />
            )}
          </Typography>

          {/* Features */}
          {product.features && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Features:
              </Typography>
              <List dense>
                {product.features.map((feature, index) => (
                  <ListItem key={index} sx={{ py: 0 }}>
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <CheckCircle color="success" fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary={feature} />
                  </ListItem>
                ))}
              </List>
            </Box>
          )}

          <Divider sx={{ my: 3 }} />

          {/* Quantity and Add to Cart */}
          {product.stock > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', border: 1, borderColor: 'divider', borderRadius: 1 }}>
                <IconButton onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>
                  <Remove />
                </IconButton>
                <Typography sx={{ px: 2, minWidth: 40, textAlign: 'center' }}>
                  {quantity}
                </Typography>
                <IconButton onClick={() => handleQuantityChange(1)} disabled={quantity >= product.stock}>
                  <Add />
                </IconButton>
              </Box>

              <Button
                variant="contained"
                size="large"
                startIcon={<ShoppingCart />}
                onClick={handleAddToCart}
                sx={{ flex: 1 }}
              >
                Add to Cart
              </Button>

              <IconButton
                color="primary"
                onClick={() => setIsInWishlist(!isInWishlist)}
              >
                {isInWishlist ? <Favorite color="error" /> : <FavoriteBorder />}
              </IconButton>
            </Box>
          )}

          {/* Features */}
          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LocalShipping color="primary" />
              <Typography variant="body2">Free Shipping over $100</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Security color="primary" />
              <Typography variant="body2">Secure Payment</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Autorenew color="primary" />
              <Typography variant="body2">30-Day Returns</Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Box sx={{ mt: 6 }}>
        <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)}>
          <Tab label="Description" />
          <Tab label={`Reviews (${reviews.length})`} />
          <Tab label="Specifications" />
        </Tabs>

        <Box sx={{ p: 3 }}>
          {tabValue === 0 && (
            <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
              {product.description}
            </Typography>
          )}

          {tabValue === 1 && (
            <Box>
              {/* Add Review Form */}
              {isAuthenticated ? (
                <Card sx={{ mb: 4 }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                      Write a Review
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Typography variant="body2" sx={{ mr: 2 }}>Your Rating:</Typography>
                      <Rating
                        value={review.rating}
                        onChange={(e, v) => setReview(prev => ({ ...prev, rating: v }))}
                      />
                    </Box>
                    <TextField
                      fullWidth
                      multiline
                      rows={3}
                      placeholder="Share your experience with this product..."
                      value={review.comment}
                      onChange={(e) => setReview(prev => ({ ...prev, comment: e.target.value }))}
                      sx={{ mb: 2 }}
                    />
                    <Button variant="contained" onClick={handleSubmitReview}>
                      Submit Review
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Typography sx={{ mb: 3 }}>
                  Please <Link to="/login" style={{ color: '#1976d2' }}>login</Link> to write a review.
                </Typography>
              )}

              {/* Reviews List */}
              {reviews.map((rev, index) => (
                <Card key={index} sx={{ mb: 2 }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Avatar sx={{ mr: 2 }}>{rev.user.name.charAt(0)}</Avatar>
                      <Box>
                        <Typography variant="subtitle2">{rev.user.name}</Typography>
                        <Rating value={rev.rating} size="small" readOnly />
                      </Box>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {rev.comment}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                      {new Date(rev.createdAt).toLocaleDateString()}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}

          {tabValue === 2 && (
            <Box>
              <List>
                <ListItem divider>
                  <ListItemText primary="Brand" secondary={product.brand} />
                </ListItem>
                <ListItem divider>
                  <ListItemText primary="Category" secondary={product.category?.replace('-', ' ')} />
                </ListItem>
                <ListItem divider>
                  <ListItemText primary="SKU" secondary={product.sku} />
                </ListItem>
                <ListItem divider>
                  <ListItemText primary="Stock" secondary={`${product.stock} units`} />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Warranty" secondary="1 Year Manufacturer Warranty" />
                </ListItem>
              </List>
            </Box>
          )}
        </Box>
      </Box>
    </Container>
  );
};

export default ProductDetail;
