import { Router } from 'express';
import Parking from '../models/Parking.js';
const router = Router();

router.get('/', async (req, res) => {
  const filter = {};
  if (req.query.search) filter.$or = [
    { name: { $regex: req.query.search, $options: 'i' } },
    { address: { $regex: req.query.search, $options: 'i' } }
  ];
  const places = await Parking.find(filter).sort({ createdAt: -1 });
  res.json(places.map(p => ({
    ...p.toObject(),
    availableCount: p.slots.filter(s => s.status === 'available').length,
    totalCount: p.slots.length
  })));
});
router.get('/:id', async (req, res) => {
  const place = await Parking.findById(req.params.id);
  if (!place) return res.status(404).json({ message: 'Parking location not found' });
  res.json(place);
});
export default router;
