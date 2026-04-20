import express from 'express';
import Reservation from '../models/Reservation.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @desc    Create a reservation
// @route   POST /api/reservations
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { name, phone, date, time, guests } = req.body;

    const reservation = new Reservation({
      name,
      phone,
      date,
      time,
      guests
    });

    const createdReservation = await reservation.save();
    res.status(201).json(createdReservation);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get all reservations
// @route   GET /api/reservations
// @access  Private/Admin
router.get('/', protect, async (req, res) => {
  try {
    const reservations = await Reservation.find({}).sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update reservation status
// @route   PUT /api/reservations/:id
// @access  Private/Admin
router.put('/:id', protect, async (req, res) => {
  try {
    const { status } = req.body;

    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
      reservation.status = status || reservation.status;
      const updatedReservation = await reservation.save();
      res.json(updatedReservation);
    } else {
      res.status(404).json({ message: 'Reservation not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
