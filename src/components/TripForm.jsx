import React, { useState } from 'react';

const TripForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    currentLocation: '',
    pickupLocation: '',
    dropoffLocation: '',
    cycleUsed: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Trip Details</h2>
      <input name="currentLocation" placeholder="Current Location" onChange={handleChange} required />
      <input name="pickupLocation" placeholder="Pickup Location" onChange={handleChange} required />
      <input name="dropoffLocation" placeholder="Dropoff Location" onChange={handleChange} required />
      <input name="cycleUsed" placeholder="Cycle Used (hrs)" type="number" onChange={handleChange} required />
      <button type="submit">Generate Route</button>
    </form>
  );
};

export default TripForm;
