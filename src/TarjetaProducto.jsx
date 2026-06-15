import React from 'react';
import imagenCarne from "/assets/posta-rosada-v-lacarne.png";
function TarjetaProducto({ cantidad }) {
  const producto = {
    nombre: 'Posta Rosada',
    precio: 12500, 
    imagen:imagenCarne
  };

  
  const cantidadNumerica = parseInt(cantidad) || 0;
  const totalPagar = producto.precio * cantidadNumerica;

  return (
    <div style={{
      border: '1px solid #d3d3d3',
      padding: '20px',
      textAlign: 'center',
      borderRadius: '4px',
      maxWidth: '300px',
      margin: '0 auto'
    }}>
      {}
      <img 
        src={producto.imagen} 
        alt={producto.nombre} 
        style={{ width: '100%', height: 'auto', maxHeight: '150px', objectFit: 'cover', marginBottom: '15px' }}
      />
      
      {/}
      <h2 style={{ margin: '0 0 10px 0' }}>{producto.nombre}</h2>
      <p style={{ margin: '5px 0' }}>Precio: ${producto.precio.toLocaleString('es-CL')}</p>
      <p style={{ margin: '5px 0' }}>Cantidad: {cantidadNumerica}</p>
      
      <h3 style={{ color: '#2b6cb0', marginTop: '15px', borderTop: '1px dashed #d3d3d3', paddingTop: '10px' }}>
        Total a pagar: ${totalPagar.toLocaleString('es-CL')}
      </h3>
    </div>
  );
}

export default TarjetaProducto;