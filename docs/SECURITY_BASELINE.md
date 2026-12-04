# Linha de base de segurança e privacidade

**Status:** requisitos iniciais para desenho técnico  
**Data:** 2026-12-04

Este documento define controles mínimos que devem orientar o desenho do VilaHub. Não substitui avaliação jurídica, análise de impacto à proteção de dados ou teste profissional de segurança.

## 1. Minimização de dados

- Coletar apenas dados necessários para cadastro, autenticação, segurança e funcionamento da comunidade.
- Não usar CPF como identificador primário do membro.
- Separar identificador virtual, dados de contato, preferências e conteúdo publicado.
- Não expor telefone, e-mail, identificadores internos ou metadados sensíveis em páginas públicas.
- Definir finalidade, base legal, retenção e acesso para cada categoria de dado antes da produção.

## 2. Identidade e autenticação

- Identificador virtual aleatório, permanente e não sequencial.
- Senhas armazenadas somente com algoritmo moderno de hash apropriado; nunca em texto puro.
- Preferir autenticação gerenciada por provedor confiável, após avaliação de contrato, segurança e portabilidade.
- Verificação de contato não deve ser tratada como prova plena de identidade civil.
- Recuperação de conta com proteção contra enumeração, abuso e tomada de conta.
- Sessões com expiração, revogação e proteção contra CSRF conforme o modelo de autenticação adotado.
- MFA obrigatório para contas administrativas e recomendado para membros.

## 3. Autorização

- Negar por padrão e conceder apenas o mínimo privilégio.
- Validar permissões no servidor em toda operação protegida; ocultar botões na interface não é controle de segurança.
- Separar papéis de membro, moderador, administrador e serviços internos.
- Restringir ações administrativas por escopo territorial quando aplicável.
- Registrar concessão, revogação e uso de privilégios elevados.
- AETHER é uma autoridade conceitual do produto; tecnicamente, nenhuma decisão automatizada deve dispensar controles, limites, registros e revisão humana adequados.

## 4. Auditoria e integridade

- Registrar ator, ação, recurso, horário, resultado e contexto mínimo necessário.
- Logs de auditoria devem ser protegidos contra alteração por usuários comuns e administradores operacionais.
- Nunca registrar senhas, tokens, códigos de autenticação ou conteúdo sensível desnecessário.
- Operações críticas devem ser idempotentes e possuir proteção contra repetição.
- Ações de moderação, ativação territorial e futuras movimentações econômicas precisam de trilha de auditoria.
- Separar eventos de auditoria de logs técnicos e métricas operacionais.

## 5. Segurança de aplicação

- Validar entradas no servidor e aplicar limites de tamanho e frequência.
- Codificar saídas e prevenir XSS, SQL injection, CSRF e SSRF conforme aplicável.
- Usar HTTPS em todos os ambientes não locais.
- Guardar segredos em gerenciador de segredos; nunca no repositório ou bundle frontend.
- Aplicar rate limiting e proteção contra automação em login, recuperação, cadastro e denúncias.
- Atualizar dependências e executar verificações de vulnerabilidade.
- Fazer backup criptografado e testar restauração.
- Definir política de resposta a incidentes e processo de comunicação.

## 6. Privacidade operacional

- Ambientes de desenvolvimento, homologação e produção separados.
- Não copiar dados pessoais de produção para desenvolvimento.
- Dados de teste devem ser sintéticos.
- Definir prazos de retenção e descarte seguro.
- Disponibilizar processos de acesso, correção, exportação e exclusão quando aplicáveis.
- Conteúdos públicos, denúncias e dados de moderação precisam de políticas específicas de retenção e acesso.

## 7. Economia futura

Aurora (AUR), pagamentos em reais, saldos comerciais e custos operacionais são domínios distintos. Quando forem implementados:

- Nunca tratar AUR como dinheiro ou saldo bancário.
- Usar ledger imutável por lançamentos compensatórios, sem edição destrutiva de histórico.
- Garantir idempotência, conciliação, limites e autorização de origem/destino.
- Separar serviços de pagamentos em reais da contabilidade virtual.
- Exigir revisão de fraude, abuso econômico e controles administrativos antes de abrir movimentações.

## 8. Portões antes do piloto público

- Revisão de arquitetura e ameaças.
- Revisão de permissões e isolamento territorial.
- Testes automatizados dos fluxos críticos.
- Varredura de dependências e segredos.
- Teste de backup e restauração.
- Plano de resposta a incidentes.
- Aviso de privacidade e termos revisados.
- Critérios de ativação territorial e moderação aprovados.
