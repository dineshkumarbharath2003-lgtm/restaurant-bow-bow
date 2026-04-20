import express from 'express';
import Menu from '../models/Menu.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @desc    Get all menu items
// @route   GET /api/menu
// @access  Public
router.get('/', async (req, res) => {
  try {
    const query = req.query.category ? { category: req.query.category } : {};
    const menuItems = await Menu.find(query).populate('category', 'name');
    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Create a menu item
// @route   POST /api/menu
// @access  Private/Admin
router.post('/', protect, async (req, res) => {
  try {
    const { name, description, price, category, image, isAvailable, isFeatured, tags } = req.body;

    const menuItem = new Menu({
      name,
      description,
      price,
      category,
      image,
      isAvailable,
      isFeatured,
      tags
    });

    const createdMenuItem = await menuItem.save();
    res.status(201).json(createdMenuItem);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update a menu item
// @route   PUT /api/menu/:id
// @access  Private/Admin
router.put('/:id', protect, async (req, res) => {
  try {
    const { name, description, price, category, image, isAvailable, isFeatured, tags } = req.body;

    const menuItem = await Menu.findById(req.params.id);

    if (menuItem) {
      menuItem.name = name || menuItem.name;
      menuItem.description = description || menuItem.description;
      menuItem.price = price || menuItem.price;
      menuItem.category = category || menuItem.category;
      menuItem.image = image || menuItem.image;
      menuItem.isAvailable = isAvailable !== undefined ? isAvailable : menuItem.isAvailable;
      menuItem.isFeatured = isFeatured !== undefined ? isFeatured : menuItem.isFeatured;
      menuItem.tags = tags || menuItem.tags;

      const updatedMenuItem = await menuItem.save();
      res.json(updatedMenuItem);
    } else {
      res.status(404).json({ message: 'Menu item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Delete a menu item
// @route   DELETE /api/menu/:id
// @access  Private/Admin
router.delete('/:id', protect, async (req, res) => {
  try {
    const menuItem = await Menu.findById(req.params.id);

    if (menuItem) {
      await menuItem.deleteOne();
      res.json({ message: 'Menu item removed' });
    } else {
      res.status(404).json({ message: 'Menu item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
