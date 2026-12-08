const CHAVE_TEMA = "tema-portfolio";
const consultaTemaEscuro = window.matchMedia("(prefers-color-scheme: dark)");

function lerTemaSalvo() {
  try {
    const tema = localStorage.getItem(CHAVE_TEMA);
    return tema === "escuro" || tema === "claro" ? tema : null;
  } catch {
    return null;
  }
}

function salvarTema(tema) {
  try {
    localStorage.setItem(CHAVE_TEMA, tema);
  } catch {
    return;
  }
}

function atualizarBotaoTema(escuro) {
  const botaoTema = document.getElementById("btn-tema");

  if (!botaoTema) {
    return;
  }

  const rotulo = escuro ? "Ativar modo claro" : "Ativar modo escuro";
  botaoTema.setAttribute("aria-label", rotulo);
  botaoTema.title = rotulo;
}

function aplicarTema(tema) {
  const escuro = tema === "escuro";
  document.documentElement.classList.toggle("dark", escuro);
  atualizarBotaoTema(escuro);
}

function iniciarTema() {
  aplicarTema(lerTemaSalvo() ?? (consultaTemaEscuro.matches ? "escuro" : "claro"));

  document.getElementById("btn-tema")?.addEventListener("click", () => {
    const escuro = document.documentElement.classList.toggle("dark");
    const tema = escuro ? "escuro" : "claro";
    salvarTema(tema);
    atualizarBotaoTema(escuro);
  });

  consultaTemaEscuro.addEventListener("change", (evento) => {
    if (!lerTemaSalvo()) {
      aplicarTema(evento.matches ? "escuro" : "claro");
    }
  });
}

const LINK_GITHUB = "https://github.com/viniciusreis81";
const TEMPO_FEEDBACK_MS = 2000;

const AREAS = {
  embarcados: { rotulo: "ESP32 / Embarcados", classe: "badge badge-primaria" },
  quartus: { rotulo: "Quartus / Lógica", classe: "badge badge-info" },
  automacao: { rotulo: "Automação / Controle", classe: "badge badge-alerta" },
  web: { rotulo: "Web / Frontend", classe: "badge badge-sucesso" },
};

const ESTILOS_CARD = {
  padrao: "card card-interativo gap-4",
  destaque: "card card-interativo card-destaque gap-4",
};

const ESTILOS_BOTAO = {
  primario: "btn btn-primario btn-sm mt-auto self-start",
  secundario: "btn btn-secundario btn-sm mt-auto self-start",
  fantasma: "btn btn-fantasma btn-sm mt-auto self-start",
};

const PROJETOS = {
  antifurto: {
    titulo: "Controlador de Sistema Antifurto",
    descricao: "Sistema antifurto com conectividade Wi-Fi e controle de acesso usando o microcontrolador ESP32.",
    area: "embarcados",
    estiloCard: "padrao",
    estiloBotao: "primario",
    textoBotao: "Ver projeto",
  },
  seguidor: {
    titulo: "Controlador de Robô Seguidor de Linha",
    descricao: "Lógica de controle digital simulada no Intel Quartus Prime, visando implementação futura em FPGA.",
    area: "quartus",
    estiloCard: "destaque",
    estiloBotao: "secundario",
    textoBotao: "Ver simulação",
  },
  automacao: {
    titulo: "Novo projeto de Automação",
    descricao: "Descreva aqui o processo controlado, os sensores e atuadores e o resultado obtido.",
    area: "automacao",
    estiloCard: "destaque",
    estiloBotao: "fantasma",
    textoBotao: "Saiba mais",
  },
  portfolio: {
    titulo: "Portfólio v2 com Tailwind CSS",
    descricao: "Reconstrução do portfólio com Tailwind CSS, layout mobile-first e design system próprio.",
    area: "web",
    estiloCard: "padrao",
    estiloBotao: "primario",
    textoBotao: "Ver repositório",
  },
};

const TEXTOS_PADRAO = {
  titulo: "Título do projeto",
  descricao: "Descrição curta do projeto.",
  textoBotao: "Ver projeto",
};

const ENTIDADES_HTML = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escaparHtml(texto) {
  return texto.replace(/[&<>"']/g, (caractere) => ENTIDADES_HTML[caractere]);
}

function textoOuPadrao(valor, padrao) {
  const limpo = valor.trim();
  return limpo === "" ? padrao : limpo;
}

function lerEstado(form) {
  const dados = new FormData(form);

  return {
    titulo: textoOuPadrao(dados.get("titulo") ?? "", TEXTOS_PADRAO.titulo),
    descricao: textoOuPadrao(dados.get("descricao") ?? "", TEXTOS_PADRAO.descricao),
    textoBotao: textoOuPadrao(dados.get("textoBotao") ?? "", TEXTOS_PADRAO.textoBotao),
    area: dados.get("area") in AREAS ? dados.get("area") : "embarcados",
    estiloCard: dados.get("estiloCard") in ESTILOS_CARD ? dados.get("estiloCard") : "padrao",
    estiloBotao: dados.get("estiloBotao") in ESTILOS_BOTAO ? dados.get("estiloBotao") : "primario",
  };
}

function montarCardHtml(estado) {
  const area = AREAS[estado.area];

  return [
    `<article class="${ESTILOS_CARD[estado.estiloCard]}">`,
    `  <span class="${area.classe} self-start">${escaparHtml(area.rotulo)}</span>`,
    `  <h3 class="text-xl">${escaparHtml(estado.titulo)}</h3>`,
    `  <p class="text-sm text-texto-suave dark:text-texto-suave-escuro">${escaparHtml(estado.descricao)}</p>`,
    `  <a href="${LINK_GITHUB}" target="_blank" rel="noopener" class="${ESTILOS_BOTAO[estado.estiloBotao]}">${escaparHtml(estado.textoBotao)}</a>`,
    `</article>`,
  ].join("\n");
}

function atualizarContadores(form) {
  form.querySelectorAll("[data-contador]").forEach((contador) => {
    const campo = document.getElementById(contador.dataset.contador);
    contador.textContent = `${campo.value.length}/${campo.maxLength}`;
  });
}

function aplicarProjeto(form, chave) {
  const projeto = PROJETOS[chave] ?? PROJETOS.antifurto;
  const campos = form.elements;

  campos.titulo.value = projeto.titulo;
  campos.descricao.value = projeto.descricao;
  campos.textoBotao.value = projeto.textoBotao;
  campos.area.value = projeto.area;
  campos.estiloCard.value = projeto.estiloCard;
  campos.estiloBotao.value = projeto.estiloBotao;
}

async function copiarTexto(texto) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(texto);
    return;
  }

  const areaTemporaria = document.createElement("textarea");
  areaTemporaria.value = texto;
  areaTemporaria.setAttribute("readonly", "");
  areaTemporaria.style.position = "fixed";
  areaTemporaria.style.opacity = "0";
  document.body.appendChild(areaTemporaria);
  areaTemporaria.select();

  const copiou = document.execCommand("copy");
  areaTemporaria.remove();

  if (!copiou) {
    throw new Error("Falha ao copiar");
  }
}

function iniciarPlayground() {
  const form = document.getElementById("pg-form");

  if (!form) {
    return;
  }

  const seletorProjeto = document.getElementById("pg-projeto");
  const botaoRestaurar = document.getElementById("pg-restaurar");
  const previa = document.getElementById("pg-previa");
  const codigo = document.getElementById("pg-codigo");
  const botaoCopiar = document.getElementById("pg-copiar");
  const status = document.getElementById("pg-status");
  const textoOriginalCopiar = botaoCopiar.textContent;
  let temporizadorFeedback;

  function renderizar() {
    const html = montarCardHtml(lerEstado(form));
    previa.innerHTML = html;
    codigo.textContent = html;
    atualizarContadores(form);
  }

  function mostrarFeedback(mensagem, sucesso) {
    clearTimeout(temporizadorFeedback);

    botaoCopiar.textContent = mensagem;
    status.textContent = sucesso ? "HTML copiado para a área de transferência." : mensagem;

    if (sucesso) {
      botaoCopiar.classList.replace("btn-secundario", "btn-primario");
    }

    temporizadorFeedback = setTimeout(() => {
      botaoCopiar.textContent = textoOriginalCopiar;
      botaoCopiar.classList.replace("btn-primario", "btn-secundario");
      status.textContent = "";
    }, TEMPO_FEEDBACK_MS);
  }

  form.addEventListener("input", (evento) => {
    if (evento.target === seletorProjeto) {
      return;
    }
    renderizar();
  });

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
  });

  seletorProjeto.addEventListener("change", () => {
    aplicarProjeto(form, seletorProjeto.value);
    renderizar();
  });

  botaoRestaurar.addEventListener("click", () => {
    aplicarProjeto(form, seletorProjeto.value);
    renderizar();
  });

  botaoCopiar.addEventListener("click", async () => {
    try {
      await copiarTexto(codigo.textContent);
      mostrarFeedback("Copiado!", true);
    } catch {
      mostrarFeedback("Erro ao copiar", false);
    }
  });

  aplicarProjeto(form, seletorProjeto.value);
  renderizar();
}

iniciarTema();
iniciarPlayground();