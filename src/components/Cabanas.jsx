const cabanas = [
  {
    nombre: 'Cabaña Pareja',
    capacidad: '2 personas',
    detalle: '1 cama matrimonial · Chimenea · Baño · Terraza',
    precio: '$800',
    foto: 'Foto cabaña pareja'
  },
  {
    nombre: 'Cabaña Familiar S',
    capacidad: '5 personas',
    detalle: '2 recámaras · Chimenea · Baño · Terraza',
    precio: '$1,250',
    foto: 'Foto cabaña 5 personas'
  },
  {
    nombre: 'Cabaña Familiar M',
    capacidad: '6 personas',
    detalle: '2 recámaras · Chimenea · Baño · Sala',
    precio: '$1,500',
    foto: 'Foto cabaña 6 personas'
  },
  {
    nombre: 'Cabaña Grupal',
    capacidad: '8 personas',
    detalle: '2 recámaras · Chimenea · 2 baños · Sala',
    precio: '$2,000',
    foto: 'Foto cabaña 8 personas'
  },
  {
    nombre: 'Cabaña Gran Grupo',
    capacidad: '19 personas',
    detalle: '9 literas · Chimenea · 2 baños · Sala',
    precio: '$4,000',
    foto: 'Foto cabaña gran grupo'
  },
  {
    nombre: 'Camping',
    capacidad: 'Por persona',
    detalle: 'Área designada · Servicios sanitarios incluidos',
    precio: '$150',
    foto: 'Foto zona de camping'
  }
]

function Cabanas() {
  return (
    <div style={{ padding: '40px 20px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>

        <p style={{ fontSize: '10px', color: '#639922', letterSpacing: '1.5px', marginBottom: '8px' }}>
          HOSPEDAJE
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '26px', fontWeight: '400', marginBottom: '10px' }}>
          Elige tu cabaña
        </h2>

        <p style={{ fontSize: '14px', color: '#444', lineHeight: '1.75', marginBottom: '24px' }}>
          Todas tienen chimenea, agua caliente y energía solar. Te dejan la leña lista. Solo hay que llegar y descansar.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {cabanas.map((cab, i) => (
            <div key={i} style={{
              border: '0.5px solid #ddd',
              borderRadius: '10px',
              overflow: 'hidden'
            }}>
              <div style={{
                height: '100px',
                backgroundColor: '#1a3d06',
                border: '1px dashed #3B6D11',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <p style={{ fontSize: '11px', color: '#639922' }}>📸 {cab.foto}</p>
              </div>
              <div style={{
                padding: '14px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>{cab.nombre}</p>
                  <p style={{ fontSize: '11px', color: '#666' }}>{cab.capacidad}</p>
                  <p style={{ fontSize: '11px', color: '#888', marginTop: '2px' }}>{cab.detalle}</p>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: '12px' }}>
                  <p style={{ fontFamily: 'Georgia, serif', fontSize: '20px', color: '#3B6D11' }}>{cab.precio}</p>
                  <p style={{ fontSize: '10px', color: '#888' }}>por noche</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: '20px',
          backgroundColor: '#EAF3DE',
          borderLeft: '3px solid #3B6D11',
          padding: '12px 16px',
          borderRadius: '0 6px 6px 0',
          fontSize: '13px',
          color: '#27500A',
          lineHeight: '1.6'
        }}>
          Se reserva con el 50% de anticipo. El resto se paga en efectivo cuando llegas al parque.
        </div>

      </div>
    </div>
  )
}

export default Cabanas