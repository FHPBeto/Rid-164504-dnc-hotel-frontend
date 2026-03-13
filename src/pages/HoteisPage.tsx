import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/api'

interface Hotel {
  id: number
  nome: string
  descricao: string
  cidade: string
  estado: string
  preco: number
  imagem?: string
}

export default function HoteisPage() {
  const [hoteis, setHoteis] = useState<Hotel[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const { logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    async function buscarHoteis() {
      try {
        const resposta = await api.get('/hoteis')
        setHoteis(resposta.data)
      } catch {
        setErro('Erro ao carregar hotéis.')
      } finally {
        setCarregando(false)
      }
    }
    buscarHoteis()
  }, [])

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div style={styles.pagina}>
      {/* Header */}
      <header style={styles.header}>
        <span style={styles.logo}>DNC<span style={styles.logoDestaque}>✦</span></span>
        <nav style={styles.nav}>
          <a href="/hoteis" style={styles.navLink}>Hotéis</a>
          <a href="/reservas" style={styles.navLink}>Minhas Reservas</a>
          <button onClick={handleLogout} style={styles.botaoLogout}>Sair</button>
        </nav>
      </header>

      {/* Conteúdo principal */}
      <main style={styles.main}>
        <h1 style={styles.titulo}>Hotéis disponíveis</h1>
        <p style={styles.subtitulo}>Encontre o hotel perfeito para sua viagem</p>

        {carregando && <p style={styles.mensagem}>Carregando hotéis...</p>}
        {erro && <p style={styles.erro}>{erro}</p>}

        {!carregando && hoteis.length === 0 && (
          <p style={styles.mensagem}>Nenhum hotel cadastrado ainda.</p>
        )}

        {/* Grid de cards */}
        <div style={styles.grid}>
          {hoteis.map((hotel) => (
            <div key={hotel.id} style={styles.card}>
              {/* Imagem do hotel */}
              <div style={styles.imagemContainer}>
                {hotel.imagem ? (
                  <img src={hotel.imagem} alt={hotel.nome} style={styles.imagem} />
                ) : (
                  <div style={styles.imagemPlaceholder}>🏨</div>
                )}
              </div>

              {/* Informações */}
              <div style={styles.cardConteudo}>
                <h2 style={styles.hotelNome}>{hotel.nome}</h2>
                <p style={styles.hotelLocalizacao}>📍 {hotel.cidade}, {hotel.estado}</p>
                <p style={styles.hotelDescricao}>{hotel.descricao}</p>

                <div style={styles.cardRodape}>
                  <span style={styles.preco}>
                    R$ {Number(hotel.preco).toFixed(2)}<span style={styles.precoLabel}>/noite</span>
                  </span>
                  <button
                    style={styles.botaoReservar}
                    onClick={() => navigate(`/reservar/${hotel.id}`, { state: { hotel } })}
                  >
                    Reservar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerTexto}>© 2024 Escola DNC - Hotels, Inc.</p>
      </footer>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  pagina: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#f9fafb',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e5e7eb',
    padding: '12px 32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#111827',
    letterSpacing: '2px',
  },
  logoDestaque: {
    color: '#2563eb',
    marginLeft: '2px',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
  },
  navLink: {
    fontSize: '14px',
    color: '#374151',
    textDecoration: 'none',
    fontWeight: '500',
  },
  botaoLogout: {
    fontSize: '14px',
    color: '#dc2626',
    background: 'none',
    border: '1px solid #dc2626',
    borderRadius: '6px',
    padding: '6px 14px',
    cursor: 'pointer',
    fontWeight: '500',
  },
  main: {
    flex: 1,
    padding: '40px 32px',
    maxWidth: '1100px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },
  titulo: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 8px 0',
  },
  subtitulo: {
    fontSize: '15px',
    color: '#6b7280',
    margin: '0 0 32px 0',
  },
  mensagem: {
    color: '#6b7280',
    fontSize: '15px',
    textAlign: 'center',
    padding: '40px 0',
  },
  erro: {
    color: '#dc2626',
    fontSize: '14px',
    textAlign: 'center',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '24px',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    border: '1px solid #e5e7eb',
    overflow: 'hidden',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
    display: 'flex',
    flexDirection: 'column',
  },
  imagemContainer: {
    width: '100%',
    height: '180px',
    overflow: 'hidden',
    backgroundColor: '#f3f4f6',
  },
  imagem: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  imagemPlaceholder: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '48px',
    backgroundColor: '#e5e7eb',
  },
  cardConteudo: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  hotelNome: {
    fontSize: '17px',
    fontWeight: '600',
    color: '#111827',
    margin: '0 0 4px 0',
  },
  hotelLocalizacao: {
    fontSize: '13px',
    color: '#6b7280',
    margin: '0 0 8px 0',
  },
  hotelDescricao: {
    fontSize: '13px',
    color: '#4b5563',
    margin: '0 0 16px 0',
    lineHeight: '1.5',
    flex: 1,
  },
  cardRodape: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
  },
  preco: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#111827',
  },
  precoLabel: {
    fontSize: '12px',
    fontWeight: '400',
    color: '#6b7280',
  },
  botaoReservar: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    padding: '8px 16px',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  footer: {
    backgroundColor: '#f3f4f6',
    padding: '16px',
    textAlign: 'center',
    borderTop: '1px solid #e5e7eb',
  },
  footerTexto: {
    fontSize: '13px',
    color: '#6b7280',
    margin: 0,
  },
}
