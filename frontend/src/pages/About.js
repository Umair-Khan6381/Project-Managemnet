import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
} from '@mui/material';
import {
  Store,
  LocalShipping,
  Support,
  Security,
} from '@mui/icons-material';

const features = [
  {
    icon: <Store fontSize="large" />,
    title: 'Wide Product Range',
    description: 'Access to millions of products across all categories with competitive pricing.',
  },
  {
    icon: <LocalShipping fontSize="large" />,
    title: 'Fast Delivery',
    description: 'Free shipping on orders over $100 with quick delivery within 3-5 business days.',
  },
  {
    icon: <Support fontSize="large" />,
    title: '24/7 Support',
    description: 'Our customer support team is available round the clock to assist you.',
  },
  {
    icon: <Security fontSize="large" />,
    title: 'Secure Shopping',
    description: 'Protected transactions with industry-standard security measures.',
  },
];

const team = [
  { name: 'John Smith', role: 'CEO & Founder', initial: 'JS' },
  { name: 'Sarah Johnson', role: 'Head of Operations', initial: 'SJ' },
  { name: 'Mike Chen', role: 'Head of Technology', initial: 'MC' },
  { name: 'Emily Davis', role: 'Customer Experience', initial: 'ED' },
];

const About = () => {
  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: { xs: 6, md: 10 },
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" component="h1" sx={{ fontWeight: 700, mb: 2 }}>
            About ShopZone
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, maxWidth: 600, mx: 'auto' }}>
            Your trusted destination for quality products and exceptional shopping experience since 2020.
          </Typography>
        </Container>
      </Box>

      {/* Our Story */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
              Our Story
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              ShopZone was founded with a simple mission: to make online shopping accessible, enjoyable, and trustworthy for everyone. What started as a small venture has grown into a leading e-commerce platform serving customers worldwide.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              We believe in curating only the best products from trusted sellers and delivering them with unparalleled service. Our team works tirelessly to ensure every interaction with ShopZone exceeds your expectations.
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Today, we're proud to have helped millions of customers find exactly what they're looking for, all while maintaining our commitment to quality, integrity, and customer satisfaction.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?w=600"
              alt="Our warehouse"
              sx={{
                width: '100%',
                borderRadius: 2,
                boxShadow: 3,
              }}
            />
          </Grid>
        </Grid>
      </Container>

      {/* Features */}
      <Box sx={{ bgcolor: 'grey.50', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 600, textAlign: 'center', mb: 6 }}>
            Why Choose Us
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    transition: 'transform 0.2s',
                    '&:hover': { transform: 'translateY(-4px)' },
                  }}
                >
                  <CardContent>
                    <Avatar
                      sx={{
                        bgcolor: 'primary.light',
                        color: 'primary.main',
                        width: 64,
                        height: 64,
                        mx: 'auto',
                        mb: 2,
                      }}
                    >
                      {feature.icon}
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Stats */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {[
            { number: '10M+', label: 'Happy Customers' },
            { number: '500K+', label: 'Products' },
            { number: '50+', label: 'Countries' },
            { number: '24/7', label: 'Support' },
          ].map((stat, index) => (
            <Grid item xs={6} md={3} key={index}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography
                  variant="h3"
                  sx={{ fontWeight: 700, color: 'primary.main', mb: 1 }}
                >
                  {stat.number}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {stat.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Team */}
      <Box sx={{ bgcolor: 'grey.50', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 600, textAlign: 'center', mb: 6 }}>
            Meet Our Team
          </Typography>
          <Grid container spacing={4}>
            {team.map((member, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card sx={{ textAlign: 'center' }}>
                  <CardContent>
                    <Avatar
                      sx={{
                        bgcolor: 'primary.main',
                        color: 'white',
                        width: 80,
                        height: 80,
                        mx: 'auto',
                        mb: 2,
                        fontSize: '2rem',
                      }}
                    >
                      {member.initial}
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {member.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {member.role}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default About;
