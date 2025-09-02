import React, { useState } from "react";

const LocationInput = ({ setCoords }) => {
  const [manualLat, setManualLat] = useState("");
  const [manualLon, setManualLon] = useState("");

  const usarManual = () => {
    const lat = parseFloat(manualLat);
    const lon = parseFloat(manualLon);
    if (!isNaN(lat) && !isNaN(lon)) {
      setCoords({ lat, lon });
    }
  };

  const detectarUbicacion = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setCoords({ lat: latitude, lon: longitude });
          setManualLat(latitude.toString());
          setManualLon(longitude.toString());
        },
        () => {
          console.log("Permiso de geolocalización denegado.");
        }
      );
    } else {
      alert("La geolocalización no está soportada por este navegador.");
    }
  };

  return (
    <div>
      <h3>Ubicación</h3>
      <p>Introduce tu ubicación o usa la detección automática:</p>
      <input
        type="text"
        value={manualLat}
        onChange={(e) => setManualLat(e.target.value)}
        placeholder="Latitud"
      />
      <input
        type="text"
        value={manualLon}
        onChange={(e) => setManualLon(e.target.value)}
        placeholder="Longitud"
      />
      <button onClick={usarManual}>Usar ubicación manual</button>
      <button onClick={detectarUbicacion}>Detectar ubicación actual</button>
    </div>
  );
};

export default LocationInput;