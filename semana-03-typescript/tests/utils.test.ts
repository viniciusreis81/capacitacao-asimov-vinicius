import { describe, expect, it } from "vitest";
import {
  DadosTarefa,
  PrioridadeTarefa,
  StatusTarefa,
} from "../src/types";
import {
  buscarPorTermo,
  contarPorStatus,
  filtrarPorStatus,
  formatarData,
  normalizarEtiqueta,
  ordenarPorPrioridade,
  validarTitulo,
} from "../src/utils";

function criarDadosBase(
  parciais: Partial<DadosTarefa> & { id: string; titulo: string }
): DadosTarefa {
  return {
    id: parciais.id,
    titulo: parciais.titulo,
    descricao: parciais.descricao,
    status: parciais.status ?? StatusTarefa.Pendente,
    prioridade: parciais.prioridade ?? PrioridadeTarefa.Media,
    etiquetas: parciais.etiquetas ?? [],
    prazo: parciais.prazo,
    criadaEm: parciais.criadaEm ?? new Date("2026-11-20T10:00:00.000Z"),
    concluidaEm: parciais.concluidaEm,
  };
}

describe("Módulo utils.ts", () => {
  it("valida títulos com tamanho mínimo de 3 caracteres após trim", () => {
    expect(validarTitulo("TS")).toBe(false);
    expect(validarTitulo("  ")).toBe(false);
    expect(validarTitulo("  TypeScript  ")).toBe(true);
  });

  it("normaliza etiquetas removendo espaços e convertendo para minúsculas", () => {
    expect(normalizarEtiqueta("  TypeScript  ")).toBe("typescript");
    expect(normalizarEtiqueta("BackEnd")).toBe("backend");
  });

  it("formata datas válidas e retorna fallback quando indefinida", () => {
    expect(formatarData(undefined)).toBe("Sem prazo");
    expect(formatarData(new Date("2026-12-01T12:00:00.000Z"))).toMatch(
      /2026/
    );
  });

  it("filtra tarefas por status sem alterar o array original", () => {
    const lista = [
      criarDadosBase({ id: "1", titulo: "Tarefa 1", status: StatusTarefa.Pendente }),
      criarDadosBase({ id: "2", titulo: "Tarefa 2", status: StatusTarefa.Concluida }),
    ];

    const pendentes = filtrarPorStatus(lista, StatusTarefa.Pendente);
    expect(pendentes).toHaveLength(1);
    expect(pendentes[0]?.id).toBe("1");
    expect(lista).toHaveLength(2);
  });

  it("ordena por prioridade da maior para a menor sem mutar o original", () => {
    const lista = [
      criarDadosBase({ id: "1", titulo: "Baixa", prioridade: PrioridadeTarefa.Baixa }),
      criarDadosBase({ id: "2", titulo: "Alta", prioridade: PrioridadeTarefa.Alta }),
      criarDadosBase({ id: "3", titulo: "Média", prioridade: PrioridadeTarefa.Media }),
    ];

    const ordenadas = ordenarPorPrioridade(lista);
    expect(ordenadas.map((t) => t.id)).toEqual(["2", "3", "1"]);
    expect(lista.map((t) => t.id)).toEqual(["1", "2", "3"]);
  });

  it("conta tarefas por status e busca por termo em título, descrição ou etiqueta", () => {
    const lista = [
      criarDadosBase({
        id: "1",
        titulo: "Estudar TypeScript",
        descricao: "Generics e interfaces",
        etiquetas: ["ts"],
        status: StatusTarefa.Pendente,
      }),
      criarDadosBase({
        id: "2",
        titulo: "Escrever testes",
        etiquetas: ["vitest"],
        status: StatusTarefa.Concluida,
      }),
    ];

    expect(contarPorStatus(lista)).toEqual({
      [StatusTarefa.Pendente]: 1,
      [StatusTarefa.EmAndamento]: 0,
      [StatusTarefa.Concluida]: 1,
    });

    expect(buscarPorTermo(lista, "GENERICS").map((t) => t.id)).toEqual(["1"]);
    expect(buscarPorTermo(lista, "vitest").map((t) => t.id)).toEqual(["2"]);
  });
});