// import React, { useState } from 'react';
// import TripForm from './components/TripForm';
// import MapView from './components/MapView';
// import LogSheet from './components/LogSheet';

// function App() {
//   const [tripData, setTripData] = useState(null);
//   const [mapPoints, setMapPoints] = useState([]);
//   const [logs, setLogs] = useState([]);

//   const handleTripSubmit = async (data) => {
//     setTripData(data);

//     // Placeholder: Replace with backend call
//     setMapPoints([
//       { lat: 28.6139, lng: 77.2090, label: 'Current' },
//       { lat: 12.9716, lng: 77.5946, label: 'Pickup' },
//       { lat: 19.0760, lng: 72.8777, label: 'Dropoff' }
//     ]);

//     setLogs([
//       { driving: 11, rest: 10, fuelStop: false },
//       { driving: 9, rest: 8, fuelStop: true }
//     ]);
//   };

//   return (
//     <div>
//       <TripForm onSubmit={handleTripSubmit} />
//       <MapView locations={mapPoints} />
//       <LogSheet logs={logs} />
//     </div>
//   );
// }

// export default App;
