// import React from "react";
// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   Polyline,
//   Tooltip,
// } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import L from "leaflet";
// import markerIcon from "leaflet/dist/images/marker-icon.png";
// import markerShadow from "leaflet/dist/images/marker-shadow.png";

// const DefaultIcon = L.icon({
//   iconUrl: markerIcon,
//   shadowUrl: markerShadow,
// });
// L.Marker.prototype.options.icon = DefaultIcon;

// const MapView = ({ locations }) => {
//   if (!locations || locations.length === 0) return null;

//   // Convert locations to array of [lat, lng]
//   const routeCoordinates = locations.map((loc) => [loc.lat, loc.lng]);

//   return (
//     <MapContainer
//       center={routeCoordinates[0]}
//       zoom={5}
//       style={{ height: "600px", width: "100%" }}
//     >
//       <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

//       {locations.map((loc, index) => (
//         <Marker key={index} position={[loc.lat, loc.lng]}>
//           <Popup>{loc.label}</Popup>
//         </Marker>
//       ))}

//       {/* Draw route line */}
//       {/* <Polyline positions={routeCoordinates} color="blue" weight={4} /> */}
//       <Polyline
//         positions={routeCoordinates}
//         pathOptions={{ color: "blue", weight: 4, dashArray: "10,10" }}
//       >
//         <Tooltip sticky>Route: New York → Chicago → Los Angeles</Tooltip>
//       </Polyline>
//     </MapContainer>
//   );
// };

// export default MapView;


import React from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import RoutingMachine from "./RoutingMachine"; // ✅ Import routing component

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});
L.Marker.prototype.options.icon = DefaultIcon;

const MapView = ({ locations }) => {
  if (!locations || locations.length === 0) return null;

  const routeCoordinates = locations.map((loc) => [loc.lat, loc.lng]);

  return (
    <MapContainer
      center={routeCoordinates[0]}
      zoom={5}
      style={{ height: "600px", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {locations.map((loc, index) => (
        <Marker key={index} position={[loc.lat, loc.lng]}>
          <Popup>{loc.label}</Popup>
        </Marker>
      ))}

      {/* ✅ Realistic route using RoutingMachine */}
      <RoutingMachine waypoints={locations} />
    </MapContainer>
  );
};

export default MapView;
