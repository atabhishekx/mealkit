const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

// Middleware to check admin authentication
const checkAdmin = async (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ success: false, message: 'Not authenticated. Please login.' });
  }

  try {
    // Check if user is admin
    const user = await User.findById(req.session.userId);
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Admin access required.' });
    }
    next();
  } catch (error) {
    console.error('Admin check error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Dashboard - Get overview stats
router.get('/dashboard', checkAdmin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(5).populate('userId', 'username').populate('items.productId', 'name');

    // Calculate total revenue
    const orders = await Order.find();
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue,
        recentOrders
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Products Management
router.get('/products', checkAdmin, async (req, res) => {
  try {
    const products = await Product.find();
    res.json({ success: true, products });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/products', checkAdmin, async (req, res) => {
  try {
    const { name, description, price, category, image, recipe } = req.body;

    // Parse the recipe JSON
    let recipeData;
    try {
      recipeData = JSON.parse(recipe);
    } catch (error) {
      return res.status(400).json({ success: false, message: 'Invalid recipe JSON' });
    }

    const newProduct = new Product({
      name,
      description,
      price,
      category,
      image: image || 'default-meal.jpg',
      cookTime: recipeData.cookTime || '20 mins',
      difficulty: recipeData.difficulty || 'easy',
      serves: recipeData.serves || 2,
      ingredients: recipeData.ingredients || [],
      spiceMix: recipeData.spiceMix || 'Included',
      recipeSteps: recipeData.recipeSteps || [],
      nutritionInfo: recipeData.nutritionInfo || {}
    });

    await newProduct.save();
    res.json({ success: true, message: 'Product added successfully', product: newProduct });
  } catch (error) {
    console.error('Error adding product:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.put('/products/:id', checkAdmin, async (req, res) => {
  try {
    const { name, description, price, category, image, recipe } = req.body;

    let updateData = { name, description, price, category, image };

    // If recipe is provided, parse and update recipe fields
    if (recipe) {
      let recipeData;
      try {
        recipeData = JSON.parse(recipe);
      } catch (error) {
        return res.status(400).json({ success: false, message: 'Invalid recipe JSON' });
      }

      updateData = {
        ...updateData,
        cookTime: recipeData.cookTime,
        difficulty: recipeData.difficulty,
        serves: recipeData.serves,
        ingredients: recipeData.ingredients,
        spiceMix: recipeData.spiceMix,
        recipeSteps: recipeData.recipeSteps,
        nutritionInfo: recipeData.nutritionInfo
      };
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, message: 'Product updated successfully', product: updatedProduct });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.delete('/products/:id', checkAdmin, async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Orders Management
router.get('/orders', checkAdmin, async (req, res) => {
  try {
    const orders = await Order.find().populate('userId', 'username email').populate('items.productId', 'name').sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.put('/orders/:id/status', checkAdmin, async (req, res) => {
  try {
    const { orderStatus } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.json({ success: true, message: 'Order status updated successfully', order: updatedOrder });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Users Management
router.get('/users', checkAdmin, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json({ success: true, users });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.put('/users/:id/role', checkAdmin, async (req, res) => {
  try {
    const { role } = req.body;

    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ success: false, message: 'Invalid role' });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, message: 'User role updated successfully', user: updatedUser });
  } catch (error) {
    console.error('Error updating user role:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.delete('/users/:id', checkAdmin, async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;