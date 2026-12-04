# ADR 0002 — Supabase + PostgreSQL para o MVP

- **Status:** aprovado
- **Data:** 2026-12-04
- **Decisores:** produto e engenharia do VilaHub

## Contexto

O MVP precisa de persistência relacional, autenticação, controle de acesso por linha e um fluxo versionado de migrações, sem exigir que a equipe opere infraestrutura de banco desde o início.

## Decisão

Adotar Supabase com PostgreSQL como infraestrutura inicial do MVP:

- Supabase Auth para autenticação.
- PostgreSQL para persistência.
- Row Level Security (RLS) em todas as tabelas expostas.
- `@supabase/supabase-js` no frontend, usando URL e chave publishable.
- Supabase CLI e migrações SQL versionadas no repositório.

## Limites e salvaguardas

- `auth.users.id` identifica a conta no provedor; não é o documento virtual VilaHub.
- `profiles.virtual_id` é um UUID próprio, permanente e independente da autenticação.
- Chaves secret/service-role nunca podem ser usadas no frontend nem versionadas.
- A chave publishable só pode ser usada junto de políticas RLS e permissões mínimas.
- Operações administrativas e regras privilegiadas serão executadas por caminhos confiáveis no servidor.
- Desenvolvimento, homologação e produção devem usar projetos separados.
- O banco remoto só será vinculado ou migrado após confirmação explícita do projeto e ambiente de destino.

## Consequências

**Benefícios**
- Menos operação inicial de infraestrutura.
- PostgreSQL padrão e migrações SQL portáveis.
- Autenticação e RLS integradas.
- Caminho claro para testes locais e ambientes separados.

**Custos e riscos**
- Dependência operacional do fornecedor.
- Necessidade de desenhar e revisar cuidadosamente as políticas RLS.
- Custos e limites do plano devem ser monitorados antes de escalar.
- Estratégia de backup, exportação e recuperação precisa ser testada.

## Alternativas consideradas

- Operar PostgreSQL e autenticação próprios desde o primeiro dia: mais controle, porém maior carga operacional.
- Backend-as-a-service alternativo: pode ser reavaliado se custos, requisitos de residência de dados, disponibilidade ou portabilidade justificarem.
