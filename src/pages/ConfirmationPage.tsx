import { Link } from 'react-router-dom';
import { CheckCircle, Loader2, RotateCcw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';

export function ConfirmationPage() {
  const { session } = useAuth();
  const [resending, setResending] = useState(false);

  useEffect(() => {
    if (session) {
      // Se já tem sessão, redireciona para perfil
    }
  }, [session]);

  const resendConfirmation = async () => {
    // Implementar reenvio de confirmação se necessário
    setResending(true);
    setTimeout(() => setResending(false), 2000);
  };

  return (
    <main className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <Link to="/" className="brand" aria-label="VilaHub, início">
            <span className="brand-mark"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="M17.7 17H22v-4"/><path d="M3 17h4.3v-4"/><path d="M21 13v4h4"/><path d="M3 3h4v4"/><path d="M3 21v-4h4"/><path d="M12 7 14.5 2.5"/><path d="m15 8-2.5 2.5"/><path d="M9.5 14.5 12 19"/><path d="m9.5 19 2.5-4.5"/></svg></span>
            <span>Vila<span className="brand-accent">Hub</span></span>
          </Link>
          <h1>Confirme seu e-mail</h1>
          <p>Enviamos um link de confirmação para seu endereço de e-mail.</p>
        </div>

        <div className="auth-success">
          <CheckCircle size={48} />
          <h2>Verifique sua caixa de entrada</h2>
          <p>Clique no link no e-mail para ativar sua conta.</p>
          <p className="success-note">O link expira em 24 horas. Verifique também a pasta de spam.</p>

          <div className="success-actions">
            <button onClick={resendConfirmation} disabled={resending} className="button button-quiet">
              {resending ? (
                <>
                  <Loader2 size={18} className="spinner" />
                  Enviando...
                </>
              ) : (
                <>
                  <RotateCcw size={18} /> Reenviar e-mail
                </>
              )}
            </button>
            <Link to="/login" className="button button-primary">
              Já confirmei, ir para login
            </Link>
          </div>
        </div>

        <div className="auth-footer">
          <p>Não recebeu? <button onClick={resendConfirmation} disabled={resending} className="link-button">Reenviar</button></p>
        </div>
      </div>
    </main>
  );
}