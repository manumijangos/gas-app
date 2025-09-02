export const fetchGasStations = async () => {
  try {
    const response = await fetch(
      "https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes/EstacionesTerrestres/"
    );
    const data = await response.json();
    return data.ListaEESSPrecio;
  } catch (error) {
    console.error("Error al cargar estaciones:", error);
    return [];
  }
};