import {
  DadosTarefa,
  PrioridadeTarefa,
  ResultadoOperacao,
  StatusTarefa,
} from "./types";

export interface StorageLike {
  getItem(chave: string): string | null;
  setItem(chave: string, valor: string): void;
  removeItem(chave: string): void;
}

interface TarefaSerializada {
  id: string;
  titulo: string;
  descricao?: string;
  status: StatusTarefa;
  prioridade: PrioridadeTarefa;
  etiquetas: string[];
  prazo?: string;
  criadaEm: string;
  concluidaEm?: string;
}

export const CHAVE_STORAGE_PADRAO = "asimov:semana03:tarefas";

const STATUS_VALIDOS = new Set<string>(Object.values(StatusTarefa));
const PRIORIDADES_VALIDAS = new Set<string>(Object.values(PrioridadeTarefa));

function ehObjetoRegistro(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === "object" && valor !== null && !Array.isArray(valor);
}

function parsearDataOpcional(valor: unknown): Date | undefined | null {
  if (valor === undefined) {
    return undefined;
  }
  if (typeof valor !== "string") {
    return null;
  }
  const data = new Date(valor);
  return Number.isNaN(data.getTime()) ? null : data;
}

function validarEConverterItem(item: unknown): DadosTarefa | null {
  if (!ehObjetoRegistro(item)) {
    return null;
  }

  const {
    id,
    titulo,
    descricao,
    status,
    prioridade,
    etiquetas,
    prazo,
    criadaEm,
    concluidaEm,
  } = item;

  if (typeof id !== "string" || id.trim().length === 0) {
    return null;
  }
  if (typeof titulo !== "string" || titulo.trim().length < 3) {
    return null;
  }
  if (descricao !== undefined && typeof descricao !== "string") {
    return null;
  }
  if (typeof status !== "string" || !STATUS_VALIDOS.has(status)) {
    return null;
  }
  if (typeof prioridade !== "string" || !PRIORIDADES_VALIDAS.has(prioridade)) {
    return null;
  }
  if (
    !Array.isArray(etiquetas) ||
    !etiquetas.every((tag) => typeof tag === "string")
  ) {
    return null;
  }
  if (typeof criadaEm !== "string") {
    return null;
  }

  const dataCriada = new Date(criadaEm);
  if (Number.isNaN(dataCriada.getTime())) {
    return null;
  }

  const dataPrazo = parsearDataOpcional(prazo);
  if (dataPrazo === null) {
    return null;
  }

  const dataConcluida = parsearDataOpcional(concluidaEm);
  if (dataConcluida === null) {
    return null;
  }

  return {
    id,
    titulo,
    descricao,
    status: status as StatusTarefa,
    prioridade: prioridade as PrioridadeTarefa,
    etiquetas: [...etiquetas],
    prazo: dataPrazo,
    criadaEm: dataCriada,
    concluidaEm: dataConcluida,
  };
}

export function criarStorageEmMemoria(): StorageLike {
  const dados = new Map<string, string>();
  return {
    getItem(chave: string): string | null {
      return dados.get(chave) ?? null;
    },
    setItem(chave: string, valor: string): void {
      dados.set(chave, valor);
    },
    removeItem(chave: string): void {
      dados.delete(chave);
    },
  };
}

export function obterStoragePadrao(): StorageLike {
  const possivelStorage = (globalThis as { localStorage?: StorageLike })
    .localStorage;

  if (
    possivelStorage &&
    typeof possivelStorage.getItem === "function" &&
    typeof possivelStorage.setItem === "function" &&
    typeof possivelStorage.removeItem === "function"
  ) {
    return possivelStorage;
  }

  return criarStorageEmMemoria();
}

export class RepositorioTarefasStorage {
  private readonly storage: StorageLike;
  private readonly chave: string;

  constructor(
    storage: StorageLike = obterStoragePadrao(),
    chave: string = CHAVE_STORAGE_PADRAO
  ) {
    this.storage = storage;
    this.chave = chave;
  }

  public salvar(tarefas: readonly DadosTarefa[]): ResultadoOperacao<number> {
    try {
      const serializadas: TarefaSerializada[] = tarefas.map((tarefa) => ({
        id: tarefa.id,
        titulo: tarefa.titulo,
        descricao: tarefa.descricao,
        status: tarefa.status,
        prioridade: tarefa.prioridade,
        etiquetas: [...tarefa.etiquetas],
        prazo: tarefa.prazo?.toISOString(),
        criadaEm: tarefa.criadaEm.toISOString(),
        concluidaEm: tarefa.concluidaEm?.toISOString(),
      }));

      this.storage.setItem(this.chave, JSON.stringify(serializadas));
      return { ok: true, dados: serializadas.length };
    } catch (erro) {
      const mensagem =
        erro instanceof Error
          ? erro.message
          : "Erro inesperado ao salvar tarefas no storage.";
      return { ok: false, erro: mensagem };
    }
  }

  public carregar(): ResultadoOperacao<DadosTarefa[]> {
    try {
      const bruto = this.storage.getItem(this.chave);
      if (bruto === null) {
        return { ok: true, dados: [] };
      }

      const analisado: unknown = JSON.parse(bruto);
      if (!Array.isArray(analisado)) {
        return {
          ok: false,
          erro: "Formato inválido no storage: esperado um array de tarefas.",
        };
      }

      const tarefasValidadas: DadosTarefa[] = [];
      for (const item of analisado) {
        const convertido = validarEConverterItem(item);
        if (!convertido) {
          return {
            ok: false,
            erro: "Dados corrompidos ou incompatíveis encontrados no storage.",
          };
        }
        tarefasValidadas.push(convertido);
      }

      return { ok: true, dados: tarefasValidadas };
    } catch (erro) {
      const mensagem =
        erro instanceof Error
          ? erro.message
          : "Erro inesperado ao ler tarefas do storage.";
      return { ok: false, erro: mensagem };
    }
  }

  public limpar(): void {
    this.storage.removeItem(this.chave);
  }
}
