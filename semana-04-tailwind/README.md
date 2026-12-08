# Portfólio v2 & Design System — Tailwind CSS

Entrega da **Semana 4** da Capacitação Desktop da **Asimov Jr.**: a reconstrução do meu portfólio da Semana 2 usando **Tailwind CSS v3**, com um design system próprio, modo escuro e um playground interativo.

🔗 **Acesse online:** [viniciusreis81.github.io/capacitacao-asimov-vinicius/semana-04-tailwind](https://viniciusreis81.github.io/capacitacao-asimov-vinicius/semana-04-tailwind/)

---

## Visão geral

O projeto tem duas páginas:

- **`index.html`** — o portfólio: Hero com foto e contatos rápidos, Sobre (com linha do tempo da minha trajetória), Habilidades, Projetos e Contato com formulário.
- **`design-system.html`** — a documentação visual do projeto: paleta de cores, tipografia, espaçamentos, todos os componentes com suas variantes e um **playground interativo** que monta um card de projeto ao vivo e gera o HTML pronto para copiar.

Por trás das duas páginas:

- **`tailwind.config.js`** — os tokens do tema (cores, fontes, espaçamentos, raios e sombras) extraídos da identidade visual da Semana 2, com `darkMode: "class"`.
- **`src/input.css`** — os estilos base e os componentes reutilizáveis em `@layer components`, montados com `@apply`.
- **`src/output.css`** — o CSS final gerado pelo Tailwind CLI a partir do `input.css`.
- **`src/js/main.js`** — a lógica do playground e a alternância do tema escuro, com a preferência salva no `localStorage` e respeito ao tema do sistema quando não há escolha salva.

---

## Semana 2 vs. Semana 4

Na **Semana 2**, o portfólio foi feito com HTML e CSS tradicional: um `style.css` com regras escritas à mão, variáveis no `:root` e media queries manuais para o celular. Funcionava, mas qualquer ajuste de cor ou espaçamento exigia procurar o valor em vários lugares.

Na **Semana 4**, a mesma identidade virou um sistema:

| | Semana 2 | Semana 4 |
|---|---|---|
| **Estilo** | CSS tradicional com media queries manuais | Tailwind CSS com layout mobile-first (`sm:`, `md:`, `lg:`) usando Flexbox e Grid |
| **Cores e medidas** | Variáveis soltas no `:root` | Tokens no `tailwind.config.js` (`primaria-*`, `fundo`, `superficie`, `secao`, `cartao`…) |
| **Componentes** | Classes específicas de cada seção | Componentes reutilizáveis: `.btn`, `.card`, `.input` e `.badge`, com variantes |
| **Documentação** | Nenhuma | `design-system.html` com todos os tokens, componentes e o playground |
| **Hero** | Foto e texto | Foto em destaque, badges, ícones, contatos rápidos e marcos da trajetória |
| **Projetos** | 3 cards simples | 4 projetos, incluindo o próprio portfólio em Tailwind e o Gerenciador de Tarefas em TypeScript (em evolução para Angular) |
| **Tema escuro** | Classe alternada por JS, sem persistência | Variantes `dark:` em todo o projeto, com a escolha salva e respeito ao tema do sistema |
| **Acessibilidade** | Básica | Foco visível pelo teclado (`focus-visible`), link "Pular para o conteúdo", `aria-label` nos ícones e respeito ao "reduzir movimento" do sistema |

Na prática, a manutenção ficou muito mais rápida: para mudar a cor de todos os botões, por exemplo, basta alterar um token ou o componente `.btn`, e a mudança vale para o site inteiro.

---

## Estrutura de pastas

```
semana-04-tailwind/
├── index.html              # Portfólio (Hero, Sobre, Habilidades, Projetos, Contato)
├── design-system.html      # Documentação visual + playground interativo
├── tailwind.config.js      # Tokens do tema e darkMode: "class"
├── package.json            # Dependência do Tailwind e scripts de build
├── assets/
│   └── img/
│       ├── perfil.jpeg              # Foto de perfil da Hero
│       ├── portfolio-tailwind.png  # Print deste projeto (card de Projetos)
│       ├── projeto-esp32.jpeg       # Sistema antifurto com ESP32
│       ├── quartusproject.jpeg      # Carrinho robô no Quartus
│       └── repositoriosem01.jpeg    # Print do repositório da Semana 1
└── src/
    ├── input.css           # Base + componentes (@layer components com @apply)
    ├── output.css          # CSS final gerado pelo Tailwind (não editar à mão)
    └── js/
        └── main.js         # Playground interativo e alternância de tema
```

---

## Dificuldades, visão técnica e produtividade

### Dificuldades encontradas

- **Consistência sem poluir o HTML.** O Tailwind deixa tudo muito rápido, mas também é fácil acabar com o mesmo bloco de 15 classes repetido em vários lugares. Tive que encontrar o equilíbrio: transformar em componente (`@apply`) só o que realmente se repetia e deixar como utilitário o que era específico de um lugar.
- **Espaçamentos e tamanhos no mobile e no desktop.** Calibrar o mesmo layout para funcionar bem em `390px` e em telas grandes deu trabalho, principalmente na Hero, no tamanho da foto e no alinhamento entre as colunas. Também precisei garantir que nenhum elemento criasse rolagem horizontal no celular.
- **Contraste e foco nos dois temas.** Cada cor precisou de um par para o modo escuro, e o anel de foco (`focus-visible`) tinha que continuar nítido tanto no fundo claro quanto no escuro.

### Produtividade e evolução

Sinto uma evolução grande na organização do código e na fluidez para construir interfaces. Pensar primeiro nos tokens e nos componentes e só depois montar as páginas mudou a forma como eu estruturo um projeto, e cada seção nova ficou mais rápida de fazer do que a anterior.

A boa organização do tempo, somada ao fato de eu estar num período sem provas, ajudou bastante: consegui me dedicar com constância, testar alternativas e registrar o progresso em pequenos commits semânticos, um por etapa e por desafio bônus.

---

## GitHub Pages

O projeto está publicado no GitHub Pages:

**https://viniciusreis81.github.io/capacitacao-asimov-vinicius/semana-04-tailwind/**

- Portfólio: [`/semana-04-tailwind/`](https://viniciusreis81.github.io/capacitacao-asimov-vinicius/semana-04-tailwind/)
- Design System: [`/semana-04-tailwind/design-system.html`](https://viniciusreis81.github.io/capacitacao-asimov-vinicius/semana-04-tailwind/design-system.html)

O GitHub Pages não roda o build do Tailwind, por isso o arquivo `src/output.css` precisa estar versionado no repositório.

---

Desenvolvido por **Vinícius Reis** para a Capacitação Desktop da Asimov Jr. · [GitHub](https://github.com/viniciusreis81) · [LinkedIn](https://www.linkedin.com/in/vinicius-reis-005717433/)