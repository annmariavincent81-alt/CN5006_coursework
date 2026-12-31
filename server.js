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

//task 1.6: POST - updating a single record. 
app.post('/api/patients/update', async (req, res) => {
  try {
    const { PatientID, ...updateFields } = req.body;

    if (!PatientID) {
      return res.status(400).json({
        message: 'PatientID is required to update a record'
      });
    }

    // Convert numeric fields if they are included in the update
    if (updateFields.Age !== undefined) updateFields.Age = Number(updateFields.Age);
    if (updateFields.LengthOfStay !== undefined) updateFields.LengthOfStay = Number(updateFields.LengthOfStay);
    if (updateFields.TreatmentCost !== undefined) updateFields.TreatmentCost = Number(updateFields.TreatmentCost);

    const updatedPatient = await Patient.findOneAndUpdate(
      { PatientID: PatientID },
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    if (!updatedPatient) {
      return res.status(404).json({
        message: `No patient found with PatientID: ${PatientID}`
      });
    }

    res.status(200).json({
      message: 'Patient record updated successfully',
      data: updatedPatient
    });
  } catch (err) {
    res.status(400).json({
      message: 'Error updating patient record',
      error: err.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// TASK 1.7: POST - Delete patient records
app.post('/api/patients/delete', async (req, res) => {
  try {
    const { City, Status } = req.body;

    const result = await Patient.deleteMany({
      City: City,
      Status: Status
    });

    res.status(200).json({
      message: 'Patient records deleted successfully',
      deletedCount: result.deletedCount
    });

  } catch (err) {
    res.status(400).json({
      message: 'Error deleting patient records',
      error: err.message
    });
  }
});

// TASK 1.8: GET - Department statistics
app.get('/api/patients/department-stats', async (req, res) => {
  try {
    const { Department } = req.query;

    const result = await Patient.aggregate([
      { $match: { Department: Department } },
      {
        $group: {
          _id: '$Department',
          TotalTreatmentCost: { $sum: '$TreatmentCost' },
          AverageLengthOfStay: { $avg: '$LengthOfStay' }
        }
      }
    ]);

    res.status(200).json(result);

  } catch (err) {
    res.status(400).json({
      message: 'Error getting department statistics',
      error: err.message
    });
  }
});

// TASK 1.9: GET - Display first 10 patient records
app.get('/api/patients/long-stay', async (req, res) => {
  try {
    const { Department, LengthOfStay } = req.query;

    const patients = await Patient.find({
      Department: Department,
      LengthOfStay: { $gt: Number(LengthOfStay) }
    }).limit(10);

    res.status(200).json(patients);

  } catch (err) {
    res.status(400).json({
      message: 'Error getting patient records',
      error: err.message
    });
  }
});

// TASK 1.10: GET - Display patients based on average treatment cost
app.get('/api/patients/average-cost', async (req, res) => {
  try {
    const { Department, TreatmentCost } = req.query;

    const result = await Patient.aggregate([
      { $match: { Department: Department } },
      {
        $group: {
          _id: '$Department',
          AverageTreatmentCost: { $avg: '$TreatmentCost' }
        }
      }
    ]);

    if (result.length > 0 && result[0].AverageTreatmentCost > Number(TreatmentCost)) {

      const patients = await Patient.find({
        Department: Department
      });

      res.status(200).json(patients);

    } else {
      res.status(200).json({
        message: 'Average Treatment Cost is not greater than the entered value'
      });
    }

  } catch (err) {
    res.status(400).json({
      message: 'Error getting patient records',
      error: err.message
    });
  }
});