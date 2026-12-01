# Semana 3 — Lista de Tarefas Tipada em TypeScript

Projeto desenvolvido para a **Semana 3** da trilha de capacitação da **Asimov Jr.** (`capacitacao-asimov-vinicius`), por **Vinícius Martins dos Reis** (`viniciusreis81`).

Descrição da Entrega:
- **Requisitos mínimos:** TypeScript configurado em modo `strict`, zero uso de `any`, encapsulamento completo nas classes `Tarefa` e `GerenciadorTarefas` e módulo `src/utils.ts` com funções puras e tipadas.
- **Bônus 1 — ESLint + Prettier:** análise estática e padronização automática de formatação configuradas no projeto.
- **Bônus 2 — Persistência tipada (`localStorage`):** módulo `src/storage.ts` para salvar e carregar tarefas com validação dos dados lidos (sem `any`) e reconstrução segura de datas (`Date`).
- **Bônus 3 — Testes unitários com Vitest:** suíte de testes automatizados em `tests/` cobrindo utilitários, `Tarefa`, `GerenciadorTarefas` e persistência.

---

## Visão única 

- **Controle de prazos:** suporte a data de criação (`criadaEm`), conclusão (`concluidaEm`) e prazo (`prazo`), classificando tarefas em `ATRASADA`, `VENCE_HOJE`, `NO_PRAZO` e `SEM_PRAZO`.
- **Etiquetas normalizadas:** cadastro e filtragem por etiquetas (`etiquetas`) com normalização automática (sem espaços extras ou duplicatas).
- **Busca, filtros, ordenação e contadores sem mutação:** funções puras em `src/utils.ts` para filtrar por status, buscar termos (título, descrição ou etiqueta), ordenar por prioridade sem alterar o array original e contar tarefas por status.
- **Retorno tipado e persistência segura:** uso de `ResultadoOperacao` para respostas padronizadas e `RepositorioTarefasStorage` para serializar e restaurar dados com validação de tipos.

---

## Estrutura do projeto

```text
semana-03-typescript/
├── src/
│   ├── types.ts
│   ├── utils.ts
│   ├── Tarefa.ts
│   ├── GerenciadorTarefas.ts
│   ├── storage.ts
│   └── index.ts
├── tests/
│   ├── utils.test.ts
│   └── gerenciador.test.ts
├── eslint.config.mjs
├── .prettierrc
├── .prettierignore
├── tsconfig.json
├── package.json
└── README.md
```

---

## Dificuldades e correções feitas

Este projeto teve um nível de dificuldade maior, com códigos maiores, mais complexos e vários módulos integrados. Durante o desenvolvimento, lidei com os seguintes pontos:

- **Conflito de dependências no ESLint (`ERESOLVE`):** resolvido instalando os pacotes com `--legacy-peer-deps`.
- **Incompatibilidade do `typescript-eslint` com TS 7.0:** corrigido instalando `typescript@5.9.3` nas dependências de desenvolvimento para liberar a execução do `lint`.
- **Sintaxe JSON no `package.json` (`EJSONPARSE`):** ajustei a vírgula nos scripts para o `npm test` ler o arquivo corretamente.
- **Módulo `vite` ausente no Vitest:** instalei o `vite` como dependência de desenvolvimento para iniciar a suíte de testes.
- **Ajustes nos testes unitários:** corrigi a busca por etiquetas em `buscarPorTermo` e alinhamos a expectativa de `"Sem prazo"` em `formatarData`.