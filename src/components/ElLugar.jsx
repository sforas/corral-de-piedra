function ElLugar() {
  return (
    <div style={{ padding: '40px 20px', maxWidth: '600px', margin: '0 auto' }}>
      
      <p style={{ fontSize: '10px', color: '#639922', letterSpacing: '1.5px', marginBottom: '8px' }}>
        EL LUGAR
      </p>

      <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '26px', fontWeight: '400', marginBottom: '16px' }}>
        ¿Por qué vale tanto la pena?
      </h2>

      <p style={{ fontSize: '14px', color: '#444', lineHeight: '1.75', marginBottom: '14px' }}>
        Imagínate despertar envuelto en neblina, con el sonido del bosque afuera y una chimenea encendida adentro. Eso es Corral de Piedra: un parque ecoturístico en Amanalco, Estado de México, manejado por la comunidad local que lleva generaciones cuidando este pedazo de naturaleza.
      </p>

      <p style={{ fontSize: '14px', color: '#444', lineHeight: '1.75', marginBottom: '20px' }}>
        Está a dos horas y media de la Ciudad de México, no hay señal de ninguna compañía y eso, aunque suene raro, es exactamente el punto. El Nevado de Toluca de fondo, patos en el lago, mariposas monarca en invierno. Difícil no enamorarse.
      </p>

      <div style={{
        backgroundColor: '#EAF3DE',
        borderLeft: '3px solid #3B6D11',
        padding: '12px 16px',
        borderRadius: '0 6px 6px 0',
        fontSize: '13px',
        color: '#27500A',
        lineHeight: '1.6',
        marginBottom: '24px'
      }}>
        Tu visita apoya directamente a la comunidad otomí de Amanalco. Corral de Piedra tiene el sello Paraíso Indígena, un reconocimiento nacional al turismo comunitario auténtico.
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '12px'
      }}>
        {[
          { num: '500', lbl: 'hectáreas de bosque protegido' },
          { num: '2,780', lbl: 'metros sobre el nivel del mar' },
          { num: '2.5h', lbl: 'desde la Ciudad de México' },
          { num: '30 min', lbl: 'desde Valle de Bravo' }
        ].map((dato, i) => (
          <div key={i} style={{
            border: '0.5px solid #ccc',
            borderRadius: '10px',
            padding: '14px'
          }}>
            <p style={{ fontFamily: 'Georgia, serif', fontSize: '22px', color: '#3B6D11' }}>{dato.num}</p>
            <p style={{ fontSize: '11px', color: '#666', marginTop: '4px' }}>{dato.lbl}</p>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '24px',
        height: '200px',
        backgroundColor: '#1a3d06',
        border: '1px dashed #3B6D11',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <p style={{ fontSize: '12px', color: '#639922' }}>📸 Foto del bosque con neblina</p>
      </div>

    </div>
  )
}

export default ElLugar
