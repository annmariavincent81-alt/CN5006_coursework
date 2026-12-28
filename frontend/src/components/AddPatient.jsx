import React, { useState } from 'react';
import axios from 'axios';

const AddPatient = () => {
  const [formData, setFormData] = useState({
    PatientID: '',
    PatientName: '',
    Age: '',
    Gender: 'Male',
    City: '',
    Department: '',
    AdmissionDate: '',
    Diagnosis: '',
    DoctorAssigned: '',
    Status: 'Admitted',
    LengthOfStay: '',
    TreatmentCost: ''
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Updates whichever field the user types into
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Sends form data to backend Task 1.5 using Axios
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const response = await axios.post(
        'http://localhost:5000/api/patients/add',
        formData
      );
      setMessage(response.data.message);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add patient');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '20px auto', fontFamily: 'sans-serif' }}>
      <h2>Add New Patient</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input name="PatientID" placeholder="Patient ID (e.g. NHS999002)" value={formData.PatientID} onChange={handleChange} required />
        <input name="PatientName" placeholder="Patient Name" value={formData.PatientName} onChange={handleChange} required />
        <input name="Age" type="number" placeholder="Age" value={formData.Age} onChange={handleChange} required />
        <select name="Gender" value={formData.Gender} onChange={handleChange}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <input name="City" placeholder="City" value={formData.City} onChange={handleChange} required />
        <input name="Department" placeholder="Department" value={formData.Department} onChange={handleChange} required />
        <input name="AdmissionDate" type="date" value={formData.AdmissionDate} onChange={handleChange} required />
        <input name="Diagnosis" placeholder="Diagnosis" value={formData.Diagnosis} onChange={handleChange} required />
        <input name="DoctorAssigned" placeholder="Doctor Assigned" value={formData.DoctorAssigned} onChange={handleChange} required />
        <select name="Status" value={formData.Status} onChange={handleChange}>
          <option value="Admitted">Admitted</option>
          <option value="Discharged">Discharged</option>
          <option value="Under Treatment">Under Treatment</option>
        </select>
        <input name="LengthOfStay" type="number" placeholder="Length of Stay (days)" value={formData.LengthOfStay} onChange={handleChange} required />
        <input name="TreatmentCost" type="number" placeholder="Treatment Cost (£)" value={formData.TreatmentCost} onChange={handleChange} required />
        <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>Add Patient</button>
      </form>

      {message && <p style={{ color: 'green', fontWeight: 'bold' }}>{message}</p>}
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}
    </div>
  );
};

export default AddPatient;