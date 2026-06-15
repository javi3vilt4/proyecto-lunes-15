import React from 'react';

function Encabezado() {
  return (
    <div style={{
      textAlign: 'center', 
      backgroundColor: '#f0f4f8', 
      padding: '15px', 
      border: '1px solid #d3d3d3',
      marginBottom: '20px',
      borderRadius: '4px'
    }}>
      <h1 style={{ margin: '0 0 5px 0', color: '#1a365d' }}>Donde el Oso</h1>
      <p style={{ margin: '0', fontStyle: 'italic', color: '#4a5568' }}>
        ¡Donde están los mejores sabores!
      </p>
    </div>
  );
}

export default Encabezado;