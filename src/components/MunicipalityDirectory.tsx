import { useState, useMemo } from 'react';
import { Search, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';
import { useMunicipalities, useSearchMunicipalities } from '../hooks/useMunicipalities';
import type { Municipality } from '../types/municipality';
import { statusLabels, statusColors } from '../types/municipality';

interface MunicipalityDirectoryProps {
  onRegisterInterest: (municipality: { id: string; name: string }) => void;
}

export function MunicipalityDirectory({ onRegisterInterest }: MunicipalityDirectoryProps) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'preparation' | 'directory'>('all');

  const { data: allMunicipalities, isLoading, error } = useMunicipalities();
  const { data: searchResults } = useSearchMunicipalities(query);

  const municipalities = useMemo(() => {
    const source = query.trim().length >= 2 ? searchResults : allMunicipalities;
    if (!source) return [];

    let filtered = source;
    if (activeTab !== 'all') {
      filtered = source.filter(m => m.status === activeTab);
    }
    return filtered;
  }, [allMunicipalities, searchResults, query, activeTab]);

  const tabs = [
    { key: 'all', label: 'Todas', count: allMunicipalities?.length || 0 },
    { key: 'active', label: 'Ativas', count: allMunicipalities?.filter(m => m.status === 'active').length || 0 },
    { key: 'preparation', label: 'Em preparação', count: allMunicipalities?.filter(m => m.status === 'preparation').length || 0 },
    { key: 'directory', label: 'No diretório', count: allMunicipalities?.filter(m => m.status === 'directory').length || 0 },
  ];

  if (isLoading) {
    return (
      <section className="network-section" id="rede">
        <div className="section-wrap">
          <div className="loading-grid" aria-live="polite">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="municipality-card skeleton" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="network-section" id="rede">
        <div className="section-wrap">
          <div className="error-state">
            <ShieldCheck size={48} />
            <h2>Erro ao carregar municípios</h2>
            <p>{error.message}</p>
          </div>
        </div>
      </section>
    );
  }

  const handleInterestClick = (municipality: Municipality) => {
    onRegisterInterest({ id: municipality.id, name: municipality.name });
  };

  return (
    <section className="network-section" id="rede">
      <div className="section-wrap">
        <div className="network-heading">
          <div>
            <div className="section-kicker">02 — REDE TERRITORIAL</div>
            <h2>O Brasil inteiro no horizonte.</h2>
            <p>Explore o diretório de comunidades. Comunidades ativas permitem participação completa.</p>
          </div>
        </div>

        <div className="search-tabs">
          <label className="search-box">
            <Search size={19} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busque uma comunidade ou estado..."
              aria-label="Buscar comunidade ou estado"
            />
            <span>BUSCAR</span>
          </label>

          <div className="tabs" role="tablist" aria-label="Filtrar por status">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                role="tab"
                aria-selected={activeTab === tab.key}
                className={`tab ${activeTab === tab.key ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
              >
                {tab.label}
                <span className="tab-count">{tab.count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="municipality-grid" aria-live="polite">
          {municipalities.length === 0 ? (
            <div className="empty-state">
              {query ? 'Nenhuma comunidade encontrada. Tente outro termo.' : 'Nenhuma comunidade cadastrada ainda.'}
            </div>
          ) : (
            municipalities.map((municipality) => (
              <article key={municipality.id} className="municipality-card">
                <div className="municipality-top">
                  <span className="municipality-pin"><MapPin size={17} /></span>
                  <span className={`${statusColors[municipality.status]}`}>{statusLabels[municipality.status]}</span>
                </div>
                <h3>{municipality.name}</h3>
                <span className="municipality-region">{municipality.state_code} · {municipality.region}</span>
                <p>
                  {municipality.status === 'active'
                    ? 'Comunidade ativa — participação completa disponível'
                    : municipality.status === 'preparation'
                    ? 'Em preparação — registro de interesse disponível'
                    : 'No diretório nacional — aguardando ativação'}
                </p>
                {municipality.status !== 'active' && (
                  <button
                    className="button button-quiet card-action"
                    onClick={() => handleInterestClick(municipality)}
                    aria-label={`Registrar interesse em ${municipality.name}`}
                  >
                    Tenho interesse <ArrowRight size={16} />
                  </button>
                )}
                {municipality.status === 'active' && (
                  <a href="#" className="button button-primary card-action">
                    Acessar comunidade <ArrowRight size={16} />
                  </a>
                )}
              </article>
            ))
          )}
        </div>

        <p className="data-note">
          Dados do IBGE. Estados e regiões para navegação. Ativação depende de critérios públicos definidos pela plataforma.
          <br />
          Identificadores virtuais, cargos e moedas do VilaHub não substituem documentos, instituições ou moedas oficiais.
        </p>
      </div>
    </section>
  );
}