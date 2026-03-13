import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function CadastroPage() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErro('')

    if (senha !== confirmarSenha) {
      setErro('As senhas não coincidem.')
      return
    }

    if (senha.length < 6) {
      setErro('A senha deve ter pelo menos 6 caracteres.')
      return
    }

    setCarregando(true)
    try {
      await api.post('/usuarios', { nome, email, senha })
      alert('Cadastro realizado com sucesso! Faça login para continuar.')
      navigate('/login')
    } catch (err: any) {
      const mensagem = err?.response?.data?.message
      if (Array.isArray(mensagem)) {
        setErro(mensagem.join(', '))
      } else {
        setErro(mensagem || 'Erro ao realizar cadastro. Tente novamente.')
      }
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div style={styles.pagina}>
      <div style={styles.container}>
        <div style={styles.logoArea}>
          <span style={styles.logo}>DNC<span style={styles.logoDestaque}>✦</span></span>
          <p style={styles.logoSub}>Hotels</p>
        </div>

        <h1 style={styles.titulo}>Crie sua conta</h1>
        <p style={styles.subtitulo}>Preencha os dados abaixo para se cadastrar</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.campo}>
            <label style={styles.label}>Nome completo</label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Seu nome"
              required
              style={styles.input}
            />
          </div>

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
              placeholder="Mínimo 6 caracteres"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.campo}>
            <label style={styles.label}>Confirmar senha</label>
            <input
              type="password"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              placeholder="Repita a senha"
              required
              style={styles.input}
            />
          </div>

          {erro && <p style={styles.erro}>{erro}</p>}

          <button type="submit" disabled={carregando} style={styles.botao}>
            {carregando ? 'Cadastrando...' : 'Criar conta'}
          </button>
        </form>

        <p style={styles.linkTexto}>
          Já tem uma conta?{' '}
          <a href="/login" style={styles.link}>Entrar</a>
        </p>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  pagina: { minHeight: '100vh', backgroundColor: '#f9fafb', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' },
  container: { backgroundColor: '#ffffff', borderRadius: '16px', padding: '40px', width: '100%', maxWidth: '420px', boxShadow: '0 4px 24px rgba(0,0,0,0.08)' },
  logoArea: { textAlign: 'center', marginBottom: '24px' },
  logo: { fontSize: '28px', fontWeight: '800', color: '#111827' },
  logoDestaque: { color: '#2563eb' },
  logoSub: { fontSize: '13px', color: '#6b7280', margin: '2px 0 0 0', letterSpacing: '0.1em', textTransform: 'uppercase' },
  titulo: { fontSize: '22px', fontWeight: '700', color: '#111827', margin: '0 0 4px 0', textAlign: 'center' },
  subtitulo: { fontSize: '14px', color: '#6b7280', margin: '0 0 28px 0', textAlign: 'center' },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  campo: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '13px', fontWeight: '600', color: '#374151' },
  input: { padding: '12px 14px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '14px', color: '#111827', outline: 'none' },
  erro: { color: '#dc2626', fontSize: '13px', margin: 0, textAlign: 'center' },
  botao: { backgroundColor: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '13px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', marginTop: '4px' },
  linkTexto: { textAlign: 'center', fontSize: '14px', color: '#6b7280', margin: '20px 0 0 0' },
  link: { color: '#2563eb', fontWeight: '600', textDecoration: 'none' },
}
