import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Divider,
  Avatar,
  Menu,
  MenuItem,
  useMediaQuery,
  useTheme,
  Container,
  InputBase,
  alpha,
  Chip
} from '@mui/material';
import {
  Menu as MenuIcon,
  ShoppingCart,
  Search,
  Person,
  Favorite,
  Home,
  Category,
  Info,
  ContactMail,
  Logout,
  Dashboard,
  AdminPanelSettings
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Header = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const { getItemCount } = useCart();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const itemCount = getItemCount();

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleMenuClose();
    navigate('/');
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const menuItems = [
    { text: 'Home', icon: <Home />, path: '/' },
    { text: 'Products', icon: <Category />, path: '/products' },
    { text: 'About', icon: <Info />, path: '/about' },
    { text: 'Contact', icon: <ContactMail />, path: '/contact' },
  ];

  const userMenuItems = [
    { text: 'Profile', icon: <Person />, path: '/profile' },
    { text: 'Orders', icon: <ShoppingCart />, path: '/orders' },
    { text: 'Wishlist', icon: <Favorite />, path: '/wishlist' },
    ...(isAdmin ? [{ text: 'Dashboard', icon: <Dashboard />, path: '/admin' }] : []),
  ];

  return (
    <>
      <AppBar position="sticky" color="default" sx={{ bgcolor: 'white' }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            {/* Logo */}
            <Typography
              variant="h5"
              component={Link}
              to="/"
              sx={{
                fontWeight: 700,
                color: 'primary.main',
                textDecoration: 'none',
                mr: 2
              }}
            >
              ShopEase
            </Typography>

            {/* Search Bar - Desktop */}
            {!isMobile && (
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.common.black, 0.04),
                  '&:hover': {
                    bgcolor: alpha(theme.palette.common.black, 0.08),
                  },
                  mr: 2,
                  ml: 4,
                  width: '100%',
                  maxWidth: 400,
                }}
              >
                <Box
                  sx={{
                    px: 2,
                    height: '100%',
                    position: 'absolute',
                    pointerEvents: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Search color="action" />
                </Box>
                <InputBase
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleSearch}
                  sx={{
                    color: 'inherit',
                    '& .MuiInputBase-input': {
                      py: 1,
                      pl: 6,
                      pr: 2,
                      width: '100%',
                    },
                  }}
                />
              </Box>
            )}

            {/* Spacer */}
            <Box sx={{ flexGrow: 1 }} />

            {/* Desktop Navigation */}
            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 1, mr: 2 }}>
                {menuItems.map((item) => (
                  <Button
                    key={item.text}
                    component={Link}
                    to={item.path}
                    color="inherit"
                    startIcon={item.icon}
                  >
                    {item.text}
                  </Button>
                ))}
              </Box>
            )}

            {/* Icons */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton
                component={Link}
                to="/cart"
                color="inherit"
                aria-label="cart"
              >
                <Badge badgeContent={itemCount} color="primary">
                  <ShoppingCart />
                </Badge>
              </IconButton>

              {isAuthenticated ? (
                <>
                  <IconButton onClick={handleMenuOpen} color="inherit">
                    <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                      {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </Avatar>
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                    PaperProps={{
                      sx: { width: 200, mt: 1 }
                    }}
                  >
                    <Box sx={{ px: 2, py: 1 }}>
                      <Typography variant="subtitle2">{user?.name}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {user?.email}
                      </Typography>
                    </Box>
                    <Divider />
                    {userMenuItems.map((item) => (
                      <MenuItem
                        key={item.text}
                        component={Link}
                        to={item.path}
                        onClick={handleMenuClose}
                      >
                        <ListItemIcon>{item.icon}</ListItemIcon>
                        {item.text}
                      </MenuItem>
                    ))}
                    <Divider />
                    <MenuItem onClick={handleLogout}>
                      <ListItemIcon><Logout /></ListItemIcon>
                      Logout
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    component={Link}
                    to="/login"
                    variant="outlined"
                    color="primary"
                    size="small"
                  >
                    Login
                  </Button>
                  {!isMobile && (
                    <Button
                      component={Link}
                      to="/register"
                      variant="contained"
                      color="primary"
                      size="small"
                    >
                      Sign Up
                    </Button>
                  )}
                </Box>
              )}

              {/* Mobile Menu Toggle */}
              {isMobile && (
                <IconButton
                  color="inherit"
                  aria-label="menu"
                  onClick={handleMobileMenuToggle}
                >
                  <MenuIcon />
                </IconButton>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Menu Drawer */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={handleMobileMenuToggle}
      >
        <Box sx={{ width: 280 }} role="presentation">
          {/* Search - Mobile */}
          <Box sx={{ p: 2 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                bgcolor: alpha(theme.palette.common.black, 0.04),
                borderRadius: 2,
                p: 1,
              }}
            >
              <Search color="action" sx={{ mr: 1 }} />
              <InputBase
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleSearch}
                fullWidth
              />
            </Box>
          </Box>

          <Divider />

          {/* Navigation Links */}
          <List>
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding>
                <ListItemButton
                  component={Link}
                  to={item.path}
                  onClick={handleMobileMenuToggle}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider />

          {/* User Menu */}
          {isAuthenticated ? (
            <>
              <List>
                {userMenuItems.map((item) => (
                  <ListItem key={item.text} disablePadding>
                    <ListItemButton
                      component={Link}
                      to={item.path}
                      onClick={handleMobileMenuToggle}
                    >
                      <ListItemIcon>{item.icon}</ListItemIcon>
                      <ListItemText primary={item.text} />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
              <Divider />
              <List>
                <ListItem disablePadding>
                  <ListItemButton onClick={handleLogout}>
                    <ListItemIcon><Logout /></ListItemIcon>
                    <ListItemText primary="Logout" />
                  </ListItemButton>
                </ListItem>
              </List>
            </>
          ) : (
            <Box sx={{ p: 2 }}>
              <Button
                component={Link}
                to="/login"
                variant="outlined"
                color="primary"
                fullWidth
                onClick={handleMobileMenuToggle}
                sx={{ mb: 1 }}
              >
                Login
              </Button>
              <Button
                component={Link}
                to="/register"
                variant="contained"
                color="primary"
                fullWidth
                onClick={handleMobileMenuToggle}
              >
                Sign Up
              </Button>
            </Box>
          )}
        </Box>
      </Drawer>
    </>
  );
};

export default Header;
