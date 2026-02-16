import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Rating,
  Skeleton,
  useTheme,
  useMediaQuery,
  Paper,
} from '@mui/material';
import {
  ShoppingCart,
  LocalShipping,
  Support,
  Security,
  ArrowForward,
} from '@mui/icons-material';
import { mockProducts } from '../data/mockData';

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const featuredProducts = mockProducts.filter(p => p.isFeatured).slice(0, 8);
  const newArrivals = [...mockProducts].sort((a, b) => b._id - a._id).slice(0, 8);

  const features = [
    {
      icon: <LocalShipping fontSize="large" />,
      title: 'Free Shipping',
      description: 'On orders over $100',
    },
    {
      icon: <Support fontSize="large" />,
      title: '24/7 Support',
      description: 'Dedicated support team',
    },
    {
      icon: <Security fontSize="large" />,
      title: 'Secure Payment',
      description: '100% secure transactions',
    },
    {
      icon: <ShoppingCart fontSize="large" />,
      title: 'Easy Returns',
      description: '30-day return policy',
    },
  ];

  const categories = [
    { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400', link: '/products?category=electronics' },
    { name: 'Clothing', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400', link: '/products?category=clothing' },
    { name: 'Home & Garden', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400', link: '/products?category=home-garden' },
    { name: 'Sports & Outdoors', image: 'https://images.unsplash.com/photo-1517839736237-7fc02726c11b?w=400', link: '/products?category=sports-outdoors' },
  ];

  const ProductCard = ({ product }) => (
    <Card
      component={Link}
      to={`/products/${product.slug}`}
      sx={{
        textDecoration: 'none',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height={200}
          image={product.images[0]?.url || 'https://via.placeholder.com/300x200'}
          alt={product.name}
          sx={{ objectFit: 'cover' }}
        />
        {product.discountPercentage > 0 && (
          <Chip
            label={`-${product.discountPercentage}%`}
            color="error"
            size="small"
            sx={{ position: 'absolute', top: 8, left: 8 }}
          />
        )}
      </Box>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 0.5, textTransform: 'capitalize' }}
        >
          {product.category?.replace('-', ' ')}
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            mb: 1,
          }}
        >
          {product.name}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Rating value={product.rating?.average || 0} precision={0.5} size="small" readOnly />
          <Typography variant="body2" color="text.secondary" sx={{ ml: 0.5 }}>
            ({product.rating?.count || 0})
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>
            ${product.price?.toFixed(2)}
          </Typography>
          {product.originalPrice > product.price && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ textDecoration: 'line-through', ml: 1 }}
            >
              ${product.originalPrice?.toFixed(2)}
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: { xs: 6, md: 10 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2rem', md: '3rem' },
                  fontWeight: 700,
                  mb: 2,
                }}
              >
                Shop the Best Products at Amazing Prices
              </Typography>
              <Typography
                variant="h6"
                sx={{ mb: 4, opacity: 0.9, fontWeight: 400 }}
              >
                Discover thousands of products across multiple categories.
                Fast shipping and easy returns.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  component={Link}
                  to="/products"
                  variant="contained"
                  color="secondary"
                  size="large"
                  endIcon={<ArrowForward />}
                >
                  Shop Now
                </Button>
                <Button
                  component={Link}
                  to="/register"
                  variant="outlined"
                  size="large"
                  sx={{
                    color: 'white',
                    borderColor: 'white',
                    '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' },
                  }}
                >
                  Sign Up
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600"
                alt="Shopping"
                sx={{
                  width: '100%',
                  maxWidth: 500,
                  borderRadius: 4,
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={6} md={3} key={index}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  textAlign: 'center',
                  bgcolor: 'grey.50',
                  height: '100%',
                }}
              >
                <Box sx={{ color: 'primary.main', mb: 1 }}>{feature.icon}</Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Categories Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 600 }}>
            Shop by Category
          </Typography>
          <Button
            component={Link}
            to="/products"
            endIcon={<ArrowForward />}
            color="primary"
          >
            View All
          </Button>
        </Box>
        <Grid container spacing={3}>
          {categories.map((category, index) => (
            <Grid item xs={6} md={3} key={index}>
              <Card
                component={Link}
                to={category.link}
                sx={{
                  textDecoration: 'none',
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover img': { transform: 'scale(1.1)' },
                }}
              >
                <CardMedia
                  component="img"
                  height={200}
                  image={category.image}
                  alt={category.name}
                  sx={{ transition: 'transform 0.3s ease' }}
                />
                <CardContent
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    bgcolor: 'rgba(0,0,0,0.6)',
                    color: 'white',
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {category.name}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Featured Products Section */}
      <Box sx={{ bgcolor: 'grey.50', py: 6 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              Featured Products
            </Typography>
            <Button
              component={Link}
              to="/products"
              endIcon={<ArrowForward />}
              color="primary"
            >
              View All
            </Button>
          </Box>

          <Grid container spacing={3}>
            {featuredProducts.map((product) => (
              <Grid item xs={6} md={3} key={product._id}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* New Arrivals Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 600 }}>
            New Arrivals
          </Typography>
          <Button
            component={Link}
            to="/products"
            endIcon={<ArrowForward />}
            color="primary"
          >
            View All
          </Button>
        </Box>

        <Grid container spacing={3}>
          {newArrivals.slice(0, 4).map((product) => (
            <Grid item xs={6} md={3} key={product._id}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Paper
          sx={{
            p: { xs: 4, md: 6 },
            textAlign: 'center',
            bgcolor: 'primary.main',
            color: 'white',
            borderRadius: 3,
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
            Join Our Newsletter
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, opacity: 0.9 }}>
            Get the latest updates on new products and upcoming sales.
          </Typography>
          <Button
            component={Link}
            to="/register"
            variant="contained"
            color="secondary"
            size="large"
          >
            Create Free Account
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default Home;
