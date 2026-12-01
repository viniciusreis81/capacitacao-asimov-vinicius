import { normalizarEtiqueta, validarTitulo } from "./utils";

import {
  DadosTarefa,
  Etiqueta,
  NovaTarefaInput,
  PrazoEntrada,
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
  private _etiquetas: Etiqueta[];
  private _prazo?: Date;
  private _concluidaEm?: Date;

  constructor(id: string, dados: NovaTarefaInput) {
    const tituloLimpo = dados.titulo.trim();
    if (!validarTitulo(tituloLimpo)) {
      throw new Error("O título da tarefa deve ter pelo menos 3 caracteres.");
    }

    this.id = id;
    this.criadaEm = new Date();
    this._titulo = tituloLimpo;
    this._descricao = dados.descricao?.trim() || undefined;
    this._status = StatusTarefa.Pendente;
    this._prioridade = dados.prioridade;
    this._etiquetas = [];

    if (dados.etiquetas) {
      for (const etiqueta of dados.etiquetas) {
        this.adicionarEtiqueta(etiqueta);
      }
    }

    if (dados.prazo !== undefined) {
      this._prazo = this.converterPrazo(dados.prazo);
    }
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

  public get etiquetas(): readonly Etiqueta[] {
    return [...this._etiquetas];
  }

  public get prazo(): Date | undefined {
    return this._prazo ? new Date(this._prazo.getTime()) : undefined;
  }

  public get concluidaEm(): Date | undefined {
    return this._concluidaEm
      ? new Date(this._concluidaEm.getTime())
      : undefined;
  }

  public iniciar(): void {
    if (this._status === StatusTarefa.Concluida) {
      throw new Error(
        "Não é possível iniciar uma tarefa que já foi concluída."
      );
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

  public adicionarEtiqueta(etiqueta: Etiqueta): boolean {
    const normalizada = normalizarEtiqueta(etiqueta);
    if (!normalizada || this._etiquetas.includes(normalizada)) {
      return false;
    }
    this._etiquetas.push(normalizada);
    return true;
  }

  public removerEtiqueta(etiqueta: Etiqueta): boolean {
    const normalizada = normalizarEtiqueta(etiqueta);
    const indice = this._etiquetas.indexOf(normalizada);
    if (indice === -1) {
      return false;
    }
    this._etiquetas.splice(indice, 1);
    return true;
  }

  public definirPrazo(novoPrazo: PrazoEntrada): void {
    this._prazo = this.converterPrazo(novoPrazo);
  }

  public toDados(): DadosTarefa {
    return {
      id: this.id,
      titulo: this._titulo,
      descricao: this._descricao,
      status: this._status,
      prioridade: this._prioridade,
      etiquetas: this.etiquetas,
      prazo: this.prazo,
      criadaEm: this.criadaEm,
      concluidaEm: this.concluidaEm,
    };
  }

  private converterPrazo(prazo: PrazoEntrada): Date {
    if (prazo instanceof Date) {
      if (Number.isNaN(prazo.getTime())) {
        throw new Error("A data informada para o prazo é inválida.");
      }
      return new Date(prazo.getTime());
    }

    const textoData = prazo.includes("T") ? prazo : `${prazo}T00:00:00`;
    const dataConvertida = new Date(textoData);

    if (Number.isNaN(dataConvertida.getTime())) {
      throw new Error(`Prazo inválido: "${prazo}". Use o formato AAAA-MM-DD.`);
    }

    return dataConvertida;
  }
}
