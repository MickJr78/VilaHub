export interface Municipality {
  id: string;
  ibge_code: string | null;
  name: string;
  state_code: string;
  region: string;
  status: 'directory' | 'preparation' | 'active';
  created_at: string;
  updated_at: string;
}

export interface MunicipalityInterest {
  id: string;
  user_id: string;
  municipality_id: string;
  created_at: string;
}

export const statusLabels: Record<Municipality['status'], string> = {
  active: 'Ativa',
  preparation: 'Em preparação',
  directory: 'No diretório',
};

export const statusColors: Record<Municipality['status'], string> = {
  active: 'status-active',
  preparation: 'status-preparation',
  directory: 'status-directory',
};