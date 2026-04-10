function Hero() {
  return (
    <div style={{ backgroundColor: '#0F2A05' }}>
      <div style={{
        padding: '48px 20px 32px',
        textAlign: 'center',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <span style={{
          display: 'inline-block',
          backgroundColor: '#27500A',
          color: '#97C459',
          fontSize: '10px',
          padding: '4px 12px',
          borderRadius: '20px',
          marginBottom: '16px',
          letterSpacing: '1.2px'
        }}>
          AMANALCO · ESTADO DE MÉXICO
        </span>

        <h1 style={{
          fontFamily: 'Georgia, serif',
          fontSize: '36px',
          fontWeight: '400',
          color: '#EAF3DE',
          lineHeight: '1.25',
          marginBottom: '16px'
        }}>
          Oye, tienes que<br />conocer este lugar
        </h1>

        <p style={{
          fontSize: '14px',
          color: '#97C459',
          lineHeight: '1.75',
          marginBottom: '28px'
        }}>
          En serio. Bosque de pinos, un lago precioso, cabañas con chimenea y cero señal de celular. A solo 2.5 horas de la Ciudad de México. Te lo juro que lo necesitas.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button style={{
            backgroundColor: '#97C459',
            color: '#173404',
            border: 'none',
            borderRadius: '6px',
            padding: '10px 20px',
            fontSize: '13px',
            cursor: 'pointer',
            fontWeight: '500'
          }}>
            Ver cabañas
          </button>
          <button style={{
            backgroundColor: 'transparent',
            color: '#C0DD97',
            border: '1px solid #3B6D11',
            borderRadius: '6px',
            padding: '10px 20px',
            fontSize: '13px',
            cursor: 'pointer'
          }}>
            Conocer el parque
          </button>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        borderTop: '1px solid #27500A',
        marginTop: '32px'
      }}>
        {[
          { num: '500', lbl: 'hectáreas de bosque' },
          { num: '2,780', lbl: 'metros sobre el mar' },
          { num: '2.5h', lbl: 'desde la CDMX' }
        ].map((stat, i) => (
          <div key={i} style={{
            padding: '16px 8px',
            textAlign: 'center',
            borderRight: i < 2 ? '1px solid #27500A' : 'none'
          }}>
            <p style={{ fontFamily: 'Georgia, serif', fontSize: '22px', color: '#EAF3DE' }}>{stat.num}</p>
            <p style={{ fontSize: '11px', color: '#97C459', marginTop: '2px' }}>{stat.lbl}</p>
          </div>
        ))}
      </div>

      <div style={{
        margin: '28px 20px',
        height: '200px',
        backgroundColor: '#1a3d06',
        border: '1px dashed #3B6D11',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <p style={{ fontSize: '12px', color: '#639922' }}>📸 Foto del lago al amanecer</p>
      </div>
    </div>
  )
}

export default Hero
