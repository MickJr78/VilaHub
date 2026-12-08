import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Shield, Settings, LogOut, Loader2, Save, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function ProfilePage() {
  const navigate = useNavigate();
  const { user, profile, updateProfile, signOut } = useAuth();
  const [displayName, setDisplayName] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setSaving(true);
    const { error } = await updateProfile(displayName.trim());
    setSaving(false);
    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Perfil atualizado com sucesso' });
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <main className="profile-page">
      <div className="profile-container">
        <header className="profile-header">
          <div className="profile-avatar">
            <User size={48} />
          </div>
          <div className="profile-info">
            <h1>{displayName || profile?.display_name || 'Membro VilaHub'}</h1>
            <p className="virtual-id">ID Virtual: {profile?.virtual_id ? profile.virtual_id.slice(0, 8) + '...' : '—'}</p>
            <p className="email">{user?.email}</p>
          </div>
        </header>

        <form onSubmit={handleSave} className="profile-form">
          {message && (
            <div className={`form-message ${message.type}`} role="alert">
              {message.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
              <span>{message.text}</span>
            </div>
          )}

          <section className="form-section">
            <h2>Informações do Perfil</h2>
            <div className="form-group">
              <label htmlFor="displayName">Nome de exibição</label>
              <div className="input-wrapper">
                <User size={20} />
                <input
                  id="displayName"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Como você quer ser chamado na comunidade"
                  maxLength={40}
                />
              </div>
              <p className="form-hint">Visível para outros membros da sua comunidade. Opcional.</p>
            </div>

            <div className="form-group readonly-field">
              <label>E-mail</label>
              <div className="input-wrapper">
                <Mail size={20} />
                <input type="email" value={user?.email || ''} readOnly />
              </div>
              <p className="form-hint">Não pode ser alterado. Usado para login e recuperação.</p>
            </div>

            <div className="form-group readonly-field">
              <label>ID Virtual</label>
              <div className="input-wrapper">
                <Shield size={20} />
                <input type="text" value={profile?.virtual_id || '—'} readOnly />
              </div>
              <p className="form-hint">Identificador único e permanente gerado pela plataforma. Não é CPF nem documento oficial.</p>
            </div>
          </section>

          <section className="form-section">
            <h2>Configurações da Conta</h2>
            <div className="settings-list">
              <button type="button" className="setting-item">
                <Settings size={20} />
                <span>Privacidade e notificações</span>
              </button>
              <button type="button" className="setting-item">
                <Shield size={20} />
                <span>Segurança e autenticação</span>
              </button>
              <button type="button" className="setting-item danger" onClick={handleSignOut}>
                <LogOut size={20} />
                <span>Sair da conta</span>
              </button>
            </div>
          </section>

          <button type="submit" className="button button-primary" disabled={saving}>
            {saving ? (
              <>
                <Loader2 size={20} className="spinner" />
                Salvando...
              </>
            ) : (
              <>
                <Save size={20} /> Salvar alterações
              </>
            )}
          </button>
        </form>
      </div>
    </main>
  );
}