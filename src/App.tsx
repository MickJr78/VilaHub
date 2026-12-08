import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Compass,
  Globe2,
  Landmark,
  MapPin,
  Menu,
  Network,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from "./context/AuthContext";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import { ConfirmationPage } from "./pages/ConfirmationPage";
import { ProfilePage } from "./pages/ProfilePage";
import { MunicipalityDirectory } from "./components/MunicipalityDirectory";
import { InterestModal } from "./components/InterestModal";
import "./styles.css";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen">Carregando...</div>;
  return user ? <>{children}</> : <Navigate to="/login" replace />;
}

function PublicOnlyRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen">Carregando...</div>;
  return !user ? <>{children}</> : <Navigate to="/perfil" replace />;
}

function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="VilaHub, início" onClick={closeMenu}>
          <span className="brand-mark"><Network size={22} strokeWidth={2.4} /></span>
          <span>Vila<span className="brand-accent">Hub</span></span>
        </Link>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Navegação principal">
          <Link to="/municipios" onClick={closeMenu}>Municípios</Link>
          {user ? (
            <>
              <Link to="/perfil" onClick={closeMenu}>Perfil</Link>
              <button className="nav-cta" onClick={async () => { await signOut(); closeMenu(); }}>
                Sair <ArrowRight size={16} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={closeMenu} className="button button-quiet">Entrar</Link>
              <Link to="/cadastro" onClick={closeMenu} className="nav-cta">Criar conta <ArrowRight size={16} /></Link>
            </>
          )}
        </nav>
      </header>

      <main id="main-content">{children}</main>

      <footer className="site-footer">
        <Link className="brand footer-brand" to="/"><span className="brand-mark"><Network size={20} /></span><span>Vila<span className="brand-accent">Hub</span></span></Link>
        <p>Comunidades mais fortes começam com conexões melhores.</p>
        <span className="footer-meta">PROJETO EM DESENVOLVIMENTO · 2026</span>
      </footer>
    </>
  );
}

function HomePage() {

  return (
    <>
      <section className="hero" id="inicio">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> UM NOVO JEITO DE CONSTRUIR COMUNIDADE</div>
          <h1>O futuro das comunidades começa <span>perto de você.</span></h1>
          <p className="hero-description">
            Um espaço digital para conectar pessoas, fortalecer comunidades e criar novas possibilidades
            de desenvolvimento em cada município do Brasil.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/municipios">Conheça a rede <ArrowRight size={18} /></Link>
            <Link className="button button-quiet" to="/sobre">Entenda o VilaHub <ArrowDownRight size={18} /></Link>
          </div>
          <div className="hero-note"><ShieldCheck size={16} /> Comunidade, transparência e participação desde a base.</div>
        </div>

        <div className="hero-visual" aria-label="Representação visual de uma rede de comunidades conectadas">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="network-core"><Network size={42} /><span>VilaHub</span><small>REDE DE COMUNIDADES</small></div>
          <div className="orbit-node node-top"><Users size={19} /><span>Pessoas</span></div>
          <div className="orbit-node node-right"><Landmark size={19} /><span>Municípios</span></div>
          <div className="orbit-node node-bottom"><Globe2 size={19} /><span>Conexões</span></div>
          <div className="orbit-node node-left"><Sparkles size={19} /><span>Ideias</span></div>
          <div className="visual-caption">Uma rede. Muitas comunidades. Um futuro compartilhado.</div>
        </div>
        <div className="hero-bottom-line"><span>01 / UMA REDE NACIONAL</span><span>FEITA DE PESSOAS, NÃO DE FRONTEIRAS</span></div>
      </section>

      <section className="intro-section section-wrap" id="sobre">
        <div className="section-kicker">01 — A IDEIA</div>
        <div className="intro-grid">
          <h2>Uma comunidade digital para cada município.</h2>
          <div className="intro-copy">
            <p>
              O VilaHub nasce com uma proposta simples e ambiciosa: dar a cada município brasileiro
              um espaço próprio dentro de uma rede nacional, onde pessoas possam participar,
              colaborar e desenvolver iniciativas locais.
            </p>
            <p>
              A expansão acontece por etapas. O diretório nacional pode mostrar todos os municípios,
              enquanto cada comunidade é ativada quando estiver pronta para funcionar com segurança.
            </p>
          </div>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-icon"><Users size={21} /></span>
            <h3>Pessoas no centro</h3>
            <p>Participação, convivência e colaboração como ponto de partida.</p>
          </article>
          <article className="feature-card">
            <span className="feature-icon"><MapPin size={21} /></span>
            <h3>Raízes locais</h3>
            <p>Uma comunidade vinculada a cada município, conectada nacionalmente.</p>
          </article>
          <article className="feature-card">
            <span className="feature-icon"><Compass size={21} /></span>
            <h3>Desenvolvimento</h3>
            <p>Espaço para ideias, iniciativas, comércio e cooperação responsável.</p>
          </article>
        </div>
      </section>

      <section className="principles-section section-wrap" id="principios">
        <div className="section-kicker">03 — O QUE NÃO MUDA</div>
        <div className="principles-layout">
          <div>
            <h2>Crescer com responsabilidade. Sempre.</h2>
            <p className="principles-lead">Tecnologia só faz sentido quando fortalece a confiança. Por isso, alguns princípios vêm antes de qualquer funcionalidade.</p>
          </div>
          <div className="principles-list">
            <div><span>01</span><p><strong>Privacidade por padrão</strong>Dados pessoais tratados com finalidade clara e proteção desde a concepção.</p></div>
            <div><span>02</span><p><strong>Governança transparente</strong>Regras, permissões e decisões administrativas rastreáveis.</p></div>
            <div><span>03</span><p><strong>Economia responsável</strong>Contabilidade virtual separada de pagamentos e custos em reais.</p></div>
            <div><span>04</span><p><strong>Identidade própria</strong>Identidade virtual sem se apresentar como documento oficial ou civil.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}

function AppRoutes() {
  const [interestMunicipality, setInterestMunicipality] = useState<{ id: string; name: string } | null>(null);

  return (
    <>
      <Routes>
      <Route path="/" element={<Layout><HomePage /></Layout>} />
      <Route path="/sobre" element={<Layout><HomePage /></Layout>} />
      <Route path="/municipios" element={<Layout><MunicipalityDirectory onRegisterInterest={setInterestMunicipality} /></Layout>} />
      <Route path="/login" element={<Layout><PublicOnlyRoute><LoginPage /></PublicOnlyRoute></Layout>} />
      <Route path="/cadastro" element={<Layout><PublicOnlyRoute><RegisterPage /></PublicOnlyRoute></Layout>} />
      <Route path="/recuperar-senha" element={<Layout><PublicOnlyRoute><ResetPasswordPage /></PublicOnlyRoute></Layout>} />
      <Route path="/confirmacao" element={<Layout><PublicOnlyRoute><ConfirmationPage /></PublicOnlyRoute></Layout>} />
      <Route path="/perfil" element={<Layout><ProtectedRoute><ProfilePage /></ProtectedRoute></Layout>} />
      <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <InterestModal municipality={interestMunicipality} onClose={() => setInterestMunicipality(null)} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}