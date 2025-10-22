import React from 'react';

const LogSheet = ({ logs }) => {
  return (
    <div>
      <h2>ELD Log Sheets</h2>
      {logs.map((log, index) => (
        <div key={index} style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
          <p><strong>Day {index + 1}</strong></p>
          <p>Driving Hours: {log.driving}</p>
          <p>Rest Hours: {log.rest}</p>
          <p>Fuel Stop: {log.fuelStop ? 'Yes' : 'No'}</p>
        </div>
      ))}
    </div>
  );
};

export default LogSheet;
