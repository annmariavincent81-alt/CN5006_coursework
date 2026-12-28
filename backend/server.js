// backend/server.js
const express = require('express');
const cors = require('cors');
const Patient = require('./models/Patient'); // Task 1.2
const { connectDB } = require('./db');     // Task 1.3

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Test route
app.get('/', (req, res) => {
  res.send('CN5006 Hospital REST API is running');
});

// TASK 1.5: POST - Add a new patient record (all 12 fields)
app.post('/api/patients/add', async (req, res) => {
  try {
    const newPatient = new Patient({
      PatientID: req.body.PatientID,
      PatientName: req.body.PatientName,
      Age: Number(req.body.Age),
      Gender: req.body.Gender,
      City: req.body.City,
      Department: req.body.Department,
      AdmissionDate: req.body.AdmissionDate,
      Diagnosis: req.body.Diagnosis,
      DoctorAssigned: req.body.DoctorAssigned,
      Status: req.body.Status,
      LengthOfStay: Number(req.body.LengthOfStay),
      TreatmentCost: Number(req.body.TreatmentCost)
    });

    const savedPatient = await newPatient.save();
    res.status(201).json({
      message: 'Patient record added successfully',
      data: savedPatient
    });
  } catch (err) {
    res.status(400).json({
      message: 'Error adding patient record',
      error: err.message
    });
  }
});

// --- Members 2, 3, and 4 will add their endpoints (1.6 - 1.11) below ---

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});