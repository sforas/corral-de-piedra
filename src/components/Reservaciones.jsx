function Reservaciones() {
  return (
    <div style={{ backgroundColor: '#0F2A05', padding: '40px 20px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>

        <p style={{ fontSize: '10px', color: '#97C459', letterSpacing: '1.5px', marginBottom: '8px' }}>
          RESERVACIONES
        </p>

        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '26px', fontWeight: '400', color: '#EAF3DE', marginBottom: '10px' }}>
          ¿Ya te convencí?<br />Reserva aquí.
        </h2>

        <p style={{ fontSize: '14px', color: '#639922', lineHeight: '1.75', marginBottom: '28px' }}>
          Paga el 50% de anticipo en línea y el resto cuando llegues. Te confirmamos por WhatsApp en menos de 24 horas.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

          <div>
            <label style={{ fontSize: '11px', color: '#97C459', display: 'block', marginBottom: '6px' }}>
              ¿Cuándo van?
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input
                type="date"
                placeholder="Llegada"
                style={{
                  backgroundColor: '#173404',
                  border: '0.5px solid #3B6D11',
                  borderRadius: '6px',
                  padding: '10px 12px',
                  fontSize: '13px',
                  color: '#EAF3DE',
                  width: '100%'
                }}
              />
              <input
                type="date"
                placeholder="Salida"
                style={{
                  backgroundColor: '#173404',
                  border: '0.5px solid #3B6D11',
                  borderRadius: '6px',
                  padding: '10px 12px',
                  fontSize: '13px',
                  color: '#EAF3DE',
                  width: '100%'
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '11px', color: '#97C459', display: 'block', marginBottom: '6px' }}>
              ¿Cuántos van?
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <select style={{
                backgroundColor: '#173404',
                border: '0.5px solid #3B6D11',
                borderRadius: '6px',
                padding: '10px 12px',
                fontSize: '13px',
                color: '#EAF3DE',
                width: '100%'
              }}>
                <option>Adultos</option>
                <option>1 adulto</option>
                <option>2 adultos</option>
                <option>3 adultos</option>
                <option>4 adultos</option>
                <option>5 adultos</option>
                <option>6 adultos</option>
                <option>7-10 adultos</option>
                <option>11-19 adultos</option>
                <option>Más de 19</option>
              </select>
              <select style={{
                backgroundColor: '#173404',
                border: '0.5px solid #3B6D11',
                borderRadius: '6px',
                padding: '10px 12px',
                fontSize: '13px',
                color: '#EAF3DE',
                width: '100%'
              }}>
                <option>Niños</option>
                <option>Sin niños</option>
                <option>1 niño</option>
                <option>2 niños</option>
                <option>3+ niños</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ fontSize: '11px', color: '#97C459', display: 'block', marginBottom: '6px' }}>
              ¿Qué cabaña quieres?
            </label>
            <select style={{
              backgroundColor: '#173404',
              border: '0.5px solid #3B6D11',
              borderRadius: '6px',
              padding: '10px 12px',
              fontSize: '13px',
              color: '#EAF3DE',
              width: '100%'
            }}>
              <option>Selecciona una opción</option>
              <option>Cabaña Pareja (2 personas) — $800/noche</option>
              <option>Cabaña Familiar S (5 personas) — $1,250/noche</option>
              <option>Cabaña Familiar M (6 personas) — $1,500/noche</option>
              <option>Cabaña Grupal (8 personas) — $2,000/noche</option>
              <option>Cabaña Gran Grupo (19 personas) — $4,000/noche</option>
              <option>Camping — $150 por persona/noche</option>
            </select>
          </div>

          <div>
            <label style={{ fontSize: '11px', color: '#97C459', display: 'block', marginBottom: '6px' }}>
              ¿Cómo te llamamos?
            </label>
            <input
              type="text"
              placeholder="Tu nombre completo"
              style={{
                backgroundColor: '#173404',
                border: '0.5px solid #3B6D11',
                borderRadius: '6px',
                padding: '10px 12px',
                fontSize: '13px',
                color: '#EAF3DE',
                width: '100%'
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: '11px', color: '#97C459', display: 'block', marginBottom: '6px' }}>
              ¿Por dónde te confirmamos?
            </label>
            <input
              type="text"
              placeholder="WhatsApp o correo electrónico"
              style={{
                backgroundColor: '#173404',
                border: '0.5px solid #3B6D11',
                borderRadius: '6px',
                padding: '10px 12px',
                fontSize: '13px',
                color: '#EAF3DE',
                width: '100%'
              }}
            />
          </div>

          <button style={{
            backgroundColor: '#97C459',
            color: '#173404',
            border: 'none',
            borderRadius: '6px',
            padding: '14px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            width: '100%',
            marginTop: '4px'
          }}>
            Reservar y pagar anticipo
          </button>

          <p style={{ fontSize: '11px', color: '#3B6D11', textAlign: 'center', lineHeight: '1.6' }}>
            Aceptamos tarjeta y transferencia para el anticipo.<br />
            El resto se paga en efectivo cuando llegas al parque.
          </p>

        </div>
      </div>
    </div>
  )
}

export default Reservaciones