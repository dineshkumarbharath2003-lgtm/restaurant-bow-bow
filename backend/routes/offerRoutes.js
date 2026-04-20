import express from 'express';
import Offer from '../models/Offer.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @desc    Get all active offers (for frontend)
// @route   GET /api/offers
// @access  Public
router.get('/', async (req, res) => {
  try {
    const isPublic = !req.headers.authorization;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const query = isPublic ? { isActive: true, validUntil: { $gte: today } } : {};
    
    const offers = await Offer.find(query).sort({ validUntil: 1 });
    res.json(offers);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Create an offer
// @route   POST /api/offers
// @access  Private/Admin
router.post('/', protect, async (req, res) => {
  try {
    const offer = new Offer(req.body);
    const createdOffer = await offer.save();
    res.status(201).json(createdOffer);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update an offer
// @route   PUT /api/offers/:id
// @access  Private/Admin
router.put('/:id', protect, async (req, res) => {
  try {
    const offer = await Offer.findById(req.params.id);

    if (offer) {
      Object.assign(offer, req.body);
      const updatedOffer = await offer.save();
      res.json(updatedOffer);
    } else {
      res.status(404).json({ message: 'Offer not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Delete an offer
// @route   DELETE /api/offers/:id
// @access  Private/Admin
router.delete('/:id', protect, async (req, res) => {
  try {
    const offer = await Offer.findById(req.params.id);

    if (offer) {
      await offer.deleteOne();
      res.json({ message: 'Offer removed' });
    } else {
      res.status(404).json({ message: 'Offer not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
