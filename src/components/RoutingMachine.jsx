// import { useEffect } from "react";
// import L from "leaflet";
// import "leaflet-routing-machine";
// import { useMap } from "react-leaflet";

// const RoutingMachine = ({ waypoints }) => {
//   const map = useMap();

//   useEffect(() => {
//     if (!map || waypoints.length < 2) return;

//     const routingControl = L.Routing.control({
//       waypoints: waypoints.map((point) => L.latLng(point.lat, point.lng)),
//       lineOptions: {
//         styles: [{ color: "blue", weight: 4 }],
//       },
//       show: false,
//       addWaypoints: false,
//       routeWhileDragging: false,
//       draggableWaypoints: false,
//       fitSelectedRoutes: true,
//       showAlternatives: false,
//     }).addTo(map);

//     return () => {
//       if (map && routingControl) {
//         try {
//           map.removeControl(routingControl);
//         } catch (err) {
//           console.warn("Routing control cleanup failed:", err);
//         }
//       }
//     };
//   }, [map, waypoints]);

//   return null;
// };

// export default RoutingMachine;


// import { useEffect, useRef } from "react";
// import L from "leaflet";
// import "leaflet-routing-machine";
// import { useMap } from "react-leaflet";

// const RoutingMachine = ({ waypoints }) => {
//   const map = useMap();
//   const routingRef = useRef(null); // store routingControl

//   useEffect(() => {
//     if (!map || waypoints.length < 2) return;

//     const control = L.Routing.control({
//       waypoints: waypoints.map((point) => L.latLng(point.lat, point.lng)),
//       lineOptions: {
//         styles: [{ color: "blue", weight: 4 }],
//       },
//       show: false,
//       addWaypoints: false,
//       routeWhileDragging: false,
//       draggableWaypoints: false,
//       fitSelectedRoutes: true,
//       showAlternatives: false,
//     }).addTo(map);

//     routingRef.current = control;

//     return () => {
//       if (map && routingRef.current && map.hasLayer(routingRef.current)) {
//         try {
//           map.removeControl(routingRef.current);
//         } catch (err) {
//           console.warn("Routing control cleanup failed:", err);
//         }
//       }
//     };
//   }, [map, waypoints]);

//   return null;
// };

// export default RoutingMachine;

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet-routing-machine";
import { useMap } from "react-leaflet";

const RoutingMachine = ({ waypoints }) => {
  const map = useMap();
  const routingRef = useRef(null);

  useEffect(() => {
    if (!map || waypoints.length < 2) return;

    // Safely remove any previous route
    if (routingRef.current) {
      try {
        routingRef.current.remove();
      } catch (err) {
        console.warn("Previous routing control cleanup failed:", err);
      }
      routingRef.current = null;
    }

    const control = L.Routing.control({
      waypoints: waypoints.map((point) => L.latLng(point.lat, point.lng)),
      lineOptions: {
        styles: [{ color: "blue", weight: 4 }],
      },
      show: false, // ✅ disables default directions panel
      addWaypoints: false,
      routeWhileDragging: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      showAlternatives: false,
    });

    control.on("routingerror", (e) => {
      console.warn("Routing error:", e.error);
    });

    control.on("routesfound", () => {
      routingRef.current = control; // ✅ store only after route is ready
    });

    control.addTo(map);

    return () => {
      if (routingRef.current) {
        try {
          routingRef.current.remove();
        } catch (err) {
          console.warn("Routing control cleanup failed:", err);
        }
        routingRef.current = null;
      }
    };
  }, [map, waypoints]);

  return null;
};

export default RoutingMachine;
