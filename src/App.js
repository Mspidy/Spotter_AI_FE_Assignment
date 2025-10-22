// import React, { useState } from "react";
// import TripForm from "./components/TripForm";
// import MapView from "./components/MapView";
// import LogSheet from "./components/LogSheet";
// import "./App.css";

// function App() {
//   const [mapPoints, setMapPoints] = useState([]);
//   const [logs, setLogs] = useState([]);
//   const [showLogs, setShowLogs] = useState(false);

//   const handleTripSubmit = async (data) => {
//     try {
//       const response = await fetch("http://localhost:8000/api/trip/generate/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           current_location: data.currentLocation,
//           pickup_location: data.pickupLocation,
//           dropoff_location: data.dropoffLocation,
//           cycle_used: parseInt(data.cycleUsed),
//         }),
//       });

//       const result = await response.json();
//       setMapPoints(result.mapPoints);
//       setLogs(result.logs);
//     } catch (error) {
//       console.error("Error fetching trip data:", error);
//     }
//   };

//   return (
//     <div className="container">
//       <div className="left-panel">
//         <h2>Trip Planner</h2>
//         <TripForm onSubmit={handleTripSubmit} />
//         <button className="log-button" onClick={() => setShowLogs(true)}>
//           Show Logs
//         </button>
//       </div>
//       <div className="right-panel">
//         <MapView locations={mapPoints} />
//       </div>

//       {showLogs && (
//         <div className="modal-overlay">
//           <div className="modal-box">
//             <span className="modal-close" onClick={() => setShowLogs(false)}>
//               &times;
//             </span>
//             <LogSheet logs={logs} />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;

import React, { useState } from "react";
import TripForm from "./components/TripForm";
import MapView from "./components/MapView";
import LogSheet from "./components/LogSheet";
import "./App.css";

function App() {
  const [mapPoints, setMapPoints] = useState([]);
  const [logs, setLogs] = useState([]);
  const [showLogs, setShowLogs] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleTripSubmit = async (data) => {
    setLoading(true); // Show loader
    try {
      const response = await fetch("https://spotter-ai-be-assignment-0lmb.onrender.com/api/trip/generate/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          current_location: data.currentLocation,
          pickup_location: data.pickupLocation,
          dropoff_location: data.dropoffLocation,
          cycle_used: parseInt(data.cycleUsed),
        }),
      });

      const result = await response.json();
      setMapPoints(result.mapPoints);
      setLogs(result.logs);
    } catch (error) {
      console.error("Error fetching trip data:", error);
    } finally {
      setLoading(false); // Hide loader
    }
  };

  return (
    <div className={`container ${loading ? "blurred" : ""}`}>
      {loading && (
        <div className="loader-overlay">
          <div className="loader-box">
            <img
              src="https://copilot.microsoft.com/th/id/BCO.ec0d90a4-6638-4ce6-b3c0-c0a3f1f10bbb.png"
              alt="Loading truck"
              className="loader-truck"
            />
            <p>Loading your trip route...</p>
          </div>
        </div>
      )}

      <div className="left-panel">
        <h2>Trip Planner</h2>
        <TripForm onSubmit={handleTripSubmit} />
        <button className="log-button" onClick={() => setShowLogs(true)}>
          Show Logs
        </button>
      </div>

      <div className="right-panel">
        <MapView locations={mapPoints} />
      </div>

      {showLogs && (
        <div className="modal-overlay">
          <div className="modal-box">
            <span className="modal-close" onClick={() => setShowLogs(false)}>
              &times;
            </span>
            <LogSheet logs={logs} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
