import { normalizarEtiqueta } from "./utils";
import { Tarefa } from "./Tarefa";
import {
  CampoOrdenacao,
  DadosTarefa,
  Etiqueta,
  NovaTarefaInput,
  PrioridadeTarefa,
  ResultadoOperacao,
  StatusPrazo,
  StatusTarefa,
} from "./types";

const PESO_PRIORIDADE: Record<PrioridadeTarefa, number> = {
  [PrioridadeTarefa.Baixa]: 1,
  [PrioridadeTarefa.Media]: 2,
  [PrioridadeTarefa.Alta]: 3,
};

const PESO_STATUS: Record<StatusTarefa, number> = {
  [StatusTarefa.EmAndamento]: 1,
  [StatusTarefa.Pendente]: 2,
  [StatusTarefa.Concluida]: 3,
};

export class GerenciadorTarefas {
  private readonly tarefas: Map<string, Tarefa> = new Map();
  private proximoNumeroId = 1;

  public criarTarefa(entrada: NovaTarefaInput): ResultadoOperacao<DadosTarefa> {
    try {
      const id = `TSK-${this.proximoNumeroId}`;
      const novaTarefa = new Tarefa(id, entrada);
      this.tarefas.set(id, novaTarefa);
      this.proximoNumeroId += 1;

      return { ok: true, dados: novaTarefa.toDados() };
    } catch (erro) {
      const mensagem =
        erro instanceof Error
          ? erro.message
          : "Erro inesperado ao criar tarefa.";
      return { ok: false, erro: mensagem };
    }
  }

  public buscarPorId(id: string): ResultadoOperacao<DadosTarefa> {
    const tarefa = this.tarefas.get(id);
    if (!tarefa) {
      return { ok: false, erro: `Tarefa com ID "${id}" não encontrada.` };
    }
    return { ok: true, dados: tarefa.toDados() };
  }

  public listarTodas(): DadosTarefa[] {
    return Array.from(this.tarefas.values()).map((tarefa) => tarefa.toDados());
  }

  public concluirTarefa(id: string): ResultadoOperacao<DadosTarefa> {
    const tarefa = this.tarefas.get(id);
    if (!tarefa) {
      return { ok: false, erro: `Tarefa com ID "${id}" não encontrada.` };
    }

    tarefa.concluir();
    return { ok: true, dados: tarefa.toDados() };
  }

  public removerTarefa(id: string): ResultadoOperacao<string> {
    const removida = this.tarefas.delete(id);
    if (!removida) {
      return {
        ok: false,
        erro: `Tarefa com ID "${id}" não encontrada para remoção.`,
      };
    }
    return { ok: true, dados: id };
  }

  public adicionarEtiqueta(
    id: string,
    etiqueta: Etiqueta
  ): ResultadoOperacao<DadosTarefa> {
    const tarefa = this.tarefas.get(id);
    if (!tarefa) {
      return { ok: false, erro: `Tarefa com ID "${id}" não encontrada.` };
    }

    const adicionada = tarefa.adicionarEtiqueta(etiqueta);
    if (!adicionada) {
      return {
        ok: false,
        erro: `Etiqueta "${etiqueta}" inválida ou já cadastrada na tarefa ${id}.`,
      };
    }

    return { ok: true, dados: tarefa.toDados() };
  }

  public listarPorEtiqueta(etiqueta: Etiqueta): DadosTarefa[] {
    const etiquetaNormalizada = normalizarEtiqueta(etiqueta);

    return Array.from(this.tarefas.values())
      .filter((tarefa) => tarefa.etiquetas.includes(etiquetaNormalizada))
      .map((tarefa) => tarefa.toDados());
  }

  public calcularStatusPrazo(
    id: string,
    referencia: Date = new Date()
  ): ResultadoOperacao<StatusPrazo> {
    const tarefa = this.tarefas.get(id);
    if (!tarefa) {
      return { ok: false, erro: `Tarefa com ID "${id}" não encontrada.` };
    }

    const prazo = tarefa.prazo;
    if (!prazo) {
      return { ok: true, dados: StatusPrazo.SemPrazo };
    }

    if (tarefa.status === StatusTarefa.Concluida) {
      return { ok: true, dados: StatusPrazo.NoPrazo };
    }

    const inicioDiaReferencia = this.zerarHora(referencia).getTime();
    const inicioDiaPrazo = this.zerarHora(prazo).getTime();

    if (inicioDiaPrazo < inicioDiaReferencia) {
      return { ok: true, dados: StatusPrazo.Atrasada };
    }
    if (inicioDiaPrazo === inicioDiaReferencia) {
      return { ok: true, dados: StatusPrazo.VenceHoje };
    }
    return { ok: true, dados: StatusPrazo.NoPrazo };
  }

  public listarPorStatusPrazo(
    statusAlvo: StatusPrazo,
    referencia: Date = new Date()
  ): DadosTarefa[] {
    const resultado: DadosTarefa[] = [];

    for (const tarefa of this.tarefas.values()) {
      const statusCalculado = this.calcularStatusPrazo(tarefa.id, referencia);
      if (statusCalculado.ok && statusCalculado.dados === statusAlvo) {
        resultado.push(tarefa.toDados());
      }
    }

    return resultado;
  }

  public listarOrdenadas(campo: CampoOrdenacao): DadosTarefa[] {
    const copia = this.listarTodas();

    copia.sort((a, b) => {
      switch (campo) {
        case "prioridade":
          return PESO_PRIORIDADE[b.prioridade] - PESO_PRIORIDADE[a.prioridade];
        case "status":
          return PESO_STATUS[a.status] - PESO_STATUS[b.status];
        case "titulo":
          return a.titulo.localeCompare(b.titulo, "pt-BR");
        case "prazo": {
          const tempoA = a.prazo ? a.prazo.getTime() : Number.MAX_SAFE_INTEGER;
          const tempoB = b.prazo ? b.prazo.getTime() : Number.MAX_SAFE_INTEGER;
          return tempoA - tempoB;
        }
      }
    });

    return copia;
  }

  private zerarHora(data: Date): Date {
    return new Date(data.getFullYear(), data.getMonth(), data.getDate());
  }
}
