import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Parking from './models/Parking.js';
dotenv.config();
await mongoose.connect(process.env.MONGO_URI);
await User.deleteMany({ email: 'admin@parking.local' });
await User.create({ name: 'Parking Admin', email: 'admin@parking.local', password: await bcrypt.hash('Admin123!', 12), role: 'admin' });
if (await Parking.countDocuments() === 0) {
  await Parking.insertMany([
    { name: 'City Centre Parking', address: 'Salt Lake, Kolkata', latitude: 22.5867, longitude: 88.4172, pricePerHour: 30, slots: Array.from({length: 12}, (_,i)=>({number:`A${i+1}`})) },
    { name: 'Park Street Parking', address: 'Park Street, Kolkata', latitude: 22.5535, longitude: 88.3520, pricePerHour: 40, slots: Array.from({length: 10}, (_,i)=>({number:`B${i+1}`})) },
    { name: 'Howrah Station Parking', address: 'Howrah, Kolkata', latitude: 22.5839, longitude: 88.3428, pricePerHour: 25, slots: Array.from({length: 15}, (_,i)=>({number:`C${i+1}`})) }
  ]);
}
console.log('Seed complete. Admin: admin@parking.local / Admin123!');
await mongoose.disconnect();
