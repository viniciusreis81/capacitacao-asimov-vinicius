import { describe, expect, it } from "vitest";
import { GerenciadorTarefas } from "../src/GerenciadorTarefas";
import { criarStorageEmMemoria, RepositorioTarefasStorage } from "../src/storage";
import { Tarefa } from "../src/Tarefa";
import {
  PrioridadeTarefa,
  StatusPrazo,
  StatusTarefa,
} from "../src/types";

describe("Tarefa e GerenciadorTarefas", () => {
  it("rejeita título curto e gerencia etiquetas sem duplicatas", () => {
    expect(
      () =>
        new Tarefa("TSK-1", {
          titulo: "Ab",
          prioridade: PrioridadeTarefa.Baixa,
        })
    ).toThrow();

    const tarefa = new Tarefa("TSK-1", {
      titulo: "Configurar Vitest",
      prioridade: PrioridadeTarefa.Alta,
      etiquetas: ["  Testes ", "testes"],
    });

    expect(tarefa.etiquetas).toEqual(["testes"]);
    expect(tarefa.adicionarEtiqueta("testes")).toBe(false);
    expect(tarefa.adicionarEtiqueta("  Unitário ")).toBe(true);
    expect(tarefa.removerEtiqueta("TESTES")).toBe(true);
    expect(tarefa.etiquetas).toEqual(["unitário"]);
  });

  it("calcula status de prazo, filtra por etiqueta e conclui/remove tarefas", () => {
    const gerenciador = new GerenciadorTarefas();
    const ref = new Date("2026-11-30T12:00:00");

    const tAtrasada = gerenciador.criarTarefa({
      titulo: "Tarefa atrasada",
      prioridade: PrioridadeTarefa.Baixa,
      etiquetas: ["TypeScript"],
      prazo: "2026-11-25",
    });
    const tHoje = gerenciador.criarTarefa({
      titulo: "Tarefa de hoje",
      prioridade: PrioridadeTarefa.Media,
      prazo: "2026-11-30",
    });
    const tSemPrazo = gerenciador.criarTarefa({
      titulo: "Tarefa sem prazo",
      prioridade: PrioridadeTarefa.Alta,
    });

    expect(tAtrasada.ok).toBe(true);
    expect(tHoje.ok).toBe(true);
    expect(tSemPrazo.ok).toBe(true);

    if (tAtrasada.ok) {
      expect(gerenciador.calcularStatusPrazo(tAtrasada.dados.id, ref)).toEqual({
        ok: true,
        dados: StatusPrazo.Atrasada,
      });
    }
    if (tHoje.ok) {
      expect(gerenciador.calcularStatusPrazo(tHoje.dados.id, ref)).toEqual({
        ok: true,
        dados: StatusPrazo.VenceHoje,
      });
      const concluida = gerenciador.concluirTarefa(tHoje.dados.id);
      expect(concluida.ok).toBe(true);
      if (concluida.ok) {
        expect(concluida.dados.status).toBe(StatusTarefa.Concluida);
        expect(concluida.dados.concluidaEm).toBeInstanceOf(Date);
      }
    }
    if (tSemPrazo.ok) {
      expect(gerenciador.calcularStatusPrazo(tSemPrazo.dados.id, ref)).toEqual({
        ok: true,
        dados: StatusPrazo.SemPrazo,
      });
      const removida = gerenciador.removerTarefa(tSemPrazo.dados.id);
      expect(removida.ok).toBe(true);
    }

    const porTag = gerenciador.listarPorEtiqueta("  typescript ");
    expect(porTag).toHaveLength(1);
    expect(porTag[0]?.titulo).toBe("Tarefa atrasada");
  });

  it("salva, carrega com tipagem e rejeita dados inválidos no storage", () => {
    const gerenciador = new GerenciadorTarefas();
    gerenciador.criarTarefa({
      titulo: "Persistir tarefa tipada",
      prioridade: PrioridadeTarefa.Alta,
      prazo: "2026-12-01",
    });

    const storage = criarStorageEmMemoria();
    const repo = new RepositorioTarefasStorage(storage, "teste:tarefas");

    const salvo = repo.salvar(gerenciador.listarTodas());
    expect(salvo).toEqual({ ok: true, dados: 1 });

    const carregado = repo.carregar();
    expect(carregado.ok).toBe(true);
    if (carregado.ok) {
      expect(carregado.dados).toHaveLength(1);
      expect(carregado.dados[0]?.criadaEm).toBeInstanceOf(Date);
      expect(carregado.dados[0]?.prazo).toBeInstanceOf(Date);
    }

    storage.setItem("teste:tarefas", JSON.stringify([{ id: "", titulo: "x" }]));
    const invalido = repo.carregar();
    expect(invalido.ok).toBe(false);
  });
});