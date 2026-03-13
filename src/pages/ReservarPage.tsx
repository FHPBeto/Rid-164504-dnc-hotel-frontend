import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import api from '../services/api'

interface Hotel {
  id: number
  nome: string
  cidade: string
  estado: string
  preco: number
}

export default function ReservarPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const hotel: Hotel = location.state?.hotel

  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [hospedes, setHospedes] = useState(1)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  if (!hotel) {
    navigate('/hoteis')
    return null
  }

  function calcularNoites() {
    if (!checkIn || !checkOut) return 0
    const inicio = new Date(checkIn)
    const fim = new Date(checkOut)
    const diff = fim.getTime() - inicio.getTime()
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
  }

  const noites = calcularNoites()
  const total = noites * hotel.preco

  async function handleReservar(e: React.FormEvent) {
    e.preventDefault()
    setErro('')
    setCarregando(true)
    try {
    await api.post('/reservas', {
  hotelId: hotel.id,
  dataEntrada: checkIn,
  dataSaida: checkOut,
})
      navigate('/reservas')
    } catch {
      setErro('Erro ao realizar reserva. Tente novamente.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div style={styles.pagina}>
      <header style={styles.header}>
        <span style={styles.logo}>DNC<span style={styles.logoDestaque}>✦</span></span>
        <button onClick={() => navigate('/hoteis')} style={styles.botaoVoltar}>← Voltar</button>
      </header>

      <main style={styles.main}>
        <div style={styles.card}>
          <div style={styles.hotelInfo}>
            <div style={styles.hotelIcone}>🏨</div>
            <div>
              <h2 style={styles.hotelNome}>{hotel.nome}</h2>
              <p style={styles.hotelLocal}>📍 {hotel.cidade}, {hotel.estado}</p>
              <p style={styles.hotelPreco}>R$ {hotel.preco.toFixed(2)}<span style={styles.porNoite}>/noite</span></p>
            </div>
          </div>

          <hr style={styles.divisor} />

          <form onSubmit={handleReservar}>
            <p style={styles.tituloForm}>Detalhes da reserva</p>

            <div style={styles.grid}>
              <div style={styles.campo}>
                <label style={styles.label}>Check-in</label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={e => setCheckIn(e.target.value)}
                  style={styles.input}
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div style={styles.campo}>
                <label style={styles.label}>Check-out</label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={e => setCheckOut(e.target.value)}
                  style={styles.input}
                  required
                  min={checkIn || new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            <div style={styles.campo}>
              <label style={styles.label}>Número de hóspedes</label>
              <input
                type="number"
                value={hospedes}
                onChange={e => setHospedes(Number(e.target.value))}
                style={styles.input}
                min={1}
                max={10}
                required
              />
            </div>

            {noites > 0 && (
              <div style={styles.resumo}>
                <div style={styles.resumoLinha}>
                  <span>R$ {hotel.preco.toFixed(2)} × {noites} noite{noites > 1 ? 's' : ''}</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
                <hr style={styles.divisorResumo} />
                <div style={styles.resumoTotal}>
                  <strong>Total</strong>
                  <strong>R$ {total.toFixed(2)}</strong>
                </div>
              </div>
            )}

            {erro && <p style={styles.erro}>{erro}</p>}

            <button type="submit" style={styles.botaoReservar} disabled={carregando}>
              {carregando ? 'Processando...' : 'Confirmar Reserva'}
            </button>
          </form>
        </div>
      </main>

      <footer style={styles.footer}>
        <p style={styles.footerTexto}>© 2024 Escola DNC - Hotels, Inc.</p>
      </footer>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  pagina: { minHeight: '100vh', backgroundColor: '#f9fafb', display: 'flex', flexDirection: 'column' },
  header: { backgroundColor: '#ffffff', borderBottom: '1px solid #e5e7eb', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  logo: { fontSize: '20px', fontWeight: '700', color: '#111827' },
  logoDestaque: { color: '#2563eb', marginLeft: '2px' },
  botaoVoltar: { backgroundColor: 'transparent', border: '1px solid #d1d5db', borderRadius: '6px', padding: '6px 14px', fontSize: '13px', cursor: 'pointer', color: '#374151' },
  main: { flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', padding: '40px 16px' },
  card: { backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e5e7eb', padding: '32px', width: '100%', maxWidth: '480px' },
  hotelInfo: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' },
  hotelIcone: { fontSize: '48px' },
  hotelNome: { fontSize: '20px', fontWeight: '700', color: '#111827', margin: '0 0 4px 0' },
  hotelLocal: { fontSize: '14px', color: '#6b7280', margin: '0 0 4px 0' },
  hotelPreco: { fontSize: '18px', fontWeight: '700', color: '#111827', margin: 0 },
  porNoite: { fontSize: '13px', fontWeight: '400', color: '#6b7280' },
  divisor: { border: 'none', borderTop: '1px solid #e5e7eb', margin: '20px 0' },
  tituloForm: { fontSize: '16px', fontWeight: '600', color: '#111827', margin: '0 0 16px 0' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
  campo: { marginBottom: '16px' },
  label: { display: 'block', fontSize: '13px', fontWeight: '500', color: '#374151', marginBottom: '6px' },
  input: { width: '100%', padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '14px', boxSizing: 'border-box' },
  resumo: { backgroundColor: '#f9fafb', borderRadius: '8px', padding: '16px', marginBottom: '16px' },
  resumoLinha: { display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#374151', marginBottom: '8px' },
  divisorResumo: { border: 'none', borderTop: '1px solid #e5e7eb', margin: '8px 0' },
  resumoTotal: { display: 'flex', justifyContent: 'space-between', fontSize: '15px', color: '#111827' },
  erro: { color: '#dc2626', fontSize: '13px', textAlign: 'center', margin: '8px 0' },
  botaoReservar: { width: '100%', padding: '12px', backgroundColor: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', marginTop: '8px' },
  footer: { backgroundColor: '#f3f4f6', padding: '16px', textAlign: 'center', borderTop: '1px solid #e5e7eb' },
  footerTexto: { fontSize: '13px', color: '#6b7280', margin: 0 },
}
