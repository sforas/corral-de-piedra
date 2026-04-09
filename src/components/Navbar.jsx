function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 20px',
      borderBottom: '1px solid #3B6D11',
      backgroundColor: '#fff',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }}>
      <div>
        <p style={{ fontFamily: 'Georgia, serif', fontSize: '15px', fontWeight: '500' }}>Corral de Piedra</p>
        <p style={{ fontSize: '10px', color: '#639922', letterSpacing: '1px' }}>AMANALCO · EDOMEX</p>
      </div>
      <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: '#555' }}>
        <span>El lugar</span>
        <span>Cabañas</span>
        <span>Reservar</span>
      </div>
      <button style={{
        backgroundColor: '#3B6D11',
        color: '#C0DD97',
        border: 'none',
        borderRadius: '6px',
        padding: '7px 14px',
        fontSize: '12px',
        cursor: 'pointer'
      }}>
        Reservar
      </button>
    </nav>
  )
}

export default Navbar
