import React, { useEffect, useState } from "react";
import LocationInput from "./components/LocationInput";
import FilterOptions from "./components/FilterOptions";
import GasStationList from "./components/GasStationList";
import { fetchGasStations } from "./Servicios/APIService";
import "./index.css";

function App() {
  const [stations, setStations] = useState([]);
  const [filteredStations, setFilteredStations] = useState([]);
  const [coords, setCoords] = useState({ lat: null, lon: null });
  const [empresa, setEmpresa] = useState("");
  const [tipoCarburante, setTipoCarburante] = useState("");

  useEffect(() => {
    const loadStations = async () => {
      const data = await fetchGasStations();
      setStations(data);
    };
    loadStations();
  }, []);

  useEffect(() => {
    let filtrado = [...stations];

    // Filtro por nombre de empresa
    if (empresa.trim() !== "") {
      filtrado = filtrado.filter((station) =>
        station.Rótulo?.toLowerCase().includes(empresa.toLowerCase())
      );
    }

    // Filtro por tipo de carburante
    if (tipoCarburante !== "" && tipoCarburante !== "Todos") {
      filtrado = filtrado.filter((station) => {
        const precio = station[tipoCarburante];
        return precio && precio.trim() !== "";
      });
    }

    // Cálculo de distancia si hay coordenadas del usuario
    if (coords.lat !== null && coords.lon !== null) {
      filtrado = filtrado
        .map((station) => {
          const distance = calcularDistancia(
            parseFloat(coords.lat),
            parseFloat(coords.lon),
            station.Latitud,
            station["Longitud (WGS84)"]
          );
          return { ...station, distance };
        })
        .sort((a, b) => a.distance - b.distance);
    }

    setFilteredStations(filtrado);
  }, [stations, empresa, tipoCarburante, coords]);

  // Función auxiliar para convertir coordenadas con coma
  const parseCoordinate = (coord) => {
    if (!coord) return NaN;
    return parseFloat(coord.replace(",", "."));
  };

  // Cálculo de distancia entre coordenadas
  const calcularDistancia = (lat1, lon1, lat2Str, lon2Str) => {
    const lat2 = parseCoordinate(lat2Str);
    const lon2 = parseCoordinate(lon2Str);

    if (isNaN(lat2) || isNaN(lon2)) return Infinity;

    const R = 6371; // km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  return (
    <div>
      <img src="public/unir.jpg" alt="Logo UNIR" className="logo" />
      <h1>Buscador de Gasolineras UNIR</h1>
      <LocationInput setCoords={setCoords} />
      <FilterOptions
        empresa={empresa}
        setEmpresa={setEmpresa}
        tipoCarburante={tipoCarburante}
        setTipoCarburante={setTipoCarburante}
      />
      <GasStationList
        stations={filteredStations}
        tipoCarburante={tipoCarburante}
      />
    </div>
  );
}

export default App;