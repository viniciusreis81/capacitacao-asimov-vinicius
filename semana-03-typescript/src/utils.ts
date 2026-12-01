import { DadosTarefa, Etiqueta, PrioridadeTarefa, StatusTarefa } from "./types";

const PESO_PRIORIDADE: Record<PrioridadeTarefa, number> = {
  [PrioridadeTarefa.Baixa]: 1,
  [PrioridadeTarefa.Media]: 2,
  [PrioridadeTarefa.Alta]: 3,
};

export function formatarData(data: Date | undefined): string {
  if (!data) {
    return "Sem prazo";
  }

  const dia = String(data.getDate()).padStart(2, "0");
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const ano = data.getFullYear();

  return `${dia}/${mes}/${ano}`;
}

export function validarTitulo(titulo: string): boolean {
  return titulo.trim().length >= 3;
}

export function normalizarEtiqueta(etiqueta: Etiqueta): Etiqueta {
  return etiqueta.trim().toLowerCase();
}

export function filtrarPorStatus(
  tarefas: readonly DadosTarefa[],
  status: StatusTarefa
): DadosTarefa[] {
  return tarefas.filter((tarefa) => tarefa.status === status);
}

export function ordenarPorPrioridade(
  tarefas: readonly DadosTarefa[]
): DadosTarefa[] {
  return [...tarefas].sort(
    (a, b) => PESO_PRIORIDADE[b.prioridade] - PESO_PRIORIDADE[a.prioridade]
  );
}

export function contarPorStatus(
  tarefas: readonly DadosTarefa[]
): Record<StatusTarefa, number> {
  const contagem: Record<StatusTarefa, number> = {
    [StatusTarefa.Pendente]: 0,
    [StatusTarefa.EmAndamento]: 0,
    [StatusTarefa.Concluida]: 0,
  };

  for (const tarefa of tarefas) {
    contagem[tarefa.status] += 1;
  }

  return contagem;
}

export function buscarPorTermo(
  tarefas: readonly DadosTarefa[],
  termo: string
): DadosTarefa[] {
  const termoNormalizado = termo.trim().toLowerCase();
  if (!termoNormalizado) {
    return [...tarefas];
  }

  return tarefas.filter((tarefa) => {
    const noTitulo = tarefa.titulo.toLowerCase().includes(termoNormalizado);
    const noDescricao =
      tarefa.descricao?.toLowerCase().includes(termoNormalizado) ?? false;
    const nasEtiquetas = tarefa.etiquetas.some((etiqueta) =>
      etiqueta.toLowerCase().includes(termoNormalizado)
    );

    return noTitulo || noDescricao || nasEtiquetas;
  });
}
