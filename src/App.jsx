import React, { useState } from 'react';
import Encabezado from './Encabezado';
import TarjetaProducto from './TarjetaProducto';

function App() {
  const [cantidad, setCantidad] = useState(1);

  const manejarCambio = (evento) => {
    setCantidad(evento.target.value);
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <Encabezado />
      <div style={{ textAlign: 'center', marginBottom: '20px', padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}>
        <label htmlFor="cantidad-input" style={{ marginRight: '10px', fontWeight: 'bold' }}>
          Cantidad:
        </label>
        <input
          id="cantidad-input"
          type="number"
          min="0"
          value={cantidad}
          onChange={manejarCambio}
          style={{ width: '60px', padding: '5px', textAlign: 'center' }}
        />
      </div>
      
      <TarjetaProducto cantidad={cantidad} />

    </div>
  );
}

export default App;