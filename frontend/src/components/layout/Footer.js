import React from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  TextField,
  Button,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  YouTube,
  Email,
  Phone,
  LocationOn,
} from '@mui/icons-material';

const Footer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const footerLinks = {
    shop: [
      { text: 'All Products', path: '/products' },
      { text: 'New Arrivals', path: '/products?featured=true' },
      { text: 'Best Sellers', path: '/products?sort=-soldCount' },
      { text: 'Sale', path: '/products?sale=true' },
    ],
    support: [
      { text: 'Contact Us', path: '/contact' },
      { text: 'FAQs', path: '#' },
      { text: 'Shipping Info', path: '#' },
      { text: 'Returns', path: '#' },
    ],
    company: [
      { text: 'About Us', path: '/about' },
      { text: 'Careers', path: '#' },
      { text: 'Press', path: '#' },
      { text: 'Blog', path: '#' },
    ],
    legal: [
      { text: 'Privacy Policy', path: '#' },
      { text: 'Terms of Service', path: '#' },
      { text: 'Cookie Policy', path: '#' },
    ],
  };

  const socialLinks = [
    { icon: <Facebook />, label: 'Facebook', url: '#' },
    { icon: <Twitter />, label: 'Twitter', url: '#' },
    { icon: <Instagram />, label: 'Instagram', url: '#' },
    { icon: <YouTube />, label: 'YouTube', url: '#' },
  ];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'grey.900',
        color: 'grey.300',
        pt: 6,
        pb: 3,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Brand and Newsletter */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="h5"
              sx={{ fontWeight: 700, color: 'white', mb: 2 }}
            >
              ShopEase
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, maxWidth: 300 }}>
              Your one-stop shop for everything you need. Quality products,
              competitive prices, and excellent customer service.
            </Typography>
            <Typography variant="subtitle2" sx={{ mb: 1, color: 'white' }}>
              Subscribe to our newsletter
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <TextField
                size="small"
                placeholder="Enter your email"
                variant="outlined"
                sx={{
                  bgcolor: 'grey.800',
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    '& fieldset': { borderColor: 'grey.700' },
                    '&:hover fieldset': { borderColor: 'grey.600' },
                    '&.Mui-focused fieldset': { borderColor: 'primary.main' },
                  },
                }}
              />
              <Button
                variant="contained"
                color="primary"
                size="small"
                sx={{ minWidth: 'auto', px: 2 }}
              >
                Subscribe
              </Button>
            </Box>
          </Grid>

          {/* Footer Links */}
          <Grid item xs={6} md={2}>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: 'white', mb: 2 }}
            >
              Shop
            </Typography>
            <Box component="nav" sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {footerLinks.shop.map((link) => (
                <Link
                  key={link.text}
                  to={link.path}
                  style={{
                    color: 'inherit',
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                  }}
                >
                  {link.text}
                </Link>
              ))}
            </Box>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: 'white', mb: 2 }}
            >
              Support
            </Typography>
            <Box component="nav" sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {footerLinks.support.map((link) => (
                <Link
                  key={link.text}
                  to={link.path}
                  style={{
                    color: 'inherit',
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                  }}
                >
                  {link.text}
                </Link>
              ))}
            </Box>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: 'white', mb: 2 }}
            >
              Company
            </Typography>
            <Box component="nav" sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {footerLinks.company.map((link) => (
                <Link
                  key={link.text}
                  to={link.path}
                  style={{
                    color: 'inherit',
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                  }}
                >
                  {link.text}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} md={2}>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, color: 'white', mb: 2 }}
            >
              Contact
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Phone fontSize="small" />
                <Typography variant="body2">+1 (555) 123-4567</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Email fontSize="small" />
                <Typography variant="body2">support@shopease.com</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                <LocationOn fontSize="small" sx={{ mt: 0.25 }} />
                <Typography variant="body2">
                  123 Commerce Street, New York, NY 10001
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'grey.700' }} />

        {/* Bottom Section */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="body2">
            © {new Date().getFullYear()} ShopEase. All rights reserved.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            {footerLinks.legal.map((link) => (
              <Link
                key={link.text}
                to={link.path}
                style={{
                  color: 'inherit',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                }}
              >
                {link.text}
              </Link>
            ))}
          </Box>

          <Box sx={{ display: 'flex', gap: 1 }}>
            {socialLinks.map((social) => (
              <IconButton
                key={social.label}
                component="a"
                href={social.url}
                aria-label={social.label}
                sx={{
                  color: 'grey.400',
                  '&:hover': { color: 'white' },
                }}
              >
                {social.icon}
              </IconButton>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
