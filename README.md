# VilaHub

**Uma rede de comunidades virtuais conectadas aos municípios brasileiros.**

O VilaHub é uma plataforma para criação, organização e desenvolvimento de comunidades digitais territoriais. Cada município brasileiro poderá ter sua própria comunidade, conectada a uma rede nacional, com participação dos moradores, comércio virtual, atividades comunitárias e cooperação entre localidades.

> O VilaHub é uma plataforma digital privada. Suas identidades, comunidades, cargos e moedas virtuais não substituem documentos, instituições, direitos ou moedas oficiais.

## Começar a desenvolver

### Requisitos

- Node.js 20.19+ ou 22.12+
- npm

### Instalação

```bash
npm install
cp .env.example .env.local
# Preencha VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY no .env.local
npm run dev
```

O Vite exibirá o endereço local para abrir no navegador.

### Verificações

```bash
npm run typecheck
npm run build
npm run preview
```

## Visão do produto

- **Rede territorial:** um espaço VilaHub por município brasileiro. Todos os municípios podem constar no diretório nacional; comunidades são ativadas quando os critérios de implantação forem atendidos.
- **Expansão gradual:** começar por um município-piloto e ativar novas comunidades conforme demanda real, capacidade operacional e critérios transparentes.
- **Participação:** pessoas podem se cadastrar mesmo antes da ativação do município onde residem ou pelo qual têm interesse, participando inicialmente de uma comunidade ativa.
- **Identidade virtual:** cada conta possui um identificador próprio, permanente e emitido pela plataforma. Telefone é meio de contato/autenticação, não identidade civil. CPF não é o identificador principal.
- **Governança comunitária:** prefeitos de bairro são eleitos pelos membros, em eleições com múltiplos candidatos e mandato anual. Suas competências são delimitadas pelas regras da plataforma.
- **AETHER:** autoridade central responsável pelas políticas fundamentais, segurança, auditoria, critérios de expansão e regras econômicas.
- **Economia comunitária:** Aurora (AUR) é uma moeda virtual de planejamento e gestão dos tesouros comunitários, emitida por atividades produtivas validadas. Não é conversão automática da economia real nem saldo pessoal de prefeitos.
- **Comércio e serviços:** cobranças em reais ficam limitadas a produtos e serviços explicitamente definidos pela plataforma. Custos reais, preços comerciais virtuais e movimentações de AUR devem permanecer separados.
- **Conexão entre comunidades:** cooperação e viagens autorizadas entre municípios, respeitando autonomia local, consentimento e regras nacionais.

## Princípios

1. Privacidade, segurança e proteção de dados desde a concepção.
2. Transparência em eleições, critérios de ativação, emissão de AUR e transferências entre tesouros.
3. Prevenção a fraude, contas artificiais, manipulação de eleições e exploração econômica.
4. Separação clara entre identidade virtual e identidade civil.
5. Nenhuma funcionalidade deve sugerir que cargos ou documentos do VilaHub possuem validade governamental.
6. Acessibilidade, rastreabilidade e auditoria das ações administrativas.

## Documentação

- `docs/PRODUCT_SPEC.md` — especificação inicial do produto.
- `docs/MVP_SCOPE.md` — escopo, critérios de aceite e sequência do MVP.
- `docs/SECURITY_BASELINE.md` — requisitos iniciais de segurança e privacidade.
- `supabase/migrations/` — esquema inicial versionado do PostgreSQL.
- `docs/ARCHITECTURE.md` — diretrizes de arquitetura.
- `docs/DECISIONS/` — decisões técnicas registradas.

## Estado atual

A fundação do frontend está em andamento. A interface atual é demonstrativa e usa dados ilustrativos; ainda não há backend, autenticação, pagamentos ou economia operacional.
