import {
  DadosTarefa,
  NovaTarefaInput,
  PrioridadeTarefa,
  StatusTarefa,
} from "./types";

export class Tarefa {
  public readonly id: string;
  public readonly criadaEm: Date;

  private _titulo: string;
  private _descricao?: string;
  private _status: StatusTarefa;
  private _prioridade: PrioridadeTarefa;
  private _concluidaEm?: Date;

  constructor(id: string, dados: NovaTarefaInput) {
    const tituloLimpo = dados.titulo.trim();
    if (tituloLimpo.length < 3) {
      throw new Error("O título da tarefa deve ter pelo menos 3 caracteres.");
    }

    this.id = id;
    this.criadaEm = new Date();
    this._titulo = tituloLimpo;
    this._descricao = dados.descricao?.trim() || undefined;
    this._status = StatusTarefa.Pendente;
    this._prioridade = dados.prioridade;
  }

  public get titulo(): string {
    return this._titulo;
  }

  public get descricao(): string | undefined {
    return this._descricao;
  }

  public get status(): StatusTarefa {
    return this._status;
  }

  public get prioridade(): PrioridadeTarefa {
    return this._prioridade;
  }

  public get concluidaEm(): Date | undefined {
    return this._concluidaEm ? new Date(this._concluidaEm.getTime()) : undefined;
  }

  public iniciar(): void {
    if (this._status === StatusTarefa.Concluida) {
      throw new Error("Não é possível iniciar uma tarefa que já foi concluída.");
    }
    this._status = StatusTarefa.EmAndamento;
  }

  public concluir(): void {
    if (this._status === StatusTarefa.Concluida) {
      return;
    }
    this._status = StatusTarefa.Concluida;
    this._concluidaEm = new Date();
  }

  public toDados(): DadosTarefa {
    return {
      id: this.id,
      titulo: this._titulo,
      descricao: this._descricao,
      status: this._status,
      prioridade: this._prioridade,
      etiquetas: [],
      prazo: undefined,
      criadaEm: this.criadaEm,
      concluidaEm: this.concluidaEm,
    };
  }
}