export enum PrioridadeTarefa {
  Baixa = "BAIXA",
  Media = "MEDIA",
  Alta = "ALTA",
}

export enum StatusTarefa {
  Pendente = "PENDENTE",
  EmAndamento = "EM_ANDAMENTO",
  Concluida = "CONCLUIDA",
}

export enum StatusPrazo {
  SemPrazo = "SEM_PRAZO",
  NoPrazo = "NO_PRAZO",
  VenceHoje = "VENCE_HOJE",
  Atrasada = "ATRASADA",
}

export type Etiqueta = string;

// Data limite opcional 
export type PrazoEntrada = Date | string;

export type CampoOrdenacao = "prioridade" | "prazo" | "titulo" | "status";

export interface NovaTarefaInput {
  titulo: string;
  descricao?: string;
  prioridade: PrioridadeTarefa;
  etiquetas?: Etiqueta[];
  prazo?: PrazoEntrada;
}

export interface DadosTarefa {
  readonly id: string;
  titulo: string;
  descricao?: string;
  status: StatusTarefa;
  prioridade: PrioridadeTarefa;
  etiquetas: readonly Etiqueta[];
  prazo?: Date;
  readonly criadaEm: Date;
  concluidaEm?: Date;
}

// Tipo genérico 
export type ResultadoOperacao<T> =
  | { ok: true; dados: T }
  | { ok: false; erro: string };