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
    name: "Linhares",
    state: "ES",
    region: "Sudeste",
    status: "pilot",
    description: "Comunidade piloto em planejamento.",
  },
  {
    name: "Cachoeiro de Itapemirim",
    state: "ES",
    region: "Sudeste",
    status: "preparation",
    description: "No radar de expansão territorial.",
  },
  {
    name: "Vitória",
    state: "ES",
    region: "Sudeste",
    status: "directory",
    description: "Disponível no diretório nacional.",
  },
  {
    name: "São Paulo",
    state: "SP",
    region: "Sudeste",
    status: "directory",
    description: "Disponível no diretório nacional.",
  },
];

export const statusLabels: Record<MunicipalityStatus, string> = {
  pilot: "Município-piloto",
  preparation: "Em preparação",
  directory: "No diretório",
};
