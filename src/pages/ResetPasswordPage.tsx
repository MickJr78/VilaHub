import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Loader2, CheckCircle, RotateCcw, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function ResetPasswordPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error } = await resetPassword(email);
    setLoading(false);
    if (error) {
      setError(error.message);
    } else {
      setSuccess(true);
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
          <h1>{success ? 'E-mail enviado' : 'Recuperar senha'}</h1>
          <p>{success ? 'Verifique sua caixa de entrada para redefinir sua senha.' : 'Digite seu e-mail para receber um link de recuperação'}</p>
        </div>

        {!success && (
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

            <button type="submit" className="button button-primary auth-submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 size={20} className="spinner" />
                  Enviando...
                </>
              ) : (
                'Enviar link de recuperação'
              )}
            </button>
          </form>
        )}

        {success && (
          <div className="auth-success">
            <CheckCircle size={48} />
            <h2>Verifique seu e-mail</h2>
            <p>Enviamos um link para <strong>{email}</strong> para redefinir sua senha.</p>
            <p className="success-note">O link expira em 24 horas.</p>
            <div className="success-actions">
              <button onClick={() => { setSuccess(false); setEmail(''); }} className="button button-quiet">
                <RotateCcw size={18} /> Enviar novamente
              </button>
              <Link to="/login" className="button button-primary">
                Voltar ao login
              </Link>
            </div>
          </div>
        )}

        <div className="auth-footer">
          <p><Link to="/login">Voltar ao login</Link></p>
        </div>
      </div>
    </main>
  );
}