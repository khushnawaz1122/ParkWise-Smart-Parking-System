import { Router } from 'express';
import mongoose from 'mongoose';
import Booking from '../models/Booking.js';
import Parking from '../models/Parking.js';
import { protect } from '../middleware/auth.js';
const router = Router();
router.use(protect);

router.get('/mine', async (req, res) => {
  const rows = await Booking.find({ user: req.user._id }).populate('parking', 'name address').sort({ createdAt: -1 });
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { parkingId, slotId, startTime, endTime } = req.body;
  if (!mongoose.isValidObjectId(parkingId) || !mongoose.isValidObjectId(slotId))
    return res.status(400).json({ message: 'Invalid parking location or slot' });
  const start = new Date(startTime), end = new Date(endTime);
  if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime()) || start <= new Date() || end <= start)
    return res.status(400).json({ message: 'Choose a future start time and a later end time' });

  const parking = await Parking.findById(parkingId);
  if (!parking) return res.status(404).json({ message: 'Parking location not found' });
  const slot = parking.slots.id(slotId);
  if (!slot) return res.status(404).json({ message: 'Parking slot not found' });

  const conflict = await Booking.findOne({
    parking: parkingId, slotId, status: 'confirmed',
    startTime: { $lt: end }, endTime: { $gt: start }
  });
  if (conflict) return res.status(409).json({ message: 'This slot is already booked for that time' });

  const hours = Math.ceil((end - start) / 3600000);
  const booking = await Booking.create({
    user: req.user._id, parking: parkingId, slotId, slotNumber: slot.number,
    startTime: start, endTime: end, totalPrice: hours * parking.pricePerHour
  });
  res.status(201).json(await booking.populate('parking', 'name address'));
});

router.patch('/:id/cancel', async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin')
    return res.status(403).json({ message: 'You cannot cancel this booking' });
  if (booking.status === 'cancelled') return res.json(booking);
  booking.status = 'cancelled';
  await booking.save();
  res.json(booking);
});
export default router;
