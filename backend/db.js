// backend/db.js
require('dotenv').config();
const mongoose = require('mongoose');
const Patient = require('./models/Patient'); // Imported as required by Task 1.3

const MONGO_URI = process.env.MONGO_URI;
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB Atlas connected successfully to UKHospitalData');
  } catch (err) {
    console.error('MongoDB Connection Error:', err.message);
    process.exit(1);
  }
};

module.exports = { connectDB, Patient };