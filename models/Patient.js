// backend/models/Patient.js
const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
  PatientID: {
    type: String,
    required: true,
    unique: true
  },
  PatientName: {
    type: String,
    required: true
  },
  Age: {
    type: Number,
    required: true,
    min: 0
  },
  Gender: {
    type: String,
    required: true,
    enum: ['Male', 'Female', 'Other']
  },
  City: {
    type: String,
    required: true
  },
  Department: {
    type: String,
    required: true
  },
  AdmissionDate: {
    type: String, // Matches "27/01/2026" string format in your imported CSV
    required: true
  },
  Diagnosis: {
    type: String,
    required: true
  },
  DoctorAssigned: {
    type: String,
    required: true
  },
  Status: {
    type: String,
    required: true,
    enum: ['Admitted', 'Discharged', 'Under Treatment']
  },
  LengthOfStay: {
    type: Number,
    required: true,
    min: 0
  },
  TreatmentCost: {
    type: Number,
    required: true,
    min: 0
  }
});

// 3rd argument 'PatientData' matches your exact MongoDB Atlas collection name
const Patient = mongoose.model('Patient', PatientSchema, 'PatientData');

module.exports = Patient;