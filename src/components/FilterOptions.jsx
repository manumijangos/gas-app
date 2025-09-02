import React from "react";

const FilterOptions = ({
  empresa,
  setEmpresa,
  tipoCarburante,
  setTipoCarburante,
}) => {
  return (
    <div>
      <h3>Filtrar Resultados</h3>
      <label>
        Nombre de la compañía:
        <input
          type="text"
          value={empresa}
          onChange={(e) => setEmpresa(e.target.value)}
        />
      </label>
      <label>
        Tipo de combustible:
        <select
          value={tipoCarburante}
          onChange={(e) => setTipoCarburante(e.target.value)}
        >
          <option value="Todos">Todos</option>
          <option value="Precio Gasolina 95 E5">Gasolina 95</option>
          <option value="Precio Gasoleo A">Diésel</option>
          <option value="Precio Gasolina 98 E5">Gasolina 98</option>
          <option value="Precio Gasoleo Premium">Gasóleo Premium</option>
        </select>
      </label>
    </div>
  );
};

export default FilterOptions;