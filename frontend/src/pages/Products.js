import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link, useLocation } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Chip,
  Rating,
  Pagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Checkbox,
  FormControlLabel,
  Drawer,
  IconButton,
  useTheme,
  useMediaQuery,
  Breadcrumbs,
  Divider,
} from '@mui/material';
import {
  FilterList,
  Close,
  ShoppingCart,
  Sort,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { mockProducts, getAdminProducts, categories } from '../data/mockData';

const Products = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [searchParams, setSearchParams] = useSearchParams();

  const [priceRange, setPriceRange] = useState([0, 3500]);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [inStock, setInStock] = useState(false);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState('-createdAt');

  const { addToCart } = useCart();

  // Add state to force refresh when products are added
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const location = useLocation();

  // Refresh products when navigating back from admin
  useEffect(() => {
    setRefreshTrigger(prev => prev + 1);
  }, [location.pathname]);

  // Only show products that are added by admin
  const adminProducts = useMemo(() => getAdminProducts(), [refreshTrigger]);
  const availableProducts = useMemo(() => 
    adminProducts.length > 0 ? adminProducts : mockProducts.filter(p => p.addedBy === 'admin'),
    [adminProducts, refreshTrigger]
  );
  
  // If no admin products, show message
  const showEmptyState = useMemo(() => adminProducts.length === 0, [adminProducts]);

  const filteredProducts = useMemo(() => {
    let products = [...availableProducts];

    // Filter by category
    const category = searchParams.get('category');
    if (category && category !== 'all') {
      products = products.filter(p => p.category === category);
    }

    // Filter by search
    const search = searchParams.get('search');
    if (search) {
      const searchLower = search.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower) ||
        p.brand.toLowerCase().includes(searchLower)
      );
    }

    // Filter by price
    products = products.filter(
      p => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Filter by in stock
    if (inStock) {
      products = products.filter(p => p.stock > 0);
    }

    // Sort
    switch (sort) {
      case 'price':
        products.sort((a, b) => a.price - b.price);
        break;
      case '-price':
        products.sort((a, b) => b.price - a.price);
        break;
      case '-rating.average':
        products.sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0));
        break;
      case '-soldCount':
        products.sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
        break;
      default:
        products.sort((a, b) => b._id - a._id);
    }

    return products;
  }, [searchParams, priceRange, inStock, sort]);

  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * 12;
    return filteredProducts.slice(start, start + 12);
  }, [filteredProducts, page]);

  const totalPages = Math.ceil(filteredProducts.length / 12);

  const handleCategoryChange = (catId) => {
    if (catId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams);
    setPage(1);
    if (isMobile) setFilterDrawerOpen(false);
  };

  const handleSortChange = (newSort) => {
    setSort(newSort);
  };

  const handlePageChange = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
  };

  const ProductCard = ({ product }) => (
    <Card
      component={Link}
      to={`/products/${product.slug}`}
      sx={{
        textDecoration: 'none',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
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
        {product.originalPrice > product.price && (
          <Chip
            label={`-${Math.round((1 - product.price / product.originalPrice) * 100)}%`}
            color="error"
            size="small"
            sx={{ position: 'absolute', top: 8, left: 8 }}
          />
        )}
        {product.stock === 0 && (
          <Chip
            label="Out of Stock"
            color="default"
            size="small"
            sx={{ position: 'absolute', top: 8, right: 8 }}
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
            color: 'text.primary',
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
      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button
          variant="contained"
          fullWidth
          startIcon={<ShoppingCart />}
          onClick={(e) => {
            e.preventDefault();
            handleAddToCart(product);
          }}
          disabled={product.stock === 0}
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );

  const FilterContent = () => (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
        Filters
      </Typography>

      {/* Categories */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
          Categories
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {categories.map((cat) => (
            <Chip
              key={cat.id}
              label={`${cat.name} (${cat.count})`}
              onClick={() => handleCategoryChange(cat.id)}
              color={searchParams.get('category') === cat.id || (!searchParams.get('category') && cat.id === 'all') ? 'primary' : 'default'}
              variant={searchParams.get('category') === cat.id || (!searchParams.get('category') && cat.id === 'all') ? 'filled' : 'outlined'}
              sx={{ textTransform: 'capitalize' }}
            />
          ))}
        </Box>
      </Box>

      {/* Stock Filter */}
      <Box sx={{ mb: 4 }}>
        <FormControlLabel
          control={
            <Checkbox
              checked={inStock}
              onChange={(e) => {
                setInStock(e.target.checked);
                setPage(1);
              }}
              color="primary"
            />
          }
          label="In Stock Only"
        />
      </Box>

      {/* Price Range */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
          Price Range
        </Typography>
        <Slider
          value={priceRange}
          onChange={(e, newValue) => setPriceRange(newValue)}
          valueLabelDisplay="auto"
          min={0}
          max={3500}
          sx={{ mt: 2 }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
          <Typography variant="body2">${priceRange[0]}</Typography>
          <Typography variant="body2">${priceRange[1]}</Typography>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
          Home
        </Link>
        <Typography color="text.primary">Products</Typography>
        {searchParams.get('category') && (
          <Typography color="text.primary" sx={{ textTransform: 'capitalize' }}>
            {searchParams.get('category')?.replace('-', ' ')}
          </Typography>
        )}
      </Breadcrumbs>

      {/* Search Result */}
      {searchParams.get('search') && (
        <Typography variant="body1" sx={{ mb: 3 }}>
          Search results for "{searchParams.get('search')}"
        </Typography>
      )}

      <Grid container spacing={3}>
        {/* Sidebar - Desktop */}
        {!isMobile && (
          <Grid item md={3}>
            <Card sx={{ p: 3, position: 'sticky', top: 80 }}>
              <FilterContent />
            </Card>
          </Grid>
        )}

        {/* Products Grid */}
        <Grid item xs={12} md={9}>
          {/* Toolbar */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 3,
              flexWrap: 'wrap',
              gap: 2,
            }}
          >
            <Typography variant="body1" color="text.secondary">
              {filteredProducts.length} products found
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {isMobile && (
                <Button
                  variant="outlined"
                  startIcon={<FilterList />}
                  onClick={() => setFilterDrawerOpen(true)}
                >
                  Filters
                </Button>
              )}

              <FormControl size="small" sx={{ minWidth: 150 }}>
                <InputLabel>Sort By</InputLabel>
                <Select
                  value={sort}
                  label="Sort By"
                  onChange={(e) => handleSortChange(e.target.value)}
                >
                  <MenuItem value="-createdAt">Newest First</MenuItem>
                  <MenuItem value="price">Price: Low to High</MenuItem>
                  <MenuItem value="-price">Price: High to Low</MenuItem>
                  <MenuItem value="-rating.average">Top Rated</MenuItem>
                  <MenuItem value="-soldCount">Best Sellers</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>

          {/* Products */}
          {showEmptyState ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h6" sx={{ mb: 2 }}>
                No products available yet
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                The admin hasn't added any products yet. Check back soon!
              </Typography>
            </Box>
          ) : filteredProducts.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h6" sx={{ mb: 2 }}>
                No products found
              </Typography>
              <Button component={Link} to="/products" variant="contained">
                Clear Filters
              </Button>
            </Box>
          ) : (
            <>
              <Grid container spacing={3}>
                {paginatedProducts.map((product) => (
                  <Grid item xs={6} sm={4} lg={3} key={product._id}>
                    <ProductCard product={product} />
                  </Grid>
                ))}
              </Grid>

              {/* Pagination */}
              {totalPages > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                  <Pagination
                    count={totalPages}
                    page={page}
                    onChange={handlePageChange}
                    color="primary"
                    size={isMobile ? 'small' : 'medium'}
                  />
                </Box>
              )}
            </>
          )}
        </Grid>
      </Grid>

      {/* Mobile Filter Drawer */}
      <Drawer
        anchor="left"
        open={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
      >
        <Box sx={{ width: 300, p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6">Filters</Typography>
            <IconButton onClick={() => setFilterDrawerOpen(false)}>
              <Close />
            </IconButton>
          </Box>
          <FilterContent />
        </Box>
      </Drawer>
    </Container>
  );
};

export default Products;
