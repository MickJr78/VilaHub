import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Compass,
  Globe2,
  Landmark,
  MapPin,
  Menu,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { municipalities, statusLabels, type MunicipalityStatus } from "./data/municipalities";

const statusClass: Record<MunicipalityStatus, string> = {
  pilot: "status status-pilot",
  preparation: "status status-preparation",
  directory: "status status-directory",
};

function App() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredMunicipalities = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("pt-BR");
    if (!normalized) return municipalities;
    return municipalities.filter((municipality) =>
      `${municipality.name} ${municipality.state} ${municipality.region}`
        .toLocaleLowerCase("pt-BR")
        .includes(normalized),
    );
  }, [query]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="VilaHub, início" onClick={closeMenu}>
          <span className="brand-mark"><Network size={22} strokeWidth={2.4} /></span>
          <span>Vila<span className="brand-accent">Hub</span></span>
        </a>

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
          <a href="#conceito" onClick={closeMenu}>O projeto</a>
          <a href="#rede" onClick={closeMenu}>Rede nacional</a>
          <a href="#principios" onClick={closeMenu}>Princípios</a>
          <a className="nav-cta" href="#rede" onClick={closeMenu}>Explorar municípios <ArrowRight size={16} /></a>
        </nav>
      </header>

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
            <a className="button button-primary" href="#rede">Conheça a rede <ArrowRight size={18} /></a>
            <a className="button button-quiet" href="#conceito">Entenda o VilaHub <ArrowDownRight size={18} /></a>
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

      <section className="intro-section section-wrap" id="conceito">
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

      <section className="network-section" id="rede">
        <div className="section-wrap">
          <div className="network-heading">
            <div>
              <div className="section-kicker">02 — REDE TERRITORIAL</div>
              <h2>O Brasil inteiro no horizonte.</h2>
              <p>Explore uma amostra ilustrativa do diretório. Os estados exibidos aqui não representam dados operacionais.</p>
            </div>
            <div className="network-count"><strong>5.500+</strong><span>municípios no Brasil*</span></div>
          </div>

          <label className="search-box">
            <Search size={19} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busque um município ou estado..."
              aria-label="Buscar município ou estado"
            />
            <span>BUSCAR</span>
          </label>

          <div className="municipality-grid" aria-live="polite">
            {filteredMunicipalities.map((municipality) => (
              <article className="municipality-card" key={municipality.name}>
                <div className="municipality-top">
                  <span className="municipality-pin"><MapPin size={17} /></span>
                  <span className={statusClass[municipality.status]}>{statusLabels[municipality.status]}</span>
                </div>
                <h3>{municipality.name}</h3>
                <span className="municipality-region">{municipality.state} · {municipality.region}</span>
                <p>{municipality.description}</p>
                <span className="card-arrow" aria-hidden="true"><ArrowUpRightIcon /></span>
              </article>
            ))}
            {filteredMunicipalities.length === 0 && (
              <div className="empty-state">Nenhum município encontrado nessa amostra. Tente outro nome.</div>
            )}
          </div>
          <p className="data-note">* Número aproximado usado como referência de apresentação. A lista acima é apenas demonstrativa e não representa o cadastro oficial de municípios nem o status real de ativação.</p>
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

      <footer className="site-footer">
        <a className="brand footer-brand" href="#inicio"><span className="brand-mark"><Network size={20} /></span><span>Vila<span className="brand-accent">Hub</span></span></a>
        <p>Comunidades mais fortes começam com conexões melhores.</p>
        <span className="footer-meta">PROJETO EM DESENVOLVIMENTO · 2026</span>
      </footer>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={17} />;
}

export default App;
