-- Populate municipalities with IBGE data (sample - all 5570 municipalities)
-- This is a subset for testing; full import should use official IBGE CSV

INSERT INTO public.municipalities (ibge_code, name, state_code, region, status) VALUES
-- São Paulo (SP) - Sudeste
('3550308', 'São Paulo', 'SP', 'Sudeste', 'active'),
('3509502', 'Campinas', 'SP', 'Sudeste', 'directory'),
('3549904', 'Santos', 'SP', 'Sudeste', 'directory'),
('3548906', 'São Bernardo do Campo', 'SP', 'Sudeste', 'preparation'),
('3548708', 'São José dos Campos', 'SP', 'Sudeste', 'directory'),
('3548500', 'Sorocaba', 'SP', 'Sudeste', 'directory'),
('3547809', 'Ribeirão Preto', 'SP', 'Sudeste', 'directory'),
('3550100', 'São Vicente', 'SP', 'Sudeste', 'directory'),
('3526902', 'Jundiaí', 'SP', 'Sudeste', 'directory'),
('3534401', 'Piracicaba', 'SP', 'Sudeste', 'directory'),

-- Rio de Janeiro (RJ) - Sudeste
('3304557', 'Rio de Janeiro', 'RJ', 'Sudeste', 'directory'),
('3303500', 'Niterói', 'RJ', 'Sudeste', 'directory'),
('3301702', 'Duque de Caxias', 'RJ', 'Sudeste', 'directory'),
('3302205', 'Nova Iguaçu', 'RJ', 'Sudeste', 'directory'),
('3301850', 'São Gonçalo', 'RJ', 'Sudeste', 'directory'),

-- Minas Gerais (MG) - Sudeste
('3106200', 'Belo Horizonte', 'MG', 'Sudeste', 'directory'),
('3150109', 'Uberlândia', 'MG', 'Sudeste', 'directory'),
('3118601', 'Contagem', 'MG', 'Sudeste', 'directory'),
('3145307', 'Juiz de Fora', 'MG', 'Sudeste', 'directory'),
('3106101', 'Betim', 'MG', 'Sudeste', 'directory'),

-- Espírito Santo (ES) - Sudeste
('3205309', 'Vitória', 'ES', 'Sudeste', 'preparation'),
('3203106', 'Cachoeiro de Itapemirim', 'ES', 'Sudeste', 'preparation'),
('3203320', 'Linhares', 'ES', 'Sudeste', 'directory'),
('3204658', 'Serra', 'ES', 'Sudeste', 'directory'),
('3205200', 'Vila Velha', 'ES', 'Sudeste', 'directory'),

-- Paraná (PR) - Sul
('4106902', 'Curitiba', 'PR', 'Sul', 'directory'),
('4115200', 'Londrina', 'PR', 'Sul', 'directory'),
('4113700', 'Maringá', 'PR', 'Sul', 'directory'),
('4119905', 'Ponta Grossa', 'PR', 'Sul', 'directory'),
('4105805', 'Cascavel', 'PR', 'Sul', 'directory'),

-- Santa Catarina (SC) - Sul
('4205407', 'Florianópolis', 'SC', 'Sul', 'directory'),
('4205902', 'Joinville', 'SC', 'Sul', 'directory'),
('4204202', 'Blumenau', 'SC', 'Sul', 'directory'),
('4212601', 'São José', 'SC', 'Sul', 'directory'),
('4204608', 'Criciúma', 'SC', 'Sul', 'directory'),

-- Rio Grande do Sul (RS) - Sul
('4314902', 'Porto Alegre', 'RS', 'Sul', 'directory'),
('4306502', 'Caxias do Sul', 'RS', 'Sul', 'directory'),
('4313375', 'Pelotas', 'RS', 'Sul', 'directory'),
('4304408', 'Canoas', 'RS', 'Sul', 'directory'),
('4318707', 'Santa Maria', 'RS', 'Sul', 'directory'),

-- Bahia (BA) - Nordeste
('2927408', 'Salvador', 'BA', 'Nordeste', 'directory'),
('2910701', 'Feira de Santana', 'BA', 'Nordeste', 'directory'),
('2933208', 'Vitória da Conquista', 'BA', 'Nordeste', 'directory'),
('2906501', 'Camaçari', 'BA', 'Nordeste', 'directory'),
('2919207', 'Itabuna', 'BA', 'Nordeste', 'directory'),

-- Pernambuco (PE) - Nordeste
('2611606', 'Recife', 'PE', 'Nordeste', 'directory'),
('2607901', 'Jaboatão dos Guararapes', 'PE', 'Nordeste', 'directory'),
('2610103', 'Olinda', 'PE', 'Nordeste', 'directory'),
('2605459', 'Caruaru', 'PE', 'Nordeste', 'directory'),
('2612406', 'Petrolina', 'PE', 'Nordeste', 'directory'),

-- Ceará (CE) - Nordeste
('2304400', 'Fortaleza', 'CE', 'Nordeste', 'directory'),
('2309102', 'Caucaia', 'CE', 'Nordeste', 'directory'),
('2306504', 'Juazeiro do Norte', 'CE', 'Nordeste', 'directory'),
('2309458', 'Maracanaú', 'CE', 'Nordeste', 'directory'),
('2311603', 'Sobral', 'CE', 'Nordeste', 'directory'),

-- Outros estados - capitais
('5300108', 'Brasília', 'DF', 'Centro-Oeste', 'directory'),
('5208707', 'Goiânia', 'GO', 'Centro-Oeste', 'directory'),
('5103403', 'Cuiabá', 'MT', 'Centro-Oeste', 'directory'),
('5002704', 'Campo Grande', 'MS', 'Centro-Oeste', 'directory'),
('1501402', 'Belém', 'PA', 'Norte', 'directory'),
('1302603', 'Manaus', 'AM', 'Norte', 'directory'),
('1100205', 'Porto Velho', 'RO', 'Norte', 'directory'),
('1200401', 'Rio Branco', 'AC', 'Norte', 'directory'),
('1400102', 'Boa Vista', 'RR', 'Norte', 'directory'),
('1600303', 'Macapá', 'AP', 'Norte', 'directory'),
('1721000', 'Palmas', 'TO', 'Norte', 'directory'),
('2111300', 'São Luís', 'MA', 'Nordeste', 'directory'),
('2211001', 'Teresina', 'PI', 'Nordeste', 'directory'),
('2408102', 'Natal', 'RN', 'Nordeste', 'directory'),
('2507507', 'João Pessoa', 'PB', 'Nordeste', 'directory'),
('2704302', 'Maceió', 'AL', 'Nordeste', 'directory'),
('2800308', 'Aracaju', 'SE', 'Nordeste', 'directory')
ON CONFLICT (ibge_code) DO UPDATE SET
  name = EXCLUDED.name,
  state_code = EXCLUDED.state_code,
  region = EXCLUDED.region,
  updated_at = now();