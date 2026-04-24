const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Get all products with search, filter, and sort
router.get('/', async (req, res) => {
  try {
    const { 
      category, 
      search, 
      cuisine, 
      dietary, 
      minPrice, 
      maxPrice, 
      sortBy = 'name',
      page = 1,
      limit = 12
    } = req.query;

    let filter = {};

    // Category filter
    if (category && category !== 'all') {
      const validCategories = ['vegetarian', 'non-vegetarian', 'vegan'];
      if (!validCategories.includes(category)) {
        return res.status(400).json({ success: false, message: 'Invalid category' });
      }
      filter.category = category;
    }

    // Search by meal name, ingredients, or cuisine
    if (search && search.trim()) {
      filter.$text = { $search: search.trim() };
    }

    // Cuisine filter
    if (cuisine && cuisine.trim()) {
      filter.cuisine = new RegExp(cuisine, 'i');
    }

    // Dietary restrictions filter
    if (dietary && dietary.length > 0) {
      const dietaryArray = Array.isArray(dietary) ? dietary : [dietary];
      filter.dietaryRestrictions = { $in: dietaryArray };
    }

    // Price range filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) {
        filter.price.$gte = parseFloat(minPrice);
      }
      if (maxPrice) {
        filter.price.$lte = parseFloat(maxPrice);
      }
    }

    // Determine sort order
    let sort = {};
    switch (sortBy) {
      case 'price-asc':
        sort = { price: 1 };
        break;
      case 'price-desc':
        sort = { price: -1 };
        break;
      case 'popularity':
        sort = { totalOrders: -1 };
        break;
      case 'rating':
        sort = { rating: -1 };
        break;
      case 'newest':
        sort = { createdAt: -1 };
        break;
      case 'name':
      default:
        sort = { name: 1 };
    }

    // Calculate pagination
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, Math.min(50, parseInt(limit) || 12));
    const skip = (pageNum - 1) * limitNum;

    // Execute query
    const products = await Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limitNum)
      .lean();

    // Get total count for pagination
    const totalCount = await Product.countDocuments(filter);

    res.json({
      success: true,
      products,
      pagination: {
        currentPage: pageNum,
        pageSize: limitNum,
        totalCount,
        totalPages: Math.ceil(totalCount / limitNum)
      }
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get filters metadata
router.get('/filters/options', async (req, res) => {
  try {
    const cuisines = await Product.distinct('cuisine');
    const dietaryOptions = ['vegan', 'gluten-free', 'keto', 'dairy-free', 'nut-free'];
    
    // Get min and max prices
    const priceStats = await Product.aggregate([
      { $group: { _id: null, minPrice: { $min: '$price' }, maxPrice: { $max: '$price' } } }
    ]);

    const { minPrice = 0, maxPrice = 1000 } = priceStats[0] || {};

    res.json({
      success: true,
      cuisines,
      dietaryOptions,
      priceRange: { min: minPrice, max: maxPrice }
    });
  } catch (error) {
    console.error('Error fetching filter options:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    // Validate MongoDB ID format
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ success: false, message: 'Invalid product ID' });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, product });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Add new product (admin only - for demo)
router.post('/', async (req, res) => {
  try {
    const { name, description, price, category } = req.body;

    // Validate required fields
    if (!name || !description || !price || !category) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    // Validate data types and values
    if (typeof price !== 'number' || price <= 0) {
      return res.status(400).json({ success: false, message: 'Price must be a positive number' });
    }

    const validCategories = ['vegetarian', 'non-vegetarian', 'vegan'];
    if (!validCategories.includes(category)) {
      return res.status(400).json({ success: false, message: 'Invalid category' });
    }

    if (name.length < 3 || name.length > 100) {
      return res.status(400).json({ success: false, message: 'Product name must be between 3-100 characters' });
    }

    const productData = req.body;
    const newProduct = new Product(productData);
    await newProduct.save();
    res.json({ success: true, message: 'Product added successfully', product: newProduct });
  } catch (error) {
    console.error('Error adding product:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
