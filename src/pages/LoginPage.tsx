import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErro('')
    setCarregando(true)
    try {
      await login(email, senha)
      navigate('/hoteis')
    } catch {
      setErro('E-mail ou senha incorretos.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div style={styles.pagina}>
      <div style={styles.container}>

        {/* Logo */}
        <div style={styles.logoArea}>
          <span style={styles.logo}>DNC<span style={styles.logoDestaque}>✦</span></span>
          <p style={styles.logoSub}>Hotels</p>
        </div>

        <h1 style={styles.titulo}>Bem-vindo de volta</h1>
        <p style={styles.subtitulo}>Faça login para continuar</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.campo}>
            <label style={styles.label}>E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.campo}>
            <label style={styles.label}>Senha</label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="••••••••"
              required
              style={styles.input}
            />
          </div>

          {erro && <p style={styles.erro}>{erro}</p>}

          <button type="submit" disabled={carregando} style={styles.botao}>
            {carregando ? 'Entrando...' : 'Continuar'}
          </button>
        </form>

        <p style={styles.ou}>ou</p>

        <a href="/cadastro" style={styles.link}>Cadastre-se</a>
        <a href="/recuperar" style={styles.link}>Esqueci minha senha</a>

      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerTexto}>© 2024 Escola DNC - Hotels, Inc.</p>
      </footer>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  pagina: { minHeight: '100vh', backgroundColor: '#f9fafb', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px' },
  container: { backgroundColor: '#ffffff', borderRadius: '16px', padding: '40px', width: '100%', maxWidth: '400px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  logoArea: { textAlign: 'center', marginBottom: '20px' },
  logo: { fontSize: '28px', fontWeight: '800', color: '#111827' },
  logoDestaque: { color: '#2563eb' },
  logoSub: { fontSize: '13px', color: '#6b7280', margin: '2px 0 0 0', letterSpacing: '0.1em', textTransform: 'uppercase' },
  titulo: { fontSize: '22px', fontWeight: '700', color: '#111827', margin: '0 0 4px 0', textAlign: 'center' },
  subtitulo: { fontSize: '14px', color: '#6b7280', margin: '0 0 24px 0', textAlign: 'center' },
  form: { display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' },
  campo: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '13px', fontWeight: '600', color: '#374151' },
  input: { padding: '12px 14px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '14px', color: '#111827', outline: 'none', width: '100%', boxSizing: 'border-box' },
  erro: { color: '#dc2626', fontSize: '13px', margin: 0, textAlign: 'center' },
  botao: { backgroundColor: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '13px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', width: '100%' },
  ou: { fontSize: '13px', color: '#9ca3af', margin: '16px 0', textAlign: 'center' },
  link: { display: 'block', textAlign: 'center', color: '#2563eb', fontWeight: '600', textDecoration: 'none', fontSize: '14px', marginBottom: '8px' },
  footer: { marginTop: '32px', textAlign: 'center' },
  footerTexto: { fontSize: '13px', color: '#6b7280', margin: 0 },
}
