# ADR 0001 — Stack inicial do frontend

- **Status:** aceita para a fundação do frontend.
- **Data:** 2026-12-04.

## Contexto

O VilaHub precisa de uma base web moderna, tipada, simples de executar e compatível com o fluxo de prototipação do Lovable. A arquitetura deve permitir crescimento por domínios sem introduzir infraestrutura distribuída prematuramente.

## Decisão

Adotar React, TypeScript e Vite para o frontend inicial. Usar CSS modular global com tokens de design no primeiro incremento, mantendo a interface independente de um provedor de backend. Ícones usam Lucide React.

## Consequências

- Desenvolvimento local simples via `npm run dev`.
- Verificação estática via `npm run typecheck` e build via `npm run build`.
- A interface inicial é uma experiência demonstrativa; não representa autenticação, dados oficiais ou operações reais.
- Backend, persistência, autenticação, pagamentos e integrações serão decisões separadas, após requisitos e avaliação de segurança.
- A stack pode ser revista se os requisitos de mobile, operação ou integração mudarem.

## Fora do escopo desta decisão

Não selecionar ainda banco de dados, provedor de autenticação, hospedagem, gateway de pagamento ou arquitetura de microsserviços.
