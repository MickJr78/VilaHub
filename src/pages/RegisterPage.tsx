import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle, Loader2, Phone, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function RegisterPage() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }
    if (password.length < 8) {
      setError('A senha deve ter pelo menos 8 caracteres');
      return;
    }
    if (!acceptedTerms) {
      setError('Você deve aceitar os termos e a política de privacidade');
      return;
    }

    setLoading(true);
    const { error } = await signUp(email, password, phone || undefined);
    setLoading(false);

    if (error) {
      setError(error.message);
    } else {
      navigate('/confirmacao');
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <Link to="/" className="brand" aria-label="VilaHub, início">
            <span className="brand-mark"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="M17.7 17H22v-4"/><path d="M3 17h4.3v-4"/><path d="M21 13v4h4"/><path d="M3 3h4v4"/><path d="M3 21v-4h4"/><path d="M12 7 14.5 2.5"/><path d="m15 8-2.5 2.5"/><path d="M9.5 14.5 12 19"/><path d="m9.5 19 2.5-4.5"/></svg></span>
            <span>Vila<span className="brand-accent">Hub</span></span>
          </Link>
          <h1>Criar conta</h1>
          <p>Participe da rede de comunidades do Brasil</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && (
            <div className="auth-error" role="alert">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">E-mail</label>
            <div className="input-wrapper">
              <Mail size={20} />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
                autoComplete="email"
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="phone">Telefone (opcional)</label>
            <div className="input-wrapper">
              <Phone size={20} />
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(11) 99999-9999"
                autoComplete="tel"
                disabled={loading}
              />
            </div>
            <p className="form-hint">Usado apenas para contato e autenticação, não como identificador.</p>
          </div>

          <div className="form-group">
            <label htmlFor="password">Senha</label>
            <div className="input-wrapper">
              <Lock size={20} />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                autoComplete="new-password"
                disabled={loading}
                minLength={8}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <p className="form-hint">Mínimo 8 caracteres</p>
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmar senha</label>
            <div className="input-wrapper">
              <Lock size={20} />
              <input
                id="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
                autoComplete="new-password"
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                required
                disabled={loading}
              />
              <span>
                Aceito os <Link to="/termos">Termos de Uso</Link> e a <Link to="/privacidade">Política de Privacidade</Link>
                <br />
                <span className="checkbox-note">
                  <ShieldCheck size={14} /> Seu identificador virtual é gerado pela plataforma. CPF não é usado como identificador principal.
                </span>
              </span>
            </label>
          </div>

          <button type="submit" className="button button-primary auth-submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 size={20} className="spinner" />
                Criando conta...
              </>
            ) : (
              'Criar conta'
            )}
          </button>
        </form>

        <div className="auth-footer">
          <p>Já tem conta? <Link to="/login">Entrar</Link></p>
        </div>
      </div>
    </main>
  );
}