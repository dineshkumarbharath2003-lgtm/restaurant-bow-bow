import express from 'express';
import Content from '../models/Content.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @desc    Get all CMS content
// @route   GET /api/content
// @access  Public
router.get('/', async (req, res) => {
  try {
    // Return all contents as an object { [key]: value }
    const contents = await Content.find({});
    const contentMap = contents.reduce((acc, curr) => {
      acc[curr.key] = curr.value;
      return acc;
    }, {});
    
    res.json(contentMap);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get specific content value by key
// @route   GET /api/content/:key
// @access  Public
router.get('/:key', async (req, res) => {
  try {
    const content = await Content.findOne({ key: req.params.key });
    if (content) {
      res.json({ key: content.key, value: content.value, type: content.type });
    } else {
      res.status(404).json({ message: 'Content not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Upsert (Update or Insert) CMS content
// @route   PUT /api/content/:key
// @access  Private/Admin
router.put('/:key', protect, async (req, res) => {
  try {
    const { value, type } = req.body;
    
    let content = await Content.findOne({ key: req.params.key });
    
    if (content) {
      content.value = value !== undefined ? value : content.value;
      content.type = type || content.type;
      
      const updatedContent = await content.save();
      res.json(updatedContent);
    } else {
      content = new Content({
        key: req.params.key,
        value,
        type: type || 'text'
      });
      const createdContent = await content.save();
      res.status(201).json(createdContent);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
