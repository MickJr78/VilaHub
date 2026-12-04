# Escopo do MVP — VilaHub

**Status:** proposta de implementação inicial  
**Versão:** 0.1  
**Data:** 2026-12-04

## Objetivo

Validar o ciclo essencial de uma comunidade territorial digital antes de implementar economia, comércio complexo ou governança avançada. O MVP deve provar que uma pessoa consegue conhecer o VilaHub, criar uma conta com segurança, indicar seu vínculo territorial e participar de uma comunidade ativa.

## Princípios de escopo

- Começar pequeno sem comprometer a arquitetura nacional.
- Uma comunidade por município, com ativação controlada.
- Não presumir qual será o município-piloto: a escolha permanece pendente.
- Não apresentar dados ilustrativos como cadastro oficial ou status operacional.
- Não exigir CPF como identificador principal do produto.
- Não movimentar dinheiro real nem emitir Aurora no MVP.
- Separar permissões administrativas de identidade e participação comunitária.

## Funcionalidades incluídas

### 1. Acesso e conta
- Cadastro com meios de contato verificados.
- Identificador virtual único e permanente gerado pela plataforma.
- Fluxo de recuperação de conta.
- Aceite explícito dos termos e aviso de privacidade aplicáveis.
- Configurações básicas de privacidade e encerramento de conta.

O telefone é um canal de contato/autenticação, não o identificador virtual nem prova isolada de identidade civil.

### 2. Diretório territorial
- Busca de municípios.
- Página de cada município com estado de ativação claramente identificado.
- Estados mínimos: no diretório, em preparação e ativo.
- Exibição da comunidade ativa e de informações públicas aprovadas.
- Cadastro de interesse por município ainda não ativo.

O diretório deve usar fonte oficial e processo de atualização documentado antes de ser considerado completo. Até lá, qualquer conjunto local é demonstrativo.

### 3. Comunidade inicial
- Perfil básico do membro.
- Mural comunitário simples, com publicação, edição e denúncia.
- Regras de convivência visíveis.
- Moderação com trilha de auditoria.
- Papéis mínimos: membro, moderador e administrador de plataforma.

### 4. Administração da plataforma
- Cadastro e manutenção de municípios e seus estados de ativação.
- Ativação manual e auditável de uma comunidade.
- Gestão de denúncias e moderação.
- Registro de ações administrativas relevantes.

A ativação territorial não deve ser automática apenas por volume bruto de cadastros. Critérios antifraude e capacidade operacional precisam ser definidos antes da abertura pública.

## Fora do MVP

Os itens abaixo permanecem no roadmap, mas não devem bloquear a validação do núcleo:

- Eleição de prefeitos e mandatos.
- Tesouros de bairro e tesouro nacional.
- Emissão, transferência ou resgate de Aurora (AUR).
- Lojas, aluguéis e marketplace.
- Pagamentos, assinaturas e viagens.
- Private Lounge e itens pagos de avatar.
- Migração residencial entre comunidades ativas.
- Diplomacia e transferências entre municípios.
- Experiência memorial.
- Aplicativos móveis nativos.

## Critérios de aceite

1. Uma pessoa consegue criar e recuperar sua conta sem CPF como identificador principal.
2. Cada conta recebe um identificador virtual único, sem expor dados sensíveis em URLs públicas.
3. Uma pessoa consegue pesquisar municípios e registrar interesse em um município ainda não ativo.
4. O sistema impede participação em uma comunidade que ainda não foi ativada.
5. A equipe autorizada consegue ativar uma comunidade por procedimento auditável.
6. Publicações podem ser denunciadas e moderadas, com registro de quem executou cada ação.
7. Dados demonstrativos são identificados como demonstração.
8. A aplicação possui testes automatizados para fluxos críticos e pipeline de validação.
9. Nenhuma funcionalidade do MVP promete validade governamental para identidade, cargos ou moeda virtual.

## Sequência de entrega sugerida

1. Fechar decisões de privacidade, termos e modelo de conta.
2. Selecionar backend, banco de dados e estratégia de autenticação.
3. Implementar modelo territorial e diretório com dados oficiais.
4. Implementar cadastro, autenticação e recuperação de conta.
5. Implementar comunidade mínima e moderação.
6. Criar painel administrativo e trilha de auditoria.
7. Executar testes de segurança, acessibilidade e operação antes do piloto.

## Decisões pendentes

- Município-piloto.
- Backend e provedor de hospedagem.
- Provedor de autenticação e canais de verificação.
- Fonte oficial e rotina de atualização dos municípios.
- Critérios quantitativos e antifraude para ativação territorial.
- Política de retenção, exportação e exclusão de dados.
- Regras de moderação, recurso e resposta a incidentes.
