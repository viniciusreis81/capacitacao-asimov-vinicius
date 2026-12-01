import { GerenciadorTarefas } from "./GerenciadorTarefas";
import { PrioridadeTarefa, StatusPrazo } from "./types";
import { StatusTarefa } from "./types";
import { RepositorioTarefasStorage } from "./storage";

import {
  buscarPorTermo,
  contarPorStatus,
  filtrarPorStatus,
  formatarData,
  normalizarEtiqueta,
  ordenarPorPrioridade,
  validarTitulo,
} from "./utils";

const gerenciador = new GerenciadorTarefas();

console.log("=== 1. CRIANDO TAREFAS (COM ETIQUETAS E PRAZOS) ===");

const t1 = gerenciador.criarTarefa({
  titulo: "  Entregar projeto TypeScript da Semana 3  ",
  descricao:
    "Modelagem estrita com enums, interfaces, generics e encapsulamento",
  prioridade: PrioridadeTarefa.Alta,
  etiquetas: ["  TypeScript ", "ASIMOV", "typescript"],
  prazo: "2026-12-01",
});

const t2 = gerenciador.criarTarefa({
  titulo: "Revisar lógica de prazos e datas",
  prioridade: PrioridadeTarefa.Media,
  etiquetas: ["faculdade", "testes"],
  prazo: "2026-11-30",
});

const t3 = gerenciador.criarTarefa({
  titulo: "Ler documentação de generics",
  prioridade: PrioridadeTarefa.Baixa,
  etiquetas: ["typescript", "estudos"],
  prazo: "2026-11-25",
});

const t4 = gerenciador.criarTarefa({
  titulo: "Organizar anotações sem data limite",
  prioridade: PrioridadeTarefa.Baixa,
  etiquetas: ["estudos"],
});

const tarefaInvalida = gerenciador.criarTarefa({
  titulo: "Oi",
  prioridade: PrioridadeTarefa.Baixa,
});

for (const resultado of [t1, t2, t3, t4, tarefaInvalida]) {
  if (resultado.ok) {
    console.log(
      `[OK] ${resultado.dados.id} | "${resultado.dados.titulo}" | Prioridade: ${resultado.dados.prioridade} | Etiquetas: [${resultado.dados.etiquetas.join(", ")}] | Prazo: ${resultado.dados.prazo ? resultado.dados.prazo.toISOString().slice(0, 10) : "sem prazo"}`
    );
  } else {
    console.log(`[ERRO TRATADO] ${resultado.erro}`);
  }
}

console.log("\n=== 2. CONSULTANDO STATUS DE PRAZOS (REF: 2026-11-30) ===");
const dataReferencia = new Date("2026-11-30T12:00:00");

for (const statusPrazo of [
  StatusPrazo.Atrasada,
  StatusPrazo.VenceHoje,
  StatusPrazo.NoPrazo,
  StatusPrazo.SemPrazo,
]) {
  const tarefasDoStatus = gerenciador.listarPorStatusPrazo(
    statusPrazo,
    dataReferencia
  );
  console.log(
    `- ${statusPrazo}: ${tarefasDoStatus.length} tarefa(s) -> [${tarefasDoStatus.map((item) => item.id).join(", ")}]`
  );
}

console.log("\n=== 3. FILTRANDO POR ETIQUETA 'typescript' ===");
const tarefasTs = gerenciador.listarPorEtiqueta("  TYPESCRIPT ");
console.log(
  "Encontradas:",
  tarefasTs.map((item) => `${item.id} (${item.titulo})`)
);

console.log("\n=== 4. CONCLUINDO E REMOVENDO TAREFAS ===");
const concluida = gerenciador.concluirTarefa("TSK-2");
if (concluida.ok) {
  console.log(
    `Concluída ${concluida.dados.id}: status=${concluida.dados.status}, concluidaEm=${concluida.dados.concluidaEm?.toISOString()}`
  );
}

const removida = gerenciador.removerTarefa("TSK-4");
if (removida.ok) {
  console.log(`Removida com sucesso: ${removida.dados}`);
}

console.log("\n=== 5. LISTAGEM ORDENADA POR PRIORIDADE ===");
const porPrioridade = gerenciador.listarOrdenadas("prioridade");
for (const item of porPrioridade) {
  console.log(
    `- [${item.prioridade}] ${item.id}: ${item.titulo} (${item.status})`
  );
}

console.log("\n=== 6. TESTANDO MÓDULO DE UTILITÁRIOS (utils.ts) ===");
const todas = gerenciador.listarTodas();

console.log("Título 'TS' é válido?", validarTitulo("TS"));
console.log("Etiqueta normalizada:", normalizarEtiqueta("  BackEnd  "));
console.log("Contagem por status:", contarPorStatus(todas));

const pendentes = filtrarPorStatus(todas, StatusTarefa.Pendente);
console.log(
  "Pendentes ordenadas por prioridade:",
  ordenarPorPrioridade(pendentes).map(
    (item) => `${item.id} (${formatarData(item.prazo)})`
  )
);

const busca = buscarPorTermo(todas, "generics");
console.log(
  "Busca por 'generics':",
  busca.map((item) => item.id)
);

console.log("\n=== 7. TESTANDO PERSISTÊNCIA TIPADA (storage.ts) ===");
const repositorio = new RepositorioTarefasStorage();
const salvo = repositorio.salvar(todas);
console.log("Tarefas salvas no storage:", salvo);

const carregado = repositorio.carregar();
if (carregado.ok) {
  console.log(
    "Tarefas restauradas com tipos validados:",
    carregado.dados.map(
      (item) =>
        `${item.id} | ${item.status} | criadaEm instanceof Date: ${item.criadaEm instanceof Date}`
    )
  );
}
