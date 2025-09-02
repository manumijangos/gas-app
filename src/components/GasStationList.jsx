import React from "react";

const GasStationList = ({ stations, tipoCarburante }) => {
  return (
    <div>
      <h3>Resultados:</h3>
      {stations.length === 0 ? (
        <p>Cargando estaciones...</p>
      ) : (
        <ul>
          {stations.map((station, idx) => (
            <li key={idx}>
              <strong>{station.Rótulo}</strong> - {station.Dirección},{" "}
              {station.Municipio}, {station.Provincia}
              {tipoCarburante !== "Todos" && station[tipoCarburante] && (
                <>
                  <br />
                  Precio: {station[tipoCarburante]} €
                </>
              )}
              {Number.isFinite(station.distance) && (
                <>
                  <br />
                  Distancia: {station.distance.toFixed(2)} km
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default GasStationList;