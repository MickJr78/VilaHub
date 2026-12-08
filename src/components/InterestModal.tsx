import { useState } from 'react';
import { X, MapPin, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useRegisterInterest } from '../hooks/useMunicipalities';

interface InterestModalProps {
  municipality: { id: string; name: string } | null;
  onClose: () => void;
}

export function InterestModal({ municipality, onClose }: InterestModalProps) {
  const { user } = useAuth();
  const registerInterest = useRegisterInterest();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!municipality || !user) return;

    setError('');
    try {
      await registerInterest.mutateAsync(municipality.id);
      setSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erro ao registrar interesse');
    }
  };

  if (!municipality) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h2 id="modal-title">Registrar interesse em <strong>{municipality.name}</strong></h2>
          <button className="modal-close" onClick={onClose} aria-label="Fechar">
            <X size={24} />
          </button>
        </header>

        {success ? (
          <div className="modal-success">
            <CheckCircle size={48} />
            <h3>Interesse registrado!</h3>
            <p>Você será notificado quando <strong>{municipality.name}</strong> for ativado.</p>
            <button className="button button-primary" onClick={onClose}>Fechar</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="modal-form">
            {error && (
              <div className="modal-error" role="alert">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <div className="modal-info">
              <MapPin size={20} />
              <div>
                <p><strong>{municipality.name}</strong> está atualmente no diretório.</p>
                <p>Ao registrar seu interesse, você ajuda a demonstrar demanda para ativação da comunidade.</p>
              </div>
            </div>

            <div className="modal-notice">
              <AlertCircle size={16} />
              <span>O registro de interesse não garante ativação imediata. A ativação depende de critérios públicos definidos pela plataforma.</span>
            </div>

            <div className="modal-actions">
              <button type="button" className="button button-quiet" onClick={onClose} disabled={registerInterest.isPending}>
                Cancelar
              </button>
              <button type="submit" className="button button-primary" disabled={registerInterest.isPending}>
                {registerInterest.isPending ? (
                  <>
                    <Loader2 size={18} className="spinner" />
                    Registrando...
                  </>
                ) : (
                  'Confirmar interesse'
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}