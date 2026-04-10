const actividades = [
  { nombre: 'Cabañas', icono: '🏠' },
  { nombre: 'Kayak', icono: '🚣' },
  { nombre: 'Lancha', icono: '⛵' },
  { nombre: 'Zona de acampar', icono: '⛺' },
  { nombre: 'Bicicletas', icono: '🚴' },
  { nombre: 'Caminatas', icono: '🥾' },
  { nombre: 'Restaurante', icono: '🍽️' },
  { nombre: 'Pesca', icono: '🎣' },
  { nombre: 'Salón', icono: '🏛️' },
  { nombre: 'Zona para asar', icono: '🔥' },
  { nombre: 'Pet friendly', icono: '🐕' },
  { nombre: 'Zonas comunes', icono: '🌿' },
  { nombre: 'Auditorio al aire libre', icono: '🎭' },
  { nombre: 'Agua caliente', icono: '🚿' },
  { nombre: 'Área para niños', icono: '🛝' },
]

function Actividades() {
  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#f9f9f6' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>

        <p style={{ fontSize: '10px', color: '#639922', letterSpacing: '1.5px', marginBottom: '8px' }}>
          ACTIVIDADES Y SERVICIOS
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '26px', fontWeight: '400', marginBottom: '10px' }}>
          Hay mucho por hacer,<br />o nada si quieres
        </h2>

        <p style={{ fontSize: '14px', color: '#444', lineHeight: '1.75', marginBottom: '24px' }}>
          Puedes llegar y no hacer absolutamente nada más que respirar aire limpio. O puedes aprovechar todo esto:
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '12px'
        }}>
          {actividades.map((act, i) => (
            <div key={i} style={{
              backgroundColor: '#fff',
              border: '0.5px solid #ddd',
              borderRadius: '10px',
              padding: '14px 8px',
              textAlign: 'center'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                backgroundColor: '#EAF3DE',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 8px',
                fontSize: '18px'
              }}>
                {act.icono}
              </div>
              <p style={{ fontSize: '11px', fontWeight: '500', lineHeight: '1.3' }}>
                {act.nombre}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Actividades