import mongoose from 'mongoose';
const slotSchema = new mongoose.Schema({
  number: { type: String, required: true },
  status: { type: String, enum: ['available', 'occupied'], default: 'available' }
});
const parkingSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  address: { type: String, required: true },
  city: { type: String, default: 'Kolkata' },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  pricePerHour: { type: Number, required: true, min: 0 },
  slots: [slotSchema]
}, { timestamps: true });
export default mongoose.model('Parking', parkingSchema);
