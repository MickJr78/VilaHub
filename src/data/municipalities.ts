export type MunicipalityStatus = "pilot" | "preparation" | "directory";

export interface Municipality {
  name: string;
  state: string;
  region: string;
  status: MunicipalityStatus;
  description: string;
}

export const municipalities: Municipality[] = [
  {
    name: "Município-piloto (a definir)",
    state: "—",
    region: "Brasil",
    status: "pilot",
    description: "A localidade será definida no planejamento do projeto.",
  },
  {
    name: "Linhares",
    state: "ES",
    region: "Sudeste",
    status: "directory",
    description: "Exemplo ilustrativo no diretório nacional.",
  },
  {
    name: "Cachoeiro de Itapemirim",
    state: "ES",
    region: "Sudeste",
    status: "preparation",
    description: "Exemplo ilustrativo de preparação territorial.",
  },
  {
    name: "Vitória",
    state: "ES",
    region: "Sudeste",
    status: "directory",
    description: "Exemplo ilustrativo no diretório nacional.",
  },
  {
    name: "São Paulo",
    state: "SP",
    region: "Sudeste",
    status: "directory",
    description: "Exemplo ilustrativo no diretório nacional.",
  },
];

export const statusLabels: Record<MunicipalityStatus, string> = {
  pilot: "Piloto a definir",
  preparation: "Em preparação",
  directory: "No diretório",
};
