# Diretrizes de arquitetura

## Princípio

A arquitetura deve evoluir em módulos com limites claros de domínio. Decisão registrada: Supabase + PostgreSQL como infraestrutura inicial do MVP, com autenticação gerenciada e políticas RLS. As regras de negócio e os identificadores do VilaHub permanecem sob controle da aplicação, evitando dependência conceitual do fornecedor.

## Domínios candidatos

- **Identity & Accounts:** contas, autenticação, identidade virtual e recuperação.
- **Territorial Network:** municípios, diretório, demanda, ativação e migração residencial virtual.
- **Community:** perfis, espaços, publicações, participação e moderação.
- **Governance:** candidaturas, eleições, mandatos, permissões e solicitações.
- **AETHER Policy & Audit:** políticas versionadas, aprovações, trilhas de auditoria e controles centrais.
- **Aurora Economy:** tesouros, razão contábil, emissão, validação de atividade e transferências.
- **Commerce:** lojas, locações, catálogo de serviços e cobranças autorizadas em reais.
- **Mobility & Diplomacy:** viagens, autorizações e cooperação intercomunitária.
- **Memorial:** fluxo excepcional, consentimento, revisão e preservação memorial.

## Regras técnicas fundamentais

1. Separar autenticação, autorização e identidade virtual.
2. Aplicar autorização no servidor para toda operação sensível; nunca confiar apenas na interface.
3. Registrar auditoria para mudanças de permissões, eleições, decisões administrativas e movimentações econômicas.
4. Tratar AUR com razão contábil imutável ou correções compensatórias, sem edição silenciosa de histórico.
5. Usar operações idempotentes para emissão, transferências, pagamentos e processamento de eventos.
6. Não misturar saldos de AUR com valores em reais.
7. Minimizar dados pessoais e definir retenção, finalidade e acesso por papel.
8. Usar estados explícitos para municípios e recursos ainda não ativados.
9. Projetar filas, retentativas e consistência para processos assíncronos desde o início, sem antecipar complexidade desnecessária.
10. Manter segredos fora do repositório e fornecer arquivos de exemplo sem credenciais reais.

## Infraestrutura inicial aprovada

- **Banco:** PostgreSQL gerenciado pelo Supabase.
- **Autenticação:** Supabase Auth; o identificador virtual do VilaHub é independente do ID de autenticação.
- **Acesso web:** `@supabase/supabase-js` no frontend usando apenas URL do projeto e chave publishable.
- **Segurança:** RLS habilitada em todas as tabelas expostas; permissões mínimas e políticas explícitas.
- **Evolução:** migrações SQL versionadas em `supabase/migrations/`; nunca aplicar mudanças estruturais manualmente sem registrar migração.
- **Segredos:** chaves secret/service-role e credenciais administrativas somente em ambiente servidor/gerenciador de segredos. Nunca no bundle web ou Git.
- **Ambientes:** desenvolvimento local, homologação e produção separados. Nenhum projeto remoto será alterado até confirmar o projeto e seu ambiente.

## Estratégia de implementação

Começar com um monólito modular bem delimitado, salvo evidência concreta de que serviços separados são necessários. Definir contratos internos e limites de domínio para permitir extração futura sem impor a complexidade operacional de microserviços cedo demais.

## Qualidade e entrega

- Testes unitários para regras de domínio.
- Testes de integração para persistência, autenticação e autorização.
- Testes de ponta a ponta para fluxos críticos.
- Verificações automatizadas de formatação, lint, tipos e dependências vulneráveis.
- Ambientes separados para desenvolvimento, homologação e produção.
- Migrações de banco versionadas e reversíveis sempre que possível.
- Observabilidade com logs estruturados, métricas e rastreamento, evitando dados pessoais em logs.

## Decisões pendentes

A escolha de infraestrutura inicial está aprovada conforme a seção acima. Permanecem pendentes hospedagem do frontend, configuração dos ambientes Supabase, políticas finais de autenticação, critérios de ativação territorial e avaliação de custos.
