import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Card, CardContent, Grid, Button, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Chip, IconButton,
  TextField, InputAdornment, Dialog, DialogTitle, DialogContent,
  DialogActions, FormControl, InputLabel, Select, MenuItem, Slider,
  Switch, FormControlLabel, Avatar, Menu, Pagination,
} from '@mui/material';
import {
  Add, Edit, Delete, Search, CloudUpload, MoreVert, Image as ImageIcon,
} from '@mui/icons-material';
import { toast } from 'react-toastify';

// Categories for product
const categories = [
  { value: 'electronics', label: 'Electronics' },
  { value: 'clothing', label: 'Clothing' },
  { value: 'footwear', label: 'Footwear' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'home', label: 'Home & Garden' },
  { value: 'sports', label: 'Sports' },
  { value: 'beauty', label: 'Beauty' },
];

// Initial products (shared state)
let sharedProducts = [
  {
    _id: '1',
    name: 'Apple iPhone 15 Pro Max',
    slug: 'apple-iphone-15-pro-max',
    description: 'The iPhone 15 Pro Max features a titanium design, A17 Pro chip.',
    price: 1199,
    originalPrice: 1299,
    category: 'electronics',
    brand: 'Apple',
    stock: 50,
    images: [{ url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500' }],
    rating: { average: 4.8, count: 1250 },
    isActive: true,
    isFeatured: true,
    addedBy: 'admin',
  },
  {
    _id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    slug: 'samsung-galaxy-s24-ultra',
    description: 'Experience the Galaxy S24 Ultra with stunning display.',
    price: 1299,
    category: 'electronics',
    stock: 45,
    images: [{ url: 'https://images.unsplash.com/photo-1701191036707-11d2728f5d2c?w=500' }],
    rating: { average: 4.7, count: 980 },
    isActive: true,
    isFeatured: true,
    addedBy: 'admin',
  },
  {
    _id: '3',
    name: 'MacBook Pro 14" M3 Max',
    slug: 'macbook-pro-14-m3-max',
    description: 'The most powerful MacBook Pro ever with M3 Max chip.',
    price: 3199,
    category: 'electronics',
    stock: 25,
    images: [{ url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?w=500' }],
    rating: { average: 4.9, count: 650 },
    isActive: true,
    isFeatured: true,
    addedBy: 'admin',
  },
];

const Products = () => {
  const [products, setProducts] = useState(sharedProducts);
  const [search, setSearch] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 99,
    category: 'electronics',
    stock: 10,
    images: [],
    isActive: true,
    isFeatured: false,
  });
  const [imagePreview, setImagePreview] = useState('');

  // Handle form changes
  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Handle price slider
  const handlePriceChange = (e, value) => {
    setFormData(prev => ({ ...prev, price: value }));
  };

  // Handle image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData(prev => ({
          ...prev,
          images: [{ url: reader.result }],
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Open add/edit dialog
  const handleOpenDialog = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description || '',
        price: product.price,
        category: product.category,
        stock: product.stock,
        images: product.images,
        isActive: product.isActive,
        isFeatured: product.isFeatured,
      });
      setImagePreview(product.images?.[0]?.url || '');
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        description: '',
        price: 99,
        category: 'electronics',
        stock: 10,
        images: [],
        isActive: true,
        isFeatured: false,
      });
      setImagePreview('');
    }
    setOpenDialog(true);
  };

  // Close dialog
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingProduct(null);
  };

  // Submit form
  const handleSubmit = () => {
    // Validation
    if (!formData.name || !formData.category || formData.price <= 0) {
      toast.error('Please fill in all required fields!');
      return;
    }

    if (editingProduct) {
      // Update existing product
      const updatedProducts = products.map(p =>
        p._id === editingProduct._id
          ? { ...p, ...formData, slug: formData.name.toLowerCase().replace(/\s+/g, '-') }
          : p
      );
      sharedProducts = updatedProducts;
      setProducts(updatedProducts);
      toast.success('Product updated successfully!');
    } else {
      // Add new product
      const newProduct = {
        _id: Date.now().toString(),
        name: formData.name,
        slug: formData.name.toLowerCase().replace(/\s+/g, '-'),
        description: formData.description,
        price: formData.price,
        originalPrice: formData.price,
        category: formData.category,
        brand: 'AdminBrand',
        stock: formData.stock,
        images: formData.images.length > 0
          ? formData.images
          : [{ url: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500' }],
        rating: { average: 4.0, count: 0 },
        isActive: formData.isActive,
        isFeatured: formData.isFeatured,
        addedBy: 'admin',
      };
      sharedProducts = [newProduct, ...sharedProducts];
      setProducts([...sharedProducts]);
      toast.success('Product added successfully!');
    }

    // Close dialog
    handleCloseDialog();
  };

  // Delete product
  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    const updatedProducts = products.filter(p => p._id !== id);
    sharedProducts = updatedProducts;
    setProducts(updatedProducts);
    toast.success('Product deleted successfully!');
    setAnchorEl(null);
  };

  // Menu handlers
  const handleMenuOpen = (event, product) => {
    setAnchorEl(event.currentTarget);
    setSelectedProduct(product);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedProduct(null);
  };

  // Filter products
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>Products</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpenDialog()}>
          Add Product
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary">Total Products</Typography>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>{products.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary">Active</Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'success.main' }}>
                {products.filter(p => p.isActive).length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary">Featured</Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'warning.main' }}>
                {products.filter(p => p.isFeatured).length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary">Out of Stock</Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'error.main' }}>
                {products.filter(p => p.stock === 0).length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            fullWidth
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start"><Search /></InputAdornment>,
            }}
          />
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Stock</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product._id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar
                        variant="rounded"
                        src={product.images?.[0]?.url}
                        alt={product.name}
                        sx={{ width: 50, height: 50, bgcolor: 'grey.100' }}
                      >
                        <ImageIcon color="action" />
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>{product.name}</Typography>
                        {product.isFeatured && (
                          <Chip label="Featured" size="small" color="warning" sx={{ height: 20, fontSize: '0.7rem' }} />
                        )}
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ textTransform: 'capitalize' }}>{product.category}</TableCell>
                  <TableCell>${product.price.toFixed(2)}</TableCell>
                  <TableCell>
                    <Chip
                      label={product.stock}
                      color={product.stock === 0 ? 'error' : product.stock < 20 ? 'warning' : 'success'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={product.isActive ? 'Active' : 'Inactive'}
                      color={product.isActive ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={(e) => handleMenuOpen(e, product)}>
                      <MoreVert />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Actions Menu */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={() => { handleOpenDialog(selectedProduct); handleMenuClose(); }}>
          <Edit sx={{ mr: 1 }} fontSize="small" /> Edit
        </MenuItem>
        <MenuItem onClick={() => handleDelete(selectedProduct?._id)} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1 }} fontSize="small" /> Delete
        </MenuItem>
      </Menu>

      {/* Add/Edit Product Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </Typography>
        </DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={3}>
            {/* Image Upload */}
            <Grid item xs={12} md={4}>
              <Box
                sx={{
                  border: '2px dashed',
                  borderColor: 'grey.300',
                  borderRadius: 2,
                  p: 3,
                  textAlign: 'center',
                  cursor: 'pointer',
                  '&:hover': { borderColor: 'primary.main', bgcolor: 'grey.50' },
                  position: 'relative',
                }}
                component="label"
              >
                <input type="file" accept="image/*" hidden onChange={handleImageChange} />
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    style={{ maxWidth: '100%', maxHeight: 200, objectFit: 'contain' }}
                  />
                ) : (
                  <>
                    <CloudUpload sx={{ fontSize: 48, color: 'grey.400', mb: 1 }} />
                    <Typography variant="body2" color="text.secondary">Upload product image</Typography>
                  </>
                )}
              </Box>
            </Grid>

            {/* Form Fields */}
            <Grid item xs={12} md={8}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth label="Product Name" name="name" value={formData.name}
                    onChange={handleChange} required
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth label="Description" name="description" value={formData.description}
                    onChange={handleChange} multiline rows={3}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth required>
                    <InputLabel>Category</InputLabel>
                    <Select
                      name="category" value={formData.category} onChange={handleChange}
                      label="Category"
                    >
                      {categories.map((cat) => (
                        <MenuItem key={cat.value} value={cat.value}>{cat.label}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth label="Stock" name="stock" type="number" value={formData.stock}
                    onChange={handleChange} required
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Price: ${formData.price.toFixed(2)}
                  </Typography>
                  <Slider
                    value={formData.price} onChange={handlePriceChange}
                    min={0} max={1000} step={1} valueLabelDisplay="auto"
                    valueLabelFormat={(v) => `$${v}`}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControlLabel
                    control={<Switch name="isActive" checked={formData.isActive} onChange={handleChange} />}
                    label="Active"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <FormControlLabel
                    control={<Switch name="isFeatured" checked={formData.isFeatured} onChange={handleChange} />}
                    label="Featured"
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={handleCloseDialog} variant="outlined">Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingProduct ? 'Update' : 'Add'} Product
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Products;
