import mongoose from 'mongoose';
import { app } from './app.js';
import Technology from './models/Technology.js';
import { seedTechnologies } from './seed.js';

const PORT = Number(process.env.PORT || 4000);
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/webverse';

async function start() {
  try {
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 4000 });
    const count = await Technology.countDocuments();
    if (!count) await Technology.insertMany(seedTechnologies);
    console.log('MongoDB connected and catalog is ready.');
  } catch (error) {
    console.warn(`MongoDB is unavailable; API will use bundled catalog data. ${error.message}`);
  }
  app.listen(PORT, '0.0.0.0', () => console.log(`WebVerse API listening on ${PORT}`));
}

start();
