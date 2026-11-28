import { Router } from 'express';
import Parking from '../models/Parking.js';
import Booking from '../models/Booking.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = Router();
router.use(protect, adminOnly);

router.get('/stats', async (_req, res) => {
  const [locations, bookings, users] = await Promise.all([
    Parking.countDocuments(), Booking.countDocuments({ status: 'confirmed' }),
    (await import('../models/User.js')).default.countDocuments({ role: 'user' })
  ]);
  const places = await Parking.find();
  const totalSlots = places.reduce((n, p) => n + p.slots.length, 0);
  const availableSlots = places.reduce((n, p) => n + p.slots.filter(s => s.status === 'available').length, 0);
  res.json({ locations, bookings, users, totalSlots, availableSlots });
});

router.post('/parking', async (req, res) => {
  const { name, address, latitude, longitude, pricePerHour, slotCount } = req.body;
  if (!name || !address || !Number.isFinite(Number(latitude)) || !Number.isFinite(Number(longitude)) ||
      Number(pricePerHour) < 0 || !Number.isInteger(Number(slotCount)) || Number(slotCount) < 1 || Number(slotCount) > 200)
    return res.status(400).json({ message: 'Provide valid location details and 1–200 slots' });
  const slots = Array.from({ length: Number(slotCount) }, (_, i) => ({ number: `A${i + 1}`, status: 'available' }));
  const place = await Parking.create({ name, address, latitude: Number(latitude), longitude: Number(longitude), pricePerHour: Number(pricePerHour), slots });
  res.status(201).json(place);
});

router.get('/bookings', async (_req, res) => {
  res.json(await Booking.find().populate('user', 'name email').populate('parking', 'name address').sort({ createdAt: -1 }));
});
export default router;
