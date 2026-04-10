function Contacto() {
  return (
    <div style={{ padding: '40px 20px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>

        <p style={{ fontSize: '10px', color: '#639922', letterSpacing: '1.5px', marginBottom: '8px' }}>
          CONTACTO
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '26px', fontWeight: '400', marginBottom: '10px' }}>
          ¿Tienes dudas?<br />Pregunta sin pena.
        </h2>

        <p style={{ fontSize: '14px', color: '#444', lineHeight: '1.75', marginBottom: '24px' }}>
          Escríbenos por donde quieras. No somos robots, respondemos de verdad y con gusto.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          marginBottom: '20px'
        }}>
          {[
            { label: 'WHATSAPP', valor: '+52 1 722 685 8919' },
            { label: 'MOBILE', valor: '722 685 8919' },
            { label: 'CORREO', valor: 'corraldepiedraamanalco@gmail.com' },
            { label: 'FACEBOOK', valor: '@Parque Ecoturístico Corral de Piedra' },
            { label: 'INSTAGRAM', valor: '@parqueecoturisticocorral' },
          ].map((item, i) => (
            <div key={i} style={{
              backgroundColor: '#f9f9f6',
              border: '0.5px solid #ddd',
              borderRadius: '10px',
              padding: '14px'
            }}>
              <p style={{ fontSize: '10px', color: '#888', letterSpacing: '0.8px', marginBottom: '6px' }}>
                {item.label}
              </p>
              <p style={{ fontSize: '13px', fontWeight: '500', color: '#3B6D11' }}>
                {item.valor}
              </p>
            </div>
          ))}
        </div>

        <button style={{
          backgroundColor: '#3B6D11',
          color: '#EAF3DE',
          border: 'none',
          borderRadius: '6px',
          padding: '13px',
          fontSize: '14px',
          fontWeight: '500',
          cursor: 'pointer',
          width: '100%'
        }}>
          Escríbenos por WhatsApp
        </button>

      </div>
    </div>
  )
}

export default Contacto