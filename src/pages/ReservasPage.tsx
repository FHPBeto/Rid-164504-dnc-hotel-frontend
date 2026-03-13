import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/api'

interface Reserva {
  id: number
  dataEntrada: string
  dataSaida: string
  status: string
  hotel: {
    nome: string
    cidade: string
    estado: string
    preco: number
  }
}

export default function ReservasPage() {
  const [reservas, setReservas] = useState<Reserva[]>([])
  const [carregando, setCarregando] = useState(true)
  const [cancelando, setCancelando] = useState<number | null>(null)
  const [erro, setErro] = useState('')
  const { logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    buscarReservas()
  }, [])

  async function buscarReservas() {
    try {
      const resposta = await api.get('/reservas')
      setReservas(resposta.data)
    } catch {
      setErro('Erro ao carregar reservas.')
    } finally {
      setCarregando(false)
    }
  }

  async function handleCancelar(id: number) {
    if (!confirm('Tem certeza que deseja cancelar esta reserva?')) return
    setCancelando(id)
    try {
      await api.patch(`/reservas/${id}/cancelar`)
      await buscarReservas()
    } catch {
      alert('Erro ao cancelar reserva. Tente novamente.')
    } finally {
      setCancelando(null)
    }
  }

  function formatarData(data: string) {
    return new Date(data).toLocaleDateString('pt-BR')
  }

  function calcularNoites(entrada: string, saida: string) {
    const diff = new Date(saida).getTime() - new Date(entrada).getTime()
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
  }

  function corStatus(status: string) {
    if (status === 'confirmada') return '#16a34a'
    if (status === 'cancelada') return '#dc2626'
    return '#d97706'
  }

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div style={styles.pagina}>
      <header style={styles.header}>
        <span style={styles.logo}>DNC<span style={styles.logoDestaque}>✦</span></span>
        <nav style={styles.nav}>
          <a href="/hoteis" style={styles.navLink}>Hotéis</a>
          <a href="/reservas" style={styles.navLinkAtivo}>Minhas Reservas</a>
          <button onClick={handleLogout} style={styles.botaoLogout}>Sair</button>
        </nav>
      </header>

      <main style={styles.main}>
        <div style={styles.conteudo}>
          <h1 style={styles.titulo}>Minhas Reservas</h1>
          <p style={styles.subtitulo}>Gerencie todas as suas reservas</p>

          {carregando && <p style={styles.mensagem}>Carregando reservas...</p>}
          {erro && <p style={styles.erro}>{erro}</p>}

          {!carregando && reservas.length === 0 && (
            <div style={styles.vazio}>
              <p style={styles.vazioIcone}>🏨</p>
              <p style={styles.vazioTexto}>Você ainda não tem reservas</p>
              <button onClick={() => navigate('/hoteis')} style={styles.botaoHoteis}>
                Ver hotéis disponíveis
              </button>
            </div>
          )}

          <div style={styles.lista}>
            {reservas.map((reserva) => {
              const noites = calcularNoites(reserva.dataEntrada, reserva.dataSaida)
              const total = noites * (reserva.hotel?.preco || 0)
              const isCancelada = reserva.status === 'cancelada'
              return (
                <div key={reserva.id} style={{ ...styles.card, opacity: isCancelada ? 0.7 : 1 }}>
                  <div style={styles.cardTopo}>
                    <div>
                      <h3 style={styles.hotelNome}>{reserva.hotel?.nome || 'Hotel'}</h3>
                      <p style={styles.hotelLocal}>📍 {reserva.hotel?.cidade}, {reserva.hotel?.estado}</p>
                    </div>
                    <div style={styles.cardTopoDir}>
                      <span style={{ ...styles.badge, color: corStatus(reserva.status), backgroundColor: corStatus(reserva.status) + '20' }}>
                        {reserva.status || 'pendente'}
                      </span>
                      {!isCancelada && (
                        <button
                          onClick={() => handleCancelar(reserva.id)}
                          disabled={cancelando === reserva.id}
                          style={styles.botaoCancelar}
                        >
                          {cancelando === reserva.id ? 'Cancelando...' : 'Cancelar'}
                        </button>
                      )}
                    </div>
                  </div>
                  <hr style={styles.divisor} />
                  <div style={styles.cardInfo}>
                    <div style={styles.infoItem}>
                      <span style={styles.infoLabel}>Check-in</span>
                      <span style={styles.infoValor}>{formatarData(reserva.dataEntrada)}</span>
                    </div>
                    <div style={styles.infoItem}>
                      <span style={styles.infoLabel}>Check-out</span>
                      <span style={styles.infoValor}>{formatarData(reserva.dataSaida)}</span>
                    </div>
                    <div style={styles.infoItem}>
                      <span style={styles.infoLabel}>Noites</span>
                      <span style={styles.infoValor}>{noites}</span>
                    </div>
                    <div style={styles.infoItem}>
                      <span style={styles.infoLabel}>Total</span>
                      <span style={{ ...styles.infoValor, fontWeight: '700', color: '#111827' }}>
                        R$ {total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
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
  nav: { display: 'flex', alignItems: 'center', gap: '24px' },
  navLink: { fontSize: '14px', color: '#6b7280', textDecoration: 'none' },
  navLinkAtivo: { fontSize: '14px', color: '#2563eb', textDecoration: 'none', fontWeight: '600' },
  botaoLogout: { backgroundColor: 'transparent', border: '1px solid #e5e7eb', borderRadius: '6px', padding: '6px 14px', fontSize: '13px', cursor: 'pointer', color: '#374151' },
  main: { flex: 1, padding: '40px 32px' },
  conteudo: { maxWidth: '800px', margin: '0 auto' },
  titulo: { fontSize: '28px', fontWeight: '700', color: '#111827', margin: '0 0 4px 0' },
  subtitulo: { fontSize: '15px', color: '#6b7280', margin: '0 0 32px 0' },
  mensagem: { textAlign: 'center', color: '#6b7280', fontSize: '15px' },
  erro: { textAlign: 'center', color: '#dc2626', fontSize: '15px' },
  vazio: { textAlign: 'center', padding: '60px 20px' },
  vazioIcone: { fontSize: '64px', margin: '0 0 16px 0' },
  vazioTexto: { fontSize: '18px', color: '#6b7280', margin: '0 0 24px 0' },
  botaoHoteis: { backgroundColor: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '12px 24px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
  lista: { display: 'flex', flexDirection: 'column', gap: '16px' },
  card: { backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e5e7eb', padding: '24px' },
  cardTopo: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' },
  cardTopoDir: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' },
  hotelNome: { fontSize: '18px', fontWeight: '700', color: '#111827', margin: '0 0 4px 0' },
  hotelLocal: { fontSize: '13px', color: '#6b7280', margin: 0 },
  badge: { fontSize: '12px', fontWeight: '600', padding: '4px 10px', borderRadius: '20px', textTransform: 'capitalize' },
  botaoCancelar: { backgroundColor: 'transparent', border: '1px solid #fca5a5', color: '#dc2626', borderRadius: '6px', padding: '5px 12px', fontSize: '12px', fontWeight: '500', cursor: 'pointer' },
  divisor: { border: 'none', borderTop: '1px solid #e5e7eb', margin: '0 0 16px 0' },
  cardInfo: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' },
  infoItem: { display: 'flex', flexDirection: 'column', gap: '4px' },
  infoLabel: { fontSize: '12px', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' },
  infoValor: { fontSize: '15px', color: '#374151', fontWeight: '500' },
  footer: { backgroundColor: '#f3f4f6', padding: '16px', textAlign: 'center', borderTop: '1px solid #e5e7eb' },
  footerTexto: { fontSize: '13px', color: '#6b7280', margin: 0 },
}
