// ============================================================
// Sistema de Gestão de Obra — organização do código
// A mesma ordem da interface, em blocos:
//   1. Tela vazia e estado
//   2. Botões das disciplinas (áreas e módulos)
//   3. Tela de cada disciplina, com seus temas
//   4. Estrutura personalizada de cada tema
//   5. Telas específicas de cada tema (PDF, Excel)
// Meus dados: exportar e importar o .json ficam no bloco
// do backup, sem apagar os botões.
// ============================================================

// ===== 1. Tela vazia e estado =====
// Leitura defensiva dos dados locais: JSON inválido não deve derrubar uma tela.
// O conteúdo original permanece no aparelho para permitir recuperação via backup.
function lerJSONSeguro(valor, padrao, identificacao) {
  if (valor === null || valor === undefined || valor === "") return padrao;
  try {
    var resultado = JSON.parse(valor);
    return resultado === null || resultado === undefined ? padrao : resultado;
  } catch (erro) {
    console.warn("Dado local inválido" + (identificacao ? " (" + identificacao + ")" : "") + "; usando valor padrão temporário.", erro);
    return padrao;
  }
}

// Estado da tela: qual área ou módulo está aberto
var estado = {
  tela: "inicio", filtroDeTipo: "todos", buscaNoEstoque: "",
  filtrosDasTabelas: { entradas: {}, saidas: {}, estoque: {}, transferencias: {}, ferramentas: {}, abastecimentos: {}, requisicoesEpi: {}, fichaEpi: {}, ordensServico: {}, analisesRisco: {}, permissoesTrabalho: {}, dialogosSeguranca: {}, asos: {}, treinamentos: {}, comunicacoesAcidente: {}, documentosEmpresa: {}, caixaObra: {}, orcamentoObra: {}, recibos: {}, medicoes: {}, limpezas: {}, cronogramaObra: {}, concretagensObra: {}, solicitacoesCompra: {}, rdosObra: {}, chuvasObra: {}, fotosObra: {} },
  ordenacaoDasTabelas: {
    entradas: { campo: "data", crescente: false },
    saidas: { campo: "data", crescente: false },
    transferencias: { campo: "data", crescente: false },
    ferramentas: { campo: "dataEntrega", crescente: false },
    abastecimentos: { campo: "data", crescente: false },
    requisicoesEpi: { campo: "data", crescente: false },
    fichaEpi: { campo: "dataEntrega", crescente: false },
    ordensServico: { campo: "data", crescente: false },
    analisesRisco: { campo: "data", crescente: false },
    permissoesTrabalho: { campo: "inicio", crescente: false },
    dialogosSeguranca: { campo: "data", crescente: false },
    asos: { campo: "validade", crescente: true },
    treinamentos: { campo: "validade", crescente: true },
    comunicacoesAcidente: { campo: "dataDoAcidente", crescente: false },
    documentosEmpresa: { campo: "validade", crescente: true },
    caixaObra: { campo: "data", crescente: false },
    orcamentoObra: { campo: "descricao", crescente: true },
    recibos: { campo: "data", crescente: false },
    medicoes: { campo: "data", crescente: false },
    limpezas: { campo: "data", crescente: false },
    cronogramaObra: { campo: "item", crescente: true },
    concretagensObra: { campo: "data", crescente: false },
    solicitacoesCompra: { campo: "dataNecessidade", crescente: true },
    rdosObra: { campo: "data", crescente: false },
    chuvasObra: { campo: "mes", crescente: false },
    fotosObra: { campo: "data", crescente: false },
    estoque: { campo: null, crescente: true }
  },
  menuDeFiltroAberto: null, sugestoesAbertas: false, periodoDoGrafico: "semana",
  filtroDeVeiculoDoAbastecimento: "todos",
  filtroDeCombustivelDoAbastecimento: "todos", buscaNoAbastecimento: "",
  periodoDoGraficoDoAbastecimento: "semana",
  periodoDoGraficoDaCat: "semana",
  periodoDoGraficoDoCaixa: "mes", periodoDoGraficoDoOrcamento: "ano",
  periodoDoGraficoDasMedicoes: "mes", mesDasRefeicoes: "", anoDoCaixa: 0,
  mesDaLimpeza: null, anoDaLimpeza: null,
  tipoDaRefeicaoNaGrade: "almoco", periodoDoGraficoDoCronograma: "ano",
  periodoDoGraficoDaConcretagem: "mes", periodoDoGraficoDasSolicitacoes: "mes",
  periodoDoGraficoDoRdo: "mes", periodoDoGraficoDaChuva: "ano",
  periodoDoGraficoDasFotos: "mes", escalaDoCronograma: "dias", mostrarCaminhoCritico: false, mostrarLinhaDeBase: false, etapasSelecionadasDoCronograma: [],
  anoDaPastaDasFotos: "", mesDaPastaDasFotos: "", diaDaPastaDasFotos: "",
  painelDasRefeicoesDesatualizado: false
};
var elementoPrincipal = document.getElementById("principal");

// ===== 2. Disciplinas e seus temas =====
// As áreas da obra e os módulos de cada uma,
// vindos das planilhas de referência
var areas = [
  {
    tela: "administracao", nome: "Administração", icone: "▦",
    descricao: "Caixa, recibos e refeições",
    modulos: [
      { tela: "caixa-da-obra", nome: "Caixa da obra", icone: "R$", descricao: "Entradas e saídas por mês" },
      { tela: "recibos", nome: "Recibos", icone: "✎", descricao: "Modelo de recibo para assinar" },
      { tela: "refeicoes", nome: "Refeições", icone: "♨", descricao: "Almoço e café por colaborador" },
      { tela: "orcamento", nome: "Orçamento", icone: "R$", descricao: "Planejamento e acompanhamento do orçamento" },
      { tela: "medicao", nome: "Medição", icone: "▤", descricao: "Registro e acompanhamento das medições" },
      { tela: "controle-de-limpeza", nome: "Controle de Limpeza", icone: "✧", descricao: "Registros e acompanhamento da limpeza" }
    ]
  },
  {
    tela: "engenharia", nome: "Engenharia", icone: "⌂",
    descricao: "RDO, concreto, cronograma, chuva e fotos",
    modulos: [
      { tela: "rdo", nome: "RDO", icone: "☰", descricao: "Relatório Diário de Obra: o dia da obra" },
      { tela: "concretagem", nome: "Rastreabilidade do Concreto", icone: "⬢", descricao: "Concretagem, corpos de prova e rompimentos" },
      { tela: "cronograma", nome: "Cronograma", icone: "▥", descricao: "Gantt com avanço vindo dos RDOs" },
      { tela: "controle-pluviometrico", nome: "Controle Pluviométrico", icone: "☂", descricao: "Chuva e dias parados vindos dos RDOs" },
      { tela: "fotos", nome: "Fotos", icone: "▣", descricao: "Galeria dos RDOs e do concreto" },
      { tela: "solicitacoes-de-compra", nome: "Solicitações de Compra", icone: "▧", descricao: "Solicitações e acompanhamento de compras" }
    ]
  },
  {
    tela: "seguranca", nome: "Segurança", icone: "⛨",
    descricao: "EPI, ordem de serviço, APR e DDS",
    modulos: [
      { tela: "ficha-de-epi", nome: "Ficha de EPI", icone: "⛨", descricao: "Entrega de equipamentos por colaborador" },
      { tela: "requisicao-de-epi", nome: "Requisição de EPI", icone: "✚", descricao: "Papel do TST para buscar EPI no almoxarifado" },
      { tela: "ordem-de-servico", nome: "Ordem de serviço", icone: "☑", descricao: "Riscos e regras da função, assinados pelo colaborador" },
      { tela: "analise-preliminar-de-risco", nome: "Análise Preliminar de Risco (APR)", icone: "⚠", descricao: "Riscos e medidas de controle antes da atividade" },
      { tela: "dialogo-diario-de-seguranca", nome: "DDS", icone: "◉", descricao: "Diálogo Diário de Segurança com lista de presença" },
      { tela: "aso", nome: "Controle de ASO", icone: "♥", descricao: "Vencimento dos exames emitidos pela clínica" },
      { tela: "treinamentos", nome: "Treinamentos", icone: "✓", descricao: "Validade e reciclagem dos treinamentos" },
      { tela: "cat", nome: "CAT", icone: "✙", descricao: "Comunicações de acidente de trabalho" },
      { tela: "documentos-da-empresa", nome: "Documentos da empresa", icone: "▤", descricao: "Controle de PGR, PCMSO, LTCAT e PPP" },
      { tela: "permissao-de-trabalho", nome: "Permissão de Trabalho", icone: "☑", descricao: "Autorização e controle de atividades de risco" }
    ]
  },
  {
    tela: "sg3", nome: "SG3", icone: "▤",
    descricao: "Documentos da obra e dos colaboradores",
    modulos: []
  },
  {
    tela: "almoxarifado", nome: "Almoxarifado", icone: "▦",
    descricao: "Estoque, entrada e saída",
    modulos: [
      { tela: "estoque", nome: "Estoque", icone: "▦", descricao: "Saldo e valor de cada material" },
      { tela: "entrada", nome: "Entrada", icone: "↓", descricao: "Cadastrar material e somar entrada" },
      { tela: "saida", nome: "Saída", icone: "↑", descricao: "Retirada de material por colaborador" },
      { tela: "ferramentas", nome: "Ferramentas", icone: "⚒", descricao: "Termo de entrega de ferramentas" },
      { tela: "abastecimento", nome: "Abastecimento", icone: "⛽", descricao: "Controle de combustível dos veículos" },
      { tela: "transferencia", nome: "Transferência", icone: "⇄", descricao: "Materiais entre obras" }
    ]
  }
];

// Áreas em ordem alfabética na barra e na tela inicial
areas.sort(function (a, b) { return a.nome.localeCompare(b.nome, "pt-BR"); });

// Ícone próprio de cada identidade, desenhado em linha
function iconeDaIdentidade(telaDaIdentidade) {
  var desenhos = {
    inicio: '<path d="M4 11.5 12 4l8 7.5"/><path d="M6.5 10v9h11v-9"/>' +
      '<path d="M10 19v-5h4v5"/>',
    administracao: '<rect x="6" y="3.5" width="12" height="17" rx="2"/>' +
      '<path d="M9 7h6"/><path d="M9 11h.01M12 11h.01M15 11h.01"/>' +
      '<path d="M9 14.5h.01M12 14.5h.01M15 14.5h.01M9 18h6"/>',
    almoxarifado: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/>' +
      '<path d="M4 8l8 4 8-4M12 12v8M8 6l8 4"/>',
    engenharia: '<path d="M5 16a7 7 0 0 1 5-6.7V7h4v2.3A7 7 0 0 1 19 16"/>' +
      '<path d="M3.5 16h17v3h-17z"/><path d="M10 7h4"/>',
    seguranca: '<path d="M12 3l7 2.5V11c0 4.8-2.8 8-7 10-4.2-2-7-5.2-7-10V5.5z"/>' +
      '<path d="m8.8 12 2.1 2.1 4.3-4.6"/>',
    sg3: '<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4"/>' +
      '<path d="M9.5 12h6M9.5 15.5h6M9.5 19h4"/>'
  };
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ' +
    'aria-hidden="true" focusable="false">' +
    (desenhos[telaDaIdentidade] || desenhos.inicio) + "</svg>";
}

// Descobre a identidade da tela aberta, também nos módulos antigos
function identidadeDaTela(tela) {
  if (tela == "inicio") return "inicio";
  var areaDaTela = areas.filter(function (area) {
    return area.tela == tela || modulosDaArea(area).some(function (modulo) {
      return modulo.tela == tela;
    });
  })[0];
  if (areaDaTela) return areaDaTela.tela;
  var identidadesAntigas = {
    "orcamento": "administracao", "medicao": "administracao",
    "controle-de-limpeza": "administracao",
    "solicitacoes-de-compra": "engenharia",
    "permissao-de-trabalho": "seguranca"
  };
  return identidadesAntigas[tela] || "inicio";
}

// Troca a identidade do corpo da página conforme a área aberta
function aplicarIdentidadeVisual() {
  var identidadeAtual = identidadeDaTela(estado.tela);
  ["inicio", "administracao", "almoxarifado", "engenharia", "seguranca", "sg3"]
    .forEach(function (identidade) {
      document.body.classList.toggle(
        "identidade-" + identidade, identidade == identidadeAtual);
    });
  document.body.dataset.identidade = identidadeAtual;
  return identidadeAtual;
}

// Coloca ícone e nome próprios nos botões principais da barra
function prepararIdentidadeDaBarraLateral() {
  var nomesDasIdentidades = {
    inicio: "Início", administracao: "Administração",
    almoxarifado: "Almoxarifado", engenharia: "Engenharia",
    seguranca: "Segurança", sg3: "SG3"
  };
  document.querySelectorAll(".barra-lateral > button").forEach(function (botao) {
    var identidade = botao.dataset.tela;
    if (!nomesDasIdentidades[identidade] || botao.dataset.identidadePronta) return;
    botao.dataset.identidadePronta = "sim";
    botao.title = nomesDasIdentidades[identidade];
    botao.innerHTML = '<span class="icone-da-barra">' +
      iconeDaIdentidade(identidade) + '</span><span class="nome-da-barra">' +
      nomesDasIdentidades[identidade] + "</span>";
  });
}

// Setinhas da seção, para rolar os cartões para o lado
function botoesParaRolarCartoes(nomeDaSecao) {
  return '<span class="setinhas-da-secao">' +
    '<button class="setinha-da-secao setinha-para-esquerda" type="button" ' +
    'aria-label="Rolar ' + nomeDaSecao + ' para a esquerda" ' +
    'onclick="rolarCartoesDaSecao(this, -1)">‹</button>' +
    '<button class="setinha-da-secao setinha-para-direita" type="button" ' +
    'aria-label="Rolar ' + nomeDaSecao + ' para a direita" ' +
    'onclick="rolarCartoesDaSecao(this, 1)">›</button></span>';
}

// Rola a fileira de cartões da seção do botão clicado
function rolarCartoesDaSecao(botaoClicado, direcaoDaRolagem) {
  var secaoDosCartoes = botaoClicado.closest(".secao-de-cartoes");
  var fileiraDosCartoes = secaoDosCartoes
    ? secaoDosCartoes.querySelector(".fileira-de-cartoes") : null;
  if (!fileiraDosCartoes) return;
  fileiraDosCartoes.scrollBy({
    left: direcaoDaRolagem * Math.max(280, fileiraDosCartoes.clientWidth * 0.85),
    behavior: "smooth"
  });
}

// Acende ou apaga as setinhas conforme a posição da fileira
function atualizarSetasDaFileira(fileiraDosCartoes) {
  var secaoDosCartoes = fileiraDosCartoes.closest(".secao-de-cartoes");
  if (!secaoDosCartoes) return;
  var limiteDaRolagem = fileiraDosCartoes.scrollWidth -
    fileiraDosCartoes.clientWidth - 2;
  var setinhaParaEsquerda = secaoDosCartoes
    .querySelector(".setinha-para-esquerda");
  var setinhaParaDireita = secaoDosCartoes
    .querySelector(".setinha-para-direita");
  if (setinhaParaEsquerda) {
    setinhaParaEsquerda.disabled = fileiraDosCartoes.scrollLeft <= 2;
  }
  if (setinhaParaDireita) {
    setinhaParaDireita.disabled = limiteDaRolagem <= 0 ||
      fileiraDosCartoes.scrollLeft >= limiteDaRolagem;
  }
}

// Deixa as setinhas certas logo que a tela aparece
function atualizarSetasDasFileiras() {
  elementoPrincipal.querySelectorAll(".fileira-de-cartoes")
    .forEach(atualizarSetasDaFileira);
}

// Ao mudar a largura da janela, as setinhas acompanham a fileira
if (typeof window !== "undefined") {
  window.addEventListener("resize", atualizarSetasDasFileiras);
}

// Última tela desenhada, para manter a rolagem ao redesenhar a mesma
var ultimaTelaDesenhada = "";

// Guarda a rolagem da página e das tabelas largas da tela atual
function guardarRolagemDaTela() {
  return {
    verticalDaPagina: elementoPrincipal.scrollTop,
    horizontalDaPagina: elementoPrincipal.scrollLeft,
    dasTabelas: Array.prototype.map.call(
      elementoPrincipal.querySelectorAll(".rolagem-da-tabela, .fileira-de-cartoes"),
      function (caixaDaTabela) {
        return { horizontal: caixaDaTabela.scrollLeft,
          vertical: caixaDaTabela.scrollTop };
      })
  };
}

// Devolve a rolagem guardada, para a grade não voltar ao começo
function devolverRolagemDaTela(rolagemGuardada) {
  elementoPrincipal.scrollTop = rolagemGuardada.verticalDaPagina;
  elementoPrincipal.scrollLeft = rolagemGuardada.horizontalDaPagina;
  elementoPrincipal.querySelectorAll(".rolagem-da-tabela, .fileira-de-cartoes")
    .forEach(function (caixaDaTabela, posicao) {
      var rolagemDaTabela = rolagemGuardada.dasTabelas[posicao];
      if (!rolagemDaTabela) return;
      caixaDaTabela.scrollLeft = rolagemDaTabela.horizontal;
      caixaDaTabela.scrollTop = rolagemDaTabela.vertical;
    });
}

// ===== Tema: dia, noite ou padrão do sistema =====
// Tema escolhido: dia, noite ou padrão do sistema
function temaEscolhidoDoSistema() {
  var tema = localStorage.getItem("temaDoSistema");
  return tema == "dia" || tema == "noite" ? tema : "sistema";
}
function aplicarTemaDoSistema() {
  var tema = temaEscolhidoDoSistema();
  if (tema == "sistema") {
    document.documentElement.removeAttribute("data-tema");
  } else {
    document.documentElement.dataset.tema = tema;
  }
  return tema;
}
function mudarTemaDoSistema(tema) {
  if (tema == "sistema") localStorage.removeItem("temaDoSistema");
  else localStorage.setItem("temaDoSistema", tema);
  aplicarTemaDoSistema();
  desenharTela();
}
function seletorDeTemaDoSistema() {
  var tema = temaEscolhidoDoSistema();
  function botao(valor, rotulo) {
    return '<button type="button" class="botao-do-tema' +
      (tema == valor ? " ativo" : "") +
      '" onclick="mudarTemaDoSistema(\'' + valor + '\')">' +
      rotulo + "</button>";
  }
  return '<span class="seletor-de-tema" role="group" ' +
    'aria-label="Tema do sistema">' +
    botao("dia", "☀ Dia") + botao("noite", "☾ Noite") +
    botao("sistema", "Padrão do sistema") + "</span>";
}

// ===== 3. Tela da disciplina e dos temas =====
// Desenha a tela atual dentro do <main id="principal"> de index.html.
function desenharTela() {
  aplicarTemaDoSistema();
  var identidadeAtual = aplicarIdentidadeVisual();
  var mesmaTela = ultimaTelaDesenhada == estado.tela;
  var rolagemGuardada = mesmaTela ? guardarRolagemDaTela() : null;
  var htmlDaTela = "";
  if (estado.tela == "inicio") {
    // Início só com os cartões grandes das áreas
    htmlDaTela = '<section class="secao-do-inicio secao-de-cartoes">' +
      '<div class="cabecalho-da-secao"><h1>Áreas da obra</h1>' +
      seletorDeTemaDoSistema() +
      '<span class="acoes-da-secao">' +
      botoesParaRolarCartoes("as áreas da obra") + "</span></div>" +
      '<div class="grade-de-areas fileira-de-cartoes" ' +
      'onscroll="atualizarSetasDaFileira(this)">';
    areas.forEach(function (area) {
      htmlDaTela +=
        '<button class="cartao-de-area area-' + area.tela + '" onclick="irParaTela(\'' + area.tela + '\')">' +
        '<span class="imagem-do-cartao"><span class="icone-da-area">' +
        iconeDaIdentidade(area.tela) + "</span></span>" +
        '<span class="texto-do-cartao"><b>' + area.nome + "</b><small>" +
        area.descricao + '</small><span class="abrir-do-cartao">Abrir →</span></span></button>';
    });
    htmlDaTela += "</div></section>";
  } else {
    var areaAtual = areas.filter(function (area) { return area.tela == estado.tela; })[0];
    if (areaAtual) {
      htmlDaTela =
        '<section class="secao-da-area secao-de-cartoes area-' +
        areaAtual.tela + '">' +
        '<div class="cabecalho-da-tela cabecalho-da-secao"><h1>' +
        areaAtual.nome + "</h1>" +
        '<span class="acoes-da-secao">' +
        botoesParaRolarCartoes("os módulos de " + areaAtual.nome) +
        '</span></div><div class="grade-de-modulos fileira-de-cartoes" ' +
        'onscroll="atualizarSetasDaFileira(this)">';
      modulosDaArea(areaAtual)
        .filter(function (modulo) { return !moduloEstaApagado(modulo.tela); })
        .forEach(function (modulo) {
          htmlDaTela +=
            '<div class="cartao-de-modulo" onclick="irParaTela(\'' + modulo.tela + '\')">' +
            '<button class="botao-apagar-modulo" title="Apagar módulo" ' +
            'onclick="event.stopPropagation(); apagarModulo(\'' + modulo.tela + '\', \'' + modulo.nome + '\')">×</button>' +
            '<span class="imagem-do-modulo"><span class="icone-do-modulo">' +
            modulo.icone + '</span></span><span class="texto-do-modulo"><b>' +
            modulo.nome + "</b><small>" + modulo.descricao + "</small></span></div>";
        });
      htmlDaTela += "</div></section>";
      var apagadosDaArea = modulosDaArea(areaAtual).filter(function (modulo) {
        return moduloEstaApagado(modulo.tela);
      });
      if (apagadosDaArea.length) {
        htmlDaTela += '<p><button class="botao-exportar" onclick="restaurarModulos(\'' +
          areaAtual.tela + '\')">Restaurar módulos apagados (' +
          apagadosDaArea.length + ")</button></p>";
      }
    } else if (estado.tela == "caixa-da-obra") {
      htmlDaTela = desenharTelaDoCaixaDaObra();
    } else if (estado.tela == "orcamento") {
      htmlDaTela = desenharTelaDoOrcamento();
    } else if (estado.tela == "recibos") {
      htmlDaTela = desenharTelaDeRecibos();
    } else if (estado.tela == "medicao") {
      htmlDaTela = desenharTelaDeMedicao();
    } else if (estado.tela == "controle-de-limpeza") {
      htmlDaTela = desenharTelaDeControleDeLimpeza();
    } else if (estado.tela == "rdo") {
      htmlDaTela = desenharTelaDoRdo();
    } else if (estado.tela == "controle-pluviometrico") {
      htmlDaTela = desenharTelaDoControlePluviometrico();
    } else if (estado.tela == "fotos") {
      htmlDaTela = desenharTelaDeFotos();
    } else if (estado.tela == "cronograma") {
      htmlDaTela = desenharTelaDoCronograma();
    } else if (estado.tela == "concretagem") {
      htmlDaTela = desenharTelaDeConcretagem();
    } else if (estado.tela == "solicitacoes-de-compra") {
      htmlDaTela = desenharTelaDeSolicitacoesDeCompra();
    } else if (estado.tela == "refeicoes") {
      htmlDaTela = desenharTelaDeRefeicoes();
    } else if (estado.tela == "estoque") {
      htmlDaTela = desenharTelaDeEstoque();
    } else if (estado.tela == "entrada") {
      htmlDaTela = desenharTelaDeEntrada();
    } else if (estado.tela == "saida") {
      htmlDaTela = desenharTelaDeSaida();
    } else if (estado.tela == "transferencia") {
      htmlDaTela = desenharTelaDeTransferencia();
    } else if (estado.tela == "ferramentas") {
      htmlDaTela = desenharTelaDeFerramentas();
    } else if (estado.tela == "abastecimento") {
      htmlDaTela = desenharTelaDeAbastecimento();
    } else if (estado.tela == "ficha-de-epi") {
      htmlDaTela = desenharTelaDeFichaDeEpi();
    } else if (estado.tela == "requisicao-de-epi") {
      htmlDaTela = desenharTelaDeRequisicaoDeEpi();
    } else if (estado.tela == "ordem-de-servico") {
      htmlDaTela = desenharTelaDeOrdemDeServico();
    } else if (estado.tela == "analise-preliminar-de-risco") {
      htmlDaTela = desenharTelaDeAnaliseDeRisco();
    } else if (estado.tela == "permissao-de-trabalho") {
      htmlDaTela = desenharTelaDePermissaoDeTrabalho();
    } else if (estado.tela == "dialogo-diario-de-seguranca") {
      htmlDaTela = desenharTelaDeDialogoDeSeguranca();
    } else if (estado.tela == "aso") {
      htmlDaTela = desenharTelaDeAso();
    } else if (estado.tela == "treinamentos") {
      htmlDaTela = desenharTelaDeTreinamentos();
    } else if (estado.tela == "cat") {
      htmlDaTela = desenharTelaDeCat();
    } else if (estado.tela == "documentos-da-empresa") {
      htmlDaTela = desenharTelaDeDocumentosDaEmpresa();
    } else {
      var moduloAtual = null;
      areas.forEach(function (area) {
        modulosDaArea(area).forEach(function (modulo) {
          if (modulo.tela == estado.tela) moduloAtual = modulo;
        });
      });
      htmlDaTela = "<h1>" + (moduloAtual ? moduloAtual.nome : estado.tela) +
        "</h1><p>Em construção.</p>";
    }
  }
  elementoPrincipal.innerHTML = htmlDaTela;
  if (estado.tela == "cronograma") ajustarLarguraDoGantt();
  if (estado.tela == "rdo") {
    prepararCamposCongeladosDoRdo();
    organizarListasDoRdo();
    atualizarTotaisDoFormularioDoRdo();
  }
  document.querySelectorAll(".barra-lateral > button").forEach(function (botao) {
    botao.classList.toggle("ativa", botao.dataset.tela == identidadeAtual);
  });
  ultimaTelaDesenhada = estado.tela;
  if (rolagemGuardada) devolverRolagemDaTela(rolagemGuardada);
  atualizarSetasDasFileiras();
}

function irParaTela(tela) {
  estado.tela = tela;
  desenharTela();
}

document.querySelectorAll(".barra-lateral > button").forEach(function (botao) {
  botao.onclick = function () { irParaTela(botao.dataset.tela); };
});

prepararIdentidadeDaBarraLateral();
desenharTela();

// Os itens do estoque ficam salvos no aparelho, para não sumirem ao fechar.
// Cada item: descricao, tipo, unidade, entrada, saida, valorUnitario, codigo.
function carregarItens() {
  return lerJSONSeguro(localStorage.getItem("itensDoEstoque"), [], "itensDoEstoque");
}

// Item sem movimento nenhum não aparece no estoque; o cadastro fica salvo
function itensComMovimentacao(itens) {
  var movimentos = carregarMovimentos();
  var entregas = carregarEntregasEspelhadas("entregasDeEpi")
    .concat(carregarEntregasDeFerramentas());
  return itens.filter(function (item) {
    if (item.entrada != 0 || item.saida != 0) return true;
    return movimentos.concat(entregas).some(function (registro) {
      return registroEhDoItem(registro, item);
    });
  });
}

// Saldo de um item: entrada menos saída, como na planilha
function saldoDoItem(item) {
  return item.entrada - item.saida;
}

// Valor total de um item: valor unitário vezes o saldo
function valorTotalDoItem(item) {
  return item.valorUnitario * saldoDoItem(item);
}

// A moeda escolhida fica salva no aparelho; o padrão é o real
var moedasDisponiveis = [
  { codigo: "BRL", nome: "R$" },
  { codigo: "USD", nome: "US$" },
  { codigo: "EUR", nome: "€" },
  { codigo: "GBP", nome: "£" },
  { codigo: "ARS", nome: "$" },
  { codigo: "PYG", nome: "₲" }
];

function moedaEscolhida() {
  return localStorage.getItem("moedaDoSistema") || "BRL";
}

// Símbolo da moeda, para os rótulos dos campos: BRL vira "R$"
function simboloDaMoeda() {
  var partes = (0).toLocaleString("pt-BR", { style: "currency", currency: moedaEscolhida() }).split(/[\d.,\s]/);
  return partes[0] || moedaEscolhida();
}

// Formata um número na moeda escolhida: 1234.5 vira "R$ 1.234,50"
function formatarDinheiro(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: moedaEscolhida() });
}

// Troca a moeda e redesenha a tela com os valores na nova moeda
function trocarMoeda(codigoDaMoeda) {
  localStorage.setItem("moedaDoSistema", codigoDaMoeda);
  desenharTela();
}

// Lista de moedas para escolher, usada no topo das telas com valores
function desenharSeletorDeMoeda() {
  var opcoes = moedasDisponiveis.map(function (moeda) {
    return '<option value="' + moeda.codigo + '"' +
      (moeda.codigo == moedaEscolhida() ? " selected" : "") + ">" + moeda.nome + "</option>";
  }).join("");
  return '<label>Moeda<select onchange="trocarMoeda(this.value)">' + opcoes + "</select></label>";
}

// ===== 4. Almoxarifado: temas da disciplina =====
// Tela do estoque: painel com balanço, gráficos e linha do tempo
function desenharTelaDeEstoque() {
  var todosOsItens = itensComMovimentacao(carregarItens());
  var itens = todosOsItens.filter(function (item) {
    var passaNoTipo = estado.filtroDeTipo == "todos" || item.tipo == estado.filtroDeTipo;
    var passaNaBusca = item.descricao.toLowerCase().includes(estado.buscaNoEstoque.toLowerCase());
    return passaNoTipo && passaNaBusca;
  });
  var movimentos = carregarMovimentos();
  var totalDeEntradas = 0, totalDeSaidas = 0, valorGeral = 0;
  itens.forEach(function (item) {
    totalDeEntradas += item.entrada;
    totalDeSaidas += item.saida;
    valorGeral += valorTotalDoItem(item);
  });
  var transferencias = movimentos.filter(function (movimento) {
    return movimento.tipo == "transferencia" && itens.some(function (item) {
      return item.codigo && item.codigo == movimento.codigo ||
        item.descricao.toLowerCase() == movimento.descricao.toLowerCase();
    });
  });
  var quantidadeTransferida = 0, valorTransferido = 0;
  transferencias.forEach(function (movimento) {
    quantidadeTransferida += movimento.quantidade;
    valorTransferido += movimento.quantidade * valorUnitarioPeloCodigo(movimento);
  });
  var quantidadeEmprestada = carregarEntregasDeFerramentas()
    .filter(function (entrega) {
      return entrega.situacao == "emprestada" && itens.some(function (item) {
        return item.codigo && item.codigo == entrega.codigo ||
          item.descricao.toLowerCase() == entrega.descricao.toLowerCase();
      });
    })
    .reduce(function (total, entrega) { return total + entrega.quantidade; }, 0);
  var maiorTotal = Math.max(totalDeEntradas, totalDeSaidas, quantidadeTransferida, 1);

  var html =
    '<div class="cabecalho-da-tela"><h1>Estoque</h1>' +
    '<div class="acoes-do-estoque">' +
    '<button class="botao-exportar" onclick="gerarDashboardEmPdf()">Dashboard em PDF</button>' +
    '<button class="botao-criar" onclick="irParaTela(\'entrada\')">＋ Novo item</button>' +
    "</div></div>" +
    desenharFiltrosDoPainel() +
    '<div class="resumo-do-estoque">' +
    '<div class="cartao-de-resumo"><small>Valor total em estoque</small><b>' + formatarDinheiro(valorGeral) + "</b></div>" +
    '<div class="cartao-de-resumo"><small>Itens cadastrados</small><b>' + itens.length + "</b></div>" +
    '<div class="cartao-de-resumo"><small>Quantidade total que entrou</small><b>' + totalDeEntradas + "</b></div>" +
    '<div class="cartao-de-resumo"><small>Quantidade total que saiu</small><b>' + totalDeSaidas + "</b></div>" +
    '<div class="cartao-de-resumo"><small>Balanço de quantidades (entrou − saiu)</small><b>' + (totalDeEntradas - totalDeSaidas) + "</b></div>" +
    '<div class="cartao-de-resumo"><small>Transferido para outras obras (' + formatarDinheiro(valorTransferido) + ')</small><b>' + quantidadeTransferida + "</b></div>" +
    '<div class="cartao-de-resumo"><small>Ferramentas emprestadas</small><b>' + quantidadeEmprestada + "</b></div>" +
    "</div>";

  if (todosOsItens.length == 0) {
    return html + '<div class="estado-vazio">Nenhum material cadastrado ainda.<br>Use o botão "＋ Novo item" para cadastrar o primeiro.</div>';
  }
  if (itens.length == 0) {
    return html + '<div class="estado-vazio">Nenhum material passa nesse filtro.</div>';
  }

  // Relação entre entrada e saída
  html += '<div class="grade-do-painel"><div class="cartao-do-painel"><h2>Entrada x Saída x Transferência</h2>' +
    linhaDoGrafico("Entradas", totalDeEntradas, maiorTotal, "barra-de-entrada") +
    linhaDoGrafico("Saídas", totalDeSaidas, maiorTotal, "barra-de-saida") +
    linhaDoGrafico("Transferências", quantidadeTransferida, maiorTotal, "barra-de-transferencia") +
    "</div>";

  // Itens que mais saem
  var itensQueMaisSaem = itens.slice().sort(function (a, b) { return b.saida - a.saida; }).slice(0, 5);
  var maiorSaida = Math.max(itensQueMaisSaem[0].saida, 1);
  html += '<div class="cartao-do-painel"><h2>Itens que mais saem</h2>';
  if (itensQueMaisSaem[0].saida == 0) {
    html += "<p>Nenhuma saída registrada ainda.</p>";
  } else {
    itensQueMaisSaem.forEach(function (item) {
      if (item.saida > 0) html += linhaDoGrafico(item.descricao, item.saida, maiorSaida, "barra-de-saida");
    });
  }
  html += "</div>";

  // Valor por tipo de material
  var valorPorTipo = {};
  itens.forEach(function (item) {
    valorPorTipo[item.tipo] = (valorPorTipo[item.tipo] || 0) + valorTotalDoItem(item);
  });
  var maiorValor = Math.max.apply(null, Object.values(valorPorTipo).concat([1]));
  html += '<div class="cartao-do-painel"><h2>Valor em estoque por tipo</h2>';
  Object.keys(valorPorTipo).forEach(function (tipo) {
    html += linhaDoGrafico(tipo, valorPorTipo[tipo], maiorValor, "barra-neutra", formatarDinheiro(valorPorTipo[tipo]));
  });
  html += "</div>";

  var movimentosDosItens = movimentos.filter(function (movimento) {
    return itens.some(function (item) {
      return registroEhDoItem(movimento, item);
    });
  });
  html += desenharGraficoPorPeriodo(movimentosDosItens) + "</div>";

  // Lista completa dos materiais, com os filtros estilo Excel da tabela
  var colunas = colunasDoEstoque();
  var itensDaTabela = filtrarEOrdenarLinhas("estoque", itens, colunas);
  html += '<div class="rolagem-da-tabela"><table class="tabela-de-estoque">' +
    desenharColunasDaTabela("estoque", colunas, false) +
    desenharCabecalhoDaTabela("estoque", colunas, itens, false, true) + "<tbody>";
  if (itensDaTabela.length == 0) {
    html += '<tr><td colspan="' + colunas.length + '">Nenhum material passa nesse filtro.</td></tr>';
  }
  itensDaTabela.forEach(function (item) {
    html += "<tr><td>" + escaparTexto(item.descricao) + "</td><td>" + item.tipo + "</td><td>" +
      item.unidade + "</td><td>" + item.entrada + "</td><td>" + item.saida +
      "</td><td><b>" + saldoDoItem(item) + "</b></td><td>" +
      formatarDinheiro(item.valorUnitario) + "</td><td>" +
      formatarDinheiro(valorTotalDoItem(item)) + "</td></tr>";
  });
  return html + "</tbody></table></div>";
}

// Uma linha de gráfico de barras: nome, barra proporcional e valor
function linhaDoGrafico(nome, valor, maiorValor, classeDaBarra, textoDoValor) {
  var largura = Math.round(valor / maiorValor * 100);
  return '<div class="linha-do-grafico"><span>' + nome + '</span>' +
    '<div class="trilho-da-barra"><div class="' + classeDaBarra + '" style="width:' + largura + '%"></div></div>' +
    "<b>" + (textoDoValor || valor) + "</b></div>";
}

// Tipos e unidades vindos da aba de dados da planilha de estoque
var tiposPadrao = ["CEMIG", "CONSUMÍVEL", "ELÉTRICA", "EPI/EPC", "FERRAMENTA", "HIDRÁULICO", "LIMPEZA", "MADEIRA", "MÓVEIS", "VEÍCULOS"];
var unidadesPadrao = ["UN", "MT", "KG", "PC", "RL", "BR", "CJ", "LT"];

function carregarTipos() {
  return lerJSONSeguro(localStorage.getItem("tiposDeMaterial"), tiposPadrao.slice(), "tiposDeMaterial");
}
function carregarUnidades() {
  return lerJSONSeguro(localStorage.getItem("unidadesDeMedida"), unidadesPadrao.slice(), "unidadesDeMedida");
}

// Salva os itens no aparelho
function salvarItens(itens) {
  localStorage.setItem("itensDoEstoque", JSON.stringify(itens));
}

// ===== Almoxarifado/Entrada =====
// Tela de entrada: formulário para cadastrar material ou somar entrada
function desenharTelaDeEntrada() {
  var opcoesDeTipo = carregarTipos().map(function (tipo) {
    return "<option>" + tipo + "</option>";
  }).join("");
  var opcoesDeUnidade = carregarUnidades().map(function (unidade) {
    return "<option>" + unidade + "</option>";
  }).join("");
  return "<h1>Entrada de material</h1>" +
    '<div class="formulario-de-entrada">' +
    '<label class="campo-descricao">Descrição<input id="campo-descricao" placeholder="Ex.: Cabo flexível 2,5mm"></label>' +
    '<button class="botao-registrar" onclick="registrarEntrada()">Registrar entrada</button>' +
    '<label class="campo-de-dois">Tipo<select id="campo-tipo">' + opcoesDeTipo + "</select></label>" +
    '<label class="campo-de-dois">Unidade<select id="campo-unidade">' + opcoesDeUnidade + "</select></label>" +
    '<label class="campo-de-dois">Quantidade que entrou<input id="campo-quantidade" type="number" min="0" step="any" value="1"></label>' +
    '<label class="campo-de-dois">Código<input id="campo-codigo" placeholder="Ex.: CA-001"></label>' +
    '<button class="botao-oval" onclick="adicionarNaLista(\'tipos\')">＋ Adicionar tipo</button>' +
    '<button class="botao-oval" onclick="removerDaLista(\'tipos\', \'campo-tipo\')">－ Remover tipo</button>' +
    '<button class="botao-oval" onclick="adicionarNaLista(\'unidades\')">＋ Adicionar unidade</button>' +
    '<button class="botao-oval" onclick="removerDaLista(\'unidades\', \'campo-unidade\')">－ Remover unidade</button>' +
    '<label class="campo-de-dois">Valor unitário (' + simboloDaMoeda() + ')<input id="campo-valor-unitario" type="number" min="0" step="0.01" value="0"></label>' +
    '<div class="campo-de-dois">' + desenharSeletorDeMoeda() + "</div>" +
    "</div>" +
    "<p>Se o material já existir no estoque, a quantidade soma na entrada dele.</p>" +
    desenharTabelaDeEntradas();
}

// Registra a entrada: cria o item ou soma no que já existe
function registrarEntrada() {
  var descricao = document.getElementById("campo-descricao").value.trim();
  var quantidade = parseFloat(document.getElementById("campo-quantidade").value) || 0;
  if (!descricao || quantidade <= 0) {
    alert("Preencha a descrição e uma quantidade maior que zero.");
    return;
  }
  var itens = carregarItens();
  var itemExistente = itens.filter(function (item) {
    return item.descricao.toLowerCase() == descricao.toLowerCase();
  })[0];
  if (itemExistente) {
    itemExistente.entrada += quantidade;
    itemExistente.tipo = document.getElementById("campo-tipo").value;
    itemExistente.unidade = document.getElementById("campo-unidade").value;
    itemExistente.valorUnitario =
      parseFloat(document.getElementById("campo-valor-unitario").value) || 0;
    itemExistente.codigo = document.getElementById("campo-codigo").value.trim();
  } else {
    itens.push({
      descricao: descricao,
      tipo: document.getElementById("campo-tipo").value,
      unidade: document.getElementById("campo-unidade").value,
      entrada: quantidade,
      saida: 0,
      valorUnitario: parseFloat(document.getElementById("campo-valor-unitario").value) || 0,
      codigo: document.getElementById("campo-codigo").value.trim()
    });
  }
  salvarItens(itens);
  registrarMovimento("entrada", descricao, quantidade, "",
    document.getElementById("campo-unidade").value,
    parseFloat(document.getElementById("campo-valor-unitario").value) || 0,
    document.getElementById("campo-tipo").value,
    document.getElementById("campo-codigo").value.trim());
  desenharTela();
}

// Guarda cada entrada e saída com data e hora, para o painel e a linha do tempo
function registrarMovimento(tipoDoMovimento, descricao, quantidade, colaborador, unidade, valorUnitario, tipoDoMaterial, codigo, obraDeDestino, responsavel, obraDeOrigem, identificadorDoLancamento, origemDoLancamento, dataDoLancamento) {
  var movimentos = lerJSONSeguro(localStorage.getItem("movimentosDoEstoque"), [], "movimentosDoEstoque");
  movimentos.push({
    tipo: tipoDoMovimento,
    descricao: descricao,
    quantidade: quantidade,
    colaborador: colaborador || "",
    unidade: unidade || "",
    valorUnitario: valorUnitario || 0,
    tipoDoMaterial: tipoDoMaterial || "",
    codigo: codigo || "",
    obraDeDestino: obraDeDestino || "",
    responsavel: responsavel || "",
    obraDeOrigem: obraDeOrigem || "",
    identificadorDoLancamento: identificadorDoLancamento || "",
    origemDoLancamento: origemDoLancamento || "",
    dataEHora: dataDoLancamento || new Date().toISOString()
  });
  localStorage.setItem("movimentosDoEstoque", JSON.stringify(movimentos));
}

// Identificador comum que liga a saída e a entrega espelhadas
function novoIdentificadorDoLancamento() {
  return "lancamento-" + Date.now() + "-" + Math.floor(Math.random() * 1000000);
}

// Entregas guardadas, de EPI ou de ferramenta, pela chave
function carregarEntregasEspelhadas(chave) {
  return lerJSONSeguro(localStorage.getItem(chave), [], chave);
}

function salvarEntregasEspelhadas(chave, entregas) {
  localStorage.setItem(chave, JSON.stringify(entregas));
}

// Cria a entrega espelhada da saída, sem baixar o estoque de novo
function criarEntregaEspelhada(chave, item, quantidade, colaborador, identificador, situacao) {
  var linhaDaEntrada = buscarNaTabelaDeEntradas(item.codigo);
  var entregas = carregarEntregasEspelhadas(chave);
  var entrega = {
    descricao: item.descricao,
    codigo: item.codigo || "",
    tipoDoMaterial: linhaDaEntrada ? linhaDaEntrada.tipoDoMaterial : item.tipo,
    unidade: linhaDaEntrada ? linhaDaEntrada.unidade : item.unidade,
    quantidade: quantidade,
    valorUnitario: linhaDaEntrada ? linhaDaEntrada.valorUnitario : item.valorUnitario,
    colaborador: colaborador || "",
    dataEntrega: dataDeHoje(),
    dataDevolucao: "",
    situacao: situacao,
    identificadorDoLancamento: identificador,
    origemDoLancamento: "saida"
  };
  if (chave == "entregasDeEpi") {
    entrega.ca = buscarCaNaTabelaDeEntregas(item.codigo);
    entrega.matricula = colaborador ? buscarMatriculaPeloNome(colaborador) : "";
  }
  entregas.push(entrega);
  if (chave == "entregasDeEpi") {
    preencherCaEmBrancoDasEntregas(entregas, entrega.codigo, entrega.ca);
  }
  salvarEntregasEspelhadas(chave, entregas);
  if (chave == "entregasDeEpi") {
    preencherMatriculasEmBrancoNasListas(entrega.colaborador, entrega.matricula);
  }
}

// Cria a saída espelhada da entrega, sem baixar o estoque de novo
function criarSaidaEspelhada(entrega, identificador, origem) {
  var linhaDaEntrada = buscarNaTabelaDeEntradas(entrega.codigo);
  registrarMovimento("saida", entrega.descricao, entrega.quantidade,
    entrega.colaborador || "",
    linhaDaEntrada ? linhaDaEntrada.unidade : entrega.unidade,
    linhaDaEntrada ? linhaDaEntrada.valorUnitario : entrega.valorUnitario,
    linhaDaEntrada ? linhaDaEntrada.tipoDoMaterial : entrega.tipoDoMaterial,
    entrega.codigo, "", "", "", identificador, origem,
    entrega.dataEntrega ? entrega.dataEntrega + "T12:00:00" : "");
}

// Atualiza a saída espelhada com os campos editados na entrega
function atualizarSaidaEspelhada(identificador, campos) {
  if (!identificador) return;
  var movimentos = carregarMovimentos();
  movimentos.forEach(function (movimento) {
    if (movimento.identificadorDoLancamento != identificador) return;
    Object.keys(campos).forEach(function (campo) { movimento[campo] = campos[campo]; });
  });
  localStorage.setItem("movimentosDoEstoque", JSON.stringify(movimentos));
}

// Devolução remove a saída espelhada, para o painel não contar órfã
function removerSaidaEspelhada(identificador) {
  if (!identificador) return;
  localStorage.setItem("movimentosDoEstoque", JSON.stringify(
    carregarMovimentos().filter(function (movimento) {
      return movimento.identificadorDoLancamento != identificador;
    })));
}

// Atualiza a entrega espelhada com os campos editados na saída
function atualizarEntregaEspelhada(chave, identificador, campos) {
  if (!identificador) return;
  var entregas = carregarEntregasEspelhadas(chave);
  entregas.forEach(function (entrega) {
    if (entrega.identificadorDoLancamento != identificador) return;
    Object.keys(campos).forEach(function (campo) { entrega[campo] = campos[campo]; });
  });
  salvarEntregasEspelhadas(chave, entregas);
}

// Apagar a saída apaga também a entrega espelhada dela
function removerEntregaEspelhada(chave, identificador) {
  if (!identificador) return;
  salvarEntregasEspelhadas(chave, carregarEntregasEspelhadas(chave).filter(
    function (entrega) {
      return entrega.identificadorDoLancamento != identificador;
    }));
}

// Chave da entrega espelhada conforme o tipo do item que saiu
function chaveDaEntregaEspelhada(tipoDoMaterial) {
  var tipo = String(tipoDoMaterial || "").toUpperCase();
  if (tipo == "EPI/EPC") return "entregasDeEpi";
  if (tipo == "FERRAMENTA") return "entregasDeFerramentas";
  return "";
}

function situacaoDaEntregaEspelhada(chave) {
  return chave == "entregasDeEpi" ? "entregue" : "emprestada";
}

function carregarMovimentos() {
  return lerJSONSeguro(localStorage.getItem("movimentosDoEstoque"), [], "movimentosDoEstoque");
}

// Filtros do painel: tipo de material e busca, como no Power BI
function desenharFiltrosDoPainel() {
  var opcoes = '<option value="todos"' + (estado.filtroDeTipo == "todos" ? " selected" : "") + ">Todos os tipos</option>";
  carregarTipos().forEach(function (tipo) {
    opcoes += '<option' + (estado.filtroDeTipo == tipo ? " selected" : "") + ">" + tipo + "</option>";
  });
  return '<div class="filtros-do-painel">' +
    '<label>Tipo de material<select onchange="filtrarPorTipo(this.value)">' + opcoes + "</select></label>" +
    '<label class="campo-de-busca">Buscar material' +
    '<input type="search" value="' + atributoSeguro(estado.buscaNoEstoque) +
    '" oninput="buscarNoEstoque(this.value)" onfocus="abrirSugestoes()" placeholder="Digite o nome">' +
    (estado.sugestoesAbertas && estado.buscaNoEstoque ? desenharSugestoes() : "") +
    "</label>" +
    desenharSeletorDeMoeda() +
    "</div>";
}

function filtrarPorTipo(tipo) {
  estado.filtroDeTipo = tipo;
  desenharTela();
}

function buscarNoEstoque(texto) {
  estado.buscaNoEstoque = texto;
  estado.sugestoesAbertas = true;
  desenharTela();
  var campo = document.querySelector(".campo-de-busca input");
  campo.focus();
  campo.setSelectionRange(campo.value.length, campo.value.length);
}

function abrirSugestoes() {
  if (!estado.sugestoesAbertas && estado.buscaNoEstoque) {
    estado.sugestoesAbertas = true;
    desenharTela();
    document.querySelector(".campo-de-busca input").focus();
  }
}

// Sugestões dos materiais cadastrados que combinam com o texto digitado
function desenharSugestoes() {
  var texto = estado.buscaNoEstoque.toLowerCase();
  var sugestoes = itensComMovimentacao(carregarItens())
    .map(function (item) { return item.descricao; })
    .filter(function (descricao, posicao, lista) {
      return descricao.toLowerCase().startsWith(texto) && lista.indexOf(descricao) == posicao;
    })
    .slice(0, 10);
  if (sugestoes.length == 0) return "";
  return '<div class="lista-de-sugestoes">' + sugestoes.map(function (descricao) {
    return '<button onclick="escolherSugestao(\'' + descricao.replace(/'/g, "") + '\')">' +
      descricao + "</button>";
  }).join("") + "</div>";
}

function escolherSugestao(descricao) {
  estado.buscaNoEstoque = descricao;
  estado.sugestoesAbertas = false;
  desenharTela();
}

// Planilha das entradas registradas, editável e com seleção para apagar
function desenharTabelaDeEntradas() {
  var movimentos = carregarMovimentos();
  var linhasBase = movimentos
    .map(function (movimento, posicao) { return { movimento: movimento, posicao: posicao }; })
    .filter(function (registro) { return registro.movimento.tipo == "entrada"; });
  var colunas = colunasDasEntradas();
  var entradas = filtrarEOrdenarLinhas("entradas", linhasBase, colunas);
  var html = '<div class="acoes-da-tabela"><h2>Entradas registradas</h2>' +
    '<div class="grupo-de-acoes">' + botoesDeExportar("entradas") +
    '<button class="botao-apagar" onclick="apagarEntradasSelecionadas()">Apagar selecionadas</button></div></div>';
  if (entradas.length == 0) {
    return html + '<div class="estado-vazio">Nenhuma entrada registrada ainda.</div>';
  }
  html += '<div class="rolagem-da-tabela"><table class="tabela-de-estoque">' +
    desenharColunasDaTabela("entradas", colunas, true) +
    desenharCabecalhoDaTabela("entradas", colunas, linhasBase, true, true) + "<tbody>";
  entradas.forEach(function (registro) {
    var entrada = registro.movimento;
    var posicao = registro.posicao;
    var opcoesDeTipo = carregarTipos().map(function (tipo) {
      return "<option" + (tipo == entrada.tipoDoMaterial ? " selected" : "") + ">" + tipo + "</option>";
    }).join("");
    var opcoesDeUnidade = carregarUnidades().map(function (unidade) {
      return "<option" + (unidade == entrada.unidade ? " selected" : "") + ">" + unidade + "</option>";
    }).join("");
    var data = new Date(entrada.dataEHora).toLocaleDateString("pt-BR");
    html += '<tr><td><input type="checkbox" class="linha-selecionada" value="' + posicao + '"></td>' +
      '<td><input value="' + atributoSeguro(entrada.descricao) + '" data-posicao="' + posicao + '" data-campo="descricao" onchange="editarEntrada(this)"></td>' +
      '<td><select data-posicao="' + posicao + '" data-campo="tipoDoMaterial" onchange="editarEntrada(this)">' + opcoesDeTipo + "</select></td>" +
      '<td><input value="' + atributoSeguro(entrada.codigo) + '" data-posicao="' + posicao + '" data-campo="codigo" onchange="editarEntrada(this)"></td>' +
      '<td><select data-posicao="' + posicao + '" data-campo="unidade" onchange="editarEntrada(this)">' + opcoesDeUnidade + "</select></td>" +
      '<td><input type="number" min="0" step="any" value="' + entrada.quantidade + '" data-posicao="' + posicao + '" data-campo="quantidade" onchange="editarEntrada(this)"></td>' +
      '<td><span class="valor-com-moeda">' + simboloDaMoeda() + '<input type="number" min="0" step="0.01" value="' + (entrada.valorUnitario || 0) + '" data-posicao="' + posicao + '" data-campo="valorUnitario" onchange="editarEntrada(this)"></span></td>' +
      '<td class="valor-a-esquerda">' + formatarDinheiro(entrada.quantidade * (entrada.valorUnitario || 0)) + "</td>" +
      "<td>" + data + "</td></tr>";
  });
  return html + "</tbody></table></div>";
}

// Editar uma entrada corrige também o item no estoque
function editarEntrada(campoEditado) {
  var posicao = parseInt(campoEditado.dataset.posicao);
  var campo = campoEditado.dataset.campo;
  var novoValor = campoEditado.value;
  var movimentos = carregarMovimentos();
  var entrada = movimentos[posicao];
  var itens = carregarItens();
  var item = itens.filter(function (itemAtual) {
    return itemAtual.descricao.toLowerCase() == entrada.descricao.toLowerCase();
  })[0];
  if (campo == "quantidade") {
    var novaQuantidade = parseFloat(novoValor) || 0;
    if (item) item.entrada += novaQuantidade - entrada.quantidade;
    entrada.quantidade = novaQuantidade;
  } else if (campo == "descricao") {
    if (item) item.descricao = novoValor.trim();
    entrada.descricao = novoValor.trim();
  } else if (campo == "unidade") {
    if (item) item.unidade = novoValor;
    entrada.unidade = novoValor;
  } else if (campo == "tipoDoMaterial") {
    if (item) item.tipo = novoValor;
    entrada.tipoDoMaterial = novoValor;
  } else if (campo == "codigo") {
    if (item) item.codigo = novoValor.trim();
    entrada.codigo = novoValor.trim();
  } else if (campo == "valorUnitario") {
    entrada.valorUnitario = parseFloat(novoValor) || 0;
    if (item) item.valorUnitario = entrada.valorUnitario;
  }
  localStorage.setItem("movimentosDoEstoque", JSON.stringify(movimentos));
  salvarItens(itens);
  desenharTela();
}

// Apaga as linhas selecionadas e desfaz a entrada delas no estoque
function apagarEntradasSelecionadas() {
  var selecionadas = Array.from(document.querySelectorAll(".linha-selecionada:checked"))
    .map(function (caixa) { return parseInt(caixa.value); });
  if (selecionadas.length == 0) {
    alert("Selecione pelo menos uma linha para apagar.");
    return;
  }
  if (!confirm(selecionadas.length == 1 ? "Apagar uma entrada?" : "Apagar " + selecionadas.length + " entradas?")) return;
  var movimentos = carregarMovimentos();
  var itens = carregarItens();
  selecionadas.forEach(function (posicao) {
    var entrada = movimentos[posicao];
    var item = itens.filter(function (itemAtual) {
      return itemAtual.descricao.toLowerCase() == entrada.descricao.toLowerCase();
    })[0];
    if (item) item.entrada -= entrada.quantidade;
  });
  movimentos = movimentos.filter(function (movimento, posicao) {
    return selecionadas.indexOf(posicao) == -1;
  });
  localStorage.setItem("movimentosDoEstoque", JSON.stringify(movimentos));
  salvarItens(itens);
  desenharTela();
}

// Guarda o formulário digitado, redesenha e devolve os valores
function redesenharMantendoFormulario() {
  var valores = {};
  document.querySelectorAll(".formulario-de-entrada input, .formulario-de-entrada select").forEach(function (campo) {
    if (campo.id) valores[campo.id] = campo.value;
  });
  desenharTela();
  Object.keys(valores).forEach(function (idDoCampo) {
    var campo = document.getElementById(idDoCampo);
    if (campo) campo.value = valores[idDoCampo];
  });
}

// Adiciona um tipo ou unidade novo na lista
function adicionarNaLista(qualLista) {
  var nome = prompt(qualLista == "tipos" ? "Nome do novo tipo:" : "Sigla da nova unidade:");
  if (!nome) return;
  nome = nome.trim().toUpperCase();
  var lista = qualLista == "tipos" ? carregarTipos() : carregarUnidades();
  if (lista.indexOf(nome) != -1) { alert("Isso já existe na lista."); return; }
  lista.push(nome);
  localStorage.setItem(qualLista == "tipos" ? "tiposDeMaterial" : "unidadesDeMedida", JSON.stringify(lista));
  redesenharMantendoFormulario();
  alert(nome + " entrou na lista.");
}

// Remove o tipo ou unidade selecionado no formulário
function removerDaLista(qualLista, campo) {
  var selecionado = document.getElementById(campo).value;
  if (!confirm("Remover " + selecionado + " da lista?")) return;
  var lista = (qualLista == "tipos" ? carregarTipos() : carregarUnidades())
    .filter(function (itemDaLista) { return itemDaLista != selecionado; });
  localStorage.setItem(qualLista == "tipos" ? "tiposDeMaterial" : "unidadesDeMedida", JSON.stringify(lista));
  redesenharMantendoFormulario();
}

// Barra lateral ajustável: arrastar a alça muda a largura,
// arrastar até o fim recolhe para só ícones, como no Muse
var barraLateral = document.querySelector(".barra-lateral");
var larguraSalva = localStorage.getItem("larguraDaBarra");
if (larguraSalva) {
  barraLateral.style.width = larguraSalva + "px";
  if (parseInt(larguraSalva) <= 90) barraLateral.classList.add("recolhida");
} else {
  // Sem largura salva, nasce estreita, só com ícones, como na referência
  barraLateral.style.width = "64px";
  barraLateral.classList.add("recolhida");
}
document.querySelector(".alca-da-barra").addEventListener("pointerdown", function (evento) {
  evento.preventDefault();
  function aoArrastar(eventoDoArrasto) {
    var novaLargura = Math.max(56, Math.min(420, eventoDoArrasto.clientX));
    barraLateral.style.width = novaLargura + "px";
    barraLateral.classList.toggle("recolhida", novaLargura <= 90);
  }
  function aoSoltar() {
    document.removeEventListener("pointermove", aoArrastar);
    document.removeEventListener("pointerup", aoSoltar);
    localStorage.setItem("larguraDaBarra", parseInt(barraLateral.style.width));
  }
  document.addEventListener("pointermove", aoArrastar);
  document.addEventListener("pointerup", aoSoltar);
});

// Colunas da tabela de entradas: nome, valor do filtro e valor da ordenação
function colunasDasEntradas() {
  return [
    { campo: "descricao", nome: "Descrição do material",
      valorDoFiltro: function (registro) { return registro.movimento.descricao; },
      valorDaOrdenacao: function (registro) { return registro.movimento.descricao; } },
    { campo: "tipoDoMaterial", nome: "Tipo",
      valorDoFiltro: function (registro) { return registro.movimento.tipoDoMaterial || ""; },
      valorDaOrdenacao: function (registro) { return registro.movimento.tipoDoMaterial || ""; } },
    { campo: "codigo", nome: "Código",
      valorDoFiltro: function (registro) { return registro.movimento.codigo || ""; },
      valorDaOrdenacao: function (registro) { return registro.movimento.codigo || ""; } },
    { campo: "unidade", nome: "Unidade de medida",
      valorDoFiltro: function (registro) { return registro.movimento.unidade || ""; },
      valorDaOrdenacao: function (registro) { return registro.movimento.unidade || ""; } },
    { campo: "quantidade", nome: "Quantidade que entrou",
      valorDoFiltro: function (registro) { return String(registro.movimento.quantidade); },
      valorDaOrdenacao: function (registro) { return registro.movimento.quantidade; } },
    { campo: "valorUnitario", nome: "Valor unitário (" + simboloDaMoeda() + ")",
      valorDoFiltro: function (registro) { return String(registro.movimento.valorUnitario || 0); },
      valorDaOrdenacao: function (registro) { return registro.movimento.valorUnitario || 0; } },
    { campo: "valor", nome: "Valor (" + simboloDaMoeda() + ")",
      valorDoFiltro: function (registro) {
        return formatarDinheiro(registro.movimento.quantidade * (registro.movimento.valorUnitario || 0));
      },
      valorDaOrdenacao: function (registro) {
        return registro.movimento.quantidade * (registro.movimento.valorUnitario || 0);
      } },
    { campo: "data", campoDaAlca: "dataEHora", nome: "Data",
      valorDoFiltro: function (registro) {
        return new Date(registro.movimento.dataEHora).toLocaleDateString("pt-BR");
      },
      valorDaOrdenacao: function (registro) { return registro.movimento.dataEHora; } }
  ];
}

// Colunas da tabela de saídas; o valor vem do PROCX, como o exibido
function colunasDasSaidas() {
  return [
    { campo: "descricao", nome: "Descrição do material",
      valorDoFiltro: function (registro) { return registro.movimento.descricao; },
      valorDaOrdenacao: function (registro) { return registro.movimento.descricao; } },
    { campo: "tipoDoMaterial", nome: "Tipo",
      valorDoFiltro: function (registro) { return registro.movimento.tipoDoMaterial || ""; },
      valorDaOrdenacao: function (registro) { return registro.movimento.tipoDoMaterial || ""; } },
    { campo: "codigo", nome: "Código",
      valorDoFiltro: function (registro) { return registro.movimento.codigo || ""; },
      valorDaOrdenacao: function (registro) { return registro.movimento.codigo || ""; } },
    { campo: "unidade", nome: "Unidade de medida",
      valorDoFiltro: function (registro) { return registro.movimento.unidade || ""; },
      valorDaOrdenacao: function (registro) { return registro.movimento.unidade || ""; } },
    { campo: "quantidade", nome: "Quantidade que saiu",
      valorDoFiltro: function (registro) { return String(registro.movimento.quantidade); },
      valorDaOrdenacao: function (registro) { return registro.movimento.quantidade; } },
    { campo: "valor", nome: "Valor (" + simboloDaMoeda() + ")",
      valorDoFiltro: function (registro) {
        return formatarDinheiro(registro.movimento.quantidade * valorUnitarioPeloCodigo(registro.movimento));
      },
      valorDaOrdenacao: function (registro) {
        return registro.movimento.quantidade * valorUnitarioPeloCodigo(registro.movimento);
      } },
    { campo: "colaborador", nome: "Colaborador",
      valorDoFiltro: function (registro) { return registro.movimento.colaborador || ""; },
      valorDaOrdenacao: function (registro) { return registro.movimento.colaborador || ""; } },
    { campo: "data", nome: "Data",
      valorDoFiltro: function (registro) {
        return new Date(registro.movimento.dataEHora).toLocaleDateString("pt-BR");
      },
      valorDaOrdenacao: function (registro) { return registro.movimento.dataEHora; } }
  ];
}

// Colunas da tabela de transferências; o valor vem do PROCX, como o exibido
function colunasDasTransferencias() {
  return [
    { campo: "descricao", nome: "Descrição do material",
      valorDoFiltro: function (registro) { return registro.movimento.descricao; },
      valorDaOrdenacao: function (registro) { return registro.movimento.descricao; } },
    { campo: "tipoDoMaterial", nome: "Tipo",
      valorDoFiltro: function (registro) { return registro.movimento.tipoDoMaterial || ""; },
      valorDaOrdenacao: function (registro) { return registro.movimento.tipoDoMaterial || ""; } },
    { campo: "codigo", nome: "Código",
      valorDoFiltro: function (registro) { return registro.movimento.codigo || ""; },
      valorDaOrdenacao: function (registro) { return registro.movimento.codigo || ""; } },
    { campo: "unidade", nome: "Unidade de medida",
      valorDoFiltro: function (registro) { return registro.movimento.unidade || ""; },
      valorDaOrdenacao: function (registro) { return registro.movimento.unidade || ""; } },
    { campo: "quantidade", nome: "Quantidade transferida",
      valorDoFiltro: function (registro) { return String(registro.movimento.quantidade); },
      valorDaOrdenacao: function (registro) { return registro.movimento.quantidade; } },
    { campo: "valor", nome: "Valor (" + simboloDaMoeda() + ")",
      valorDoFiltro: function (registro) {
        return formatarDinheiro(registro.movimento.quantidade * valorUnitarioPeloCodigo(registro.movimento));
      },
      valorDaOrdenacao: function (registro) {
        return registro.movimento.quantidade * valorUnitarioPeloCodigo(registro.movimento);
      } },
    { campo: "obraDeOrigem", nome: "Obra de origem",
      valorDoFiltro: function (registro) { return registro.movimento.obraDeOrigem || ""; },
      valorDaOrdenacao: function (registro) { return registro.movimento.obraDeOrigem || ""; } },
    { campo: "obraDeDestino", nome: "Obra de destino",
      valorDoFiltro: function (registro) { return registro.movimento.obraDeDestino || ""; },
      valorDaOrdenacao: function (registro) { return registro.movimento.obraDeDestino || ""; } },
    { campo: "responsavel", nome: "Responsável",
      valorDoFiltro: function (registro) { return registro.movimento.responsavel || ""; },
      valorDaOrdenacao: function (registro) { return registro.movimento.responsavel || ""; } },
    { campo: "data", nome: "Data",
      valorDoFiltro: function (registro) {
        return new Date(registro.movimento.dataEHora).toLocaleDateString("pt-BR");
      },
      valorDaOrdenacao: function (registro) { return registro.movimento.dataEHora; } }
  ];
}

// Colunas da tabela de materiais do painel do estoque
function colunasDoEstoque() {
  return [
    { campo: "descricao", nome: "Descrição",
      valorDoFiltro: function (item) { return item.descricao; },
      valorDaOrdenacao: function (item) { return item.descricao; } },
    { campo: "tipo", nome: "Tipo",
      valorDoFiltro: function (item) { return item.tipo; },
      valorDaOrdenacao: function (item) { return item.tipo; } },
    { campo: "unidade", nome: "Unidade",
      valorDoFiltro: function (item) { return item.unidade; },
      valorDaOrdenacao: function (item) { return item.unidade; } },
    { campo: "entrada", nome: "Entrada",
      valorDoFiltro: function (item) { return String(item.entrada); },
      valorDaOrdenacao: function (item) { return item.entrada; } },
    { campo: "saida", nome: "Saída",
      valorDoFiltro: function (item) { return String(item.saida); },
      valorDaOrdenacao: function (item) { return item.saida; } },
    { campo: "saldo", nome: "Total",
      valorDoFiltro: function (item) { return String(saldoDoItem(item)); },
      valorDaOrdenacao: function (item) { return saldoDoItem(item); } },
    { campo: "valorUnitario", nome: "Valor unitário (" + simboloDaMoeda() + ")",
      valorDoFiltro: function (item) { return formatarDinheiro(item.valorUnitario); },
      valorDaOrdenacao: function (item) { return item.valorUnitario; } },
    { campo: "valorTotal", nome: "Valor total",
      valorDoFiltro: function (item) { return formatarDinheiro(valorTotalDoItem(item)); },
      valorDaOrdenacao: function (item) { return valorTotalDoItem(item); } }
  ];
}

// Dia de um registro em texto ordenável, sem a hora enganar a ordem
function diaDoRegistroDoEstoque(dataEmTexto) {
  if (!dataEmTexto) return "";
  var data = dataEmTexto.length == 10
    ? new Date(dataEmTexto + "T12:00:00") : new Date(dataEmTexto);
  if (isNaN(data.getTime())) return "";
  var mes = String(data.getMonth() + 1).padStart(2, "0");
  var dia = String(data.getDate()).padStart(2, "0");
  return data.getFullYear() + "-" + mes + "-" + dia;
}

// O registro é desse item? Código manda; sem código, vale a descrição
function registroEhDoItem(registro, item) {
  if (registro.codigo && item.codigo) return registro.codigo == item.codigo;
  return String(registro.descricao || "").toLowerCase() ==
    String(item.descricao || "").toLowerCase();
}

// Estoque sem ordenação manual: movimento mais recente no topo
function ordenarItensPeloMovimentoMaisRecente(itensDaTabela) {
  var movimentos = carregarMovimentos();
  var identificadoresEspelhados = movimentos
    .map(function (movimento) { return movimento.identificadorDoLancamento; })
    .filter(function (identificador) { return identificador; });
  // Entrega antiga sem saída espelhada também conta como movimento
  var entregasAntigas = carregarEntregasEspelhadas("entregasDeEpi")
    .concat(carregarEntregasDeFerramentas())
    .filter(function (entrega) {
      return !entrega.identificadorDoLancamento ||
        identificadoresEspelhados.indexOf(entrega.identificadorDoLancamento) == -1;
    });
  function movimentoMaisRecente(item) {
    var maisRecente = null;
    movimentos.forEach(function (movimento, posicao) {
      if (!registroEhDoItem(movimento, item)) return;
      var candidato = { dia: diaDoRegistroDoEstoque(movimento.dataEHora), posicao: posicao };
      if (!maisRecente || candidato.dia > maisRecente.dia ||
          candidato.dia == maisRecente.dia && candidato.posicao > maisRecente.posicao) {
        maisRecente = candidato;
      }
    });
    entregasAntigas.forEach(function (entrega, posicao) {
      if (!registroEhDoItem(entrega, item)) return;
      // Sem espelho não há ordem contra os movimentos: fica abaixo deles no dia
      var candidato = {
        dia: diaDoRegistroDoEstoque(entrega.dataDevolucao || entrega.dataEntrega),
        posicao: posicao - entregasAntigas.length
      };
      if (!maisRecente || candidato.dia > maisRecente.dia ||
          candidato.dia == maisRecente.dia && candidato.posicao > maisRecente.posicao) {
        maisRecente = candidato;
      }
    });
    return maisRecente;
  }
  return itensDaTabela
    .map(function (item, posicaoDoCadastro) {
      return { item: item, posicaoDoCadastro: posicaoDoCadastro,
        movimento: movimentoMaisRecente(item) };
    })
    .sort(function (a, b) {
      if (a.movimento && b.movimento) {
        if (a.movimento.dia != b.movimento.dia) {
          return a.movimento.dia < b.movimento.dia ? 1 : -1;
        }
        if (a.movimento.posicao != b.movimento.posicao) {
          return b.movimento.posicao - a.movimento.posicao;
        }
      } else if (a.movimento || b.movimento) {
        // Item sem movimento vai para baixo
        return a.movimento ? -1 : 1;
      }
      return a.posicaoDoCadastro - b.posicaoDoCadastro;
    })
    .map(function (registro) { return registro.item; });
}

// Aplica os filtros marcados e a ordenação de uma tabela nas linhas dela
function filtrarEOrdenarLinhas(tabela, linhas, colunas) {
  var filtros = estado.filtrosDasTabelas[tabela];
  var ordenacao = estado.ordenacaoDasTabelas[tabela];
  var resultado = linhas.filter(function (linha) {
    return colunas.every(function (coluna) {
      var selecionados = filtros[coluna.campo];
      return !selecionados ||
        selecionados.indexOf(String(coluna.valorDoFiltro(linha))) != -1;
    });
  });
  if (tabela == "estoque" && !ordenacao.campo) {
    return ordenarItensPeloMovimentoMaisRecente(resultado);
  }
  if (ordenacao.campo) {
    var colunaDaOrdenacao = colunas.filter(function (coluna) {
      return coluna.campo == ordenacao.campo;
    })[0];
    resultado = resultado.slice().sort(function (a, b) {
      var valorA = colunaDaOrdenacao.valorDaOrdenacao(a);
      var valorB = colunaDaOrdenacao.valorDaOrdenacao(b);
      var comparacao = typeof valorA == "number" && typeof valorB == "number"
        ? valorA - valorB
        : String(valorA || "").localeCompare(String(valorB || ""));
      if (comparacao != 0) return ordenacao.crescente ? comparacao : -comparacao;
      // Empate (ex.: mesmo dia): o lançamento mais novo fica no topo
      return (b.posicao || 0) - (a.posicao || 0);
    });
  }
  return resultado;
}

// Valores distintos de uma coluna, para a lista do filtro
function valoresDaColuna(coluna, linhas) {
  var valores = [];
  linhas.forEach(function (linha) {
    var valor = String(coluna.valorDoFiltro(linha));
    if (valores.indexOf(valor) == -1) valores.push(valor);
  });
  return valores.sort();
}

// Cabeçalho de uma tabela: títulos com o botão ▼ do filtro estilo Excel
function desenharCabecalhoDaTabela(tabela, colunas, linhas, temColunaDeSelecao, temAlcas) {
  var html = "<thead><tr>" + (temColunaDeSelecao ? "<th></th>" : "");
  colunas.forEach(function (coluna) {
    var temFiltro = estado.filtrosDasTabelas[tabela][coluna.campo];
    var menuAberto = estado.menuDeFiltroAberto &&
      estado.menuDeFiltroAberto.tabela == tabela &&
      estado.menuDeFiltroAberto.campo == coluna.campo;
    html += "<th>" + coluna.nome +
      '<button class="botao-de-filtro' + (temFiltro ? " com-filtro" : "") +
      '" onclick="abrirMenuDeFiltro(\'' + tabela + "\', \'" + coluna.campo + '\')">▼</button>' +
      (menuAberto ? desenharMenuDeFiltro(tabela, coluna, linhas) : "") +
      (temAlcas
        ? '<span class="alca-da-coluna" data-coluna="' + tabela + "-" + (coluna.campoDaAlca || coluna.campo) +
          '" onpointerdown="arrastarColuna(event, this)"></span>'
        : "") +
      "</th>";
  });
  return html + "</tr></thead>";
}

function abrirMenuDeFiltro(tabela, campo) {
  var jaAberto = estado.menuDeFiltroAberto &&
    estado.menuDeFiltroAberto.tabela == tabela &&
    estado.menuDeFiltroAberto.campo == campo;
  estado.menuDeFiltroAberto = jaAberto ? null : { tabela: tabela, campo: campo };
  desenharTela();
}

// Menu do filtro igual ao do Excel: ordenar, pesquisar e marcar valores
function desenharMenuDeFiltro(tabela, coluna, linhas) {
  var selecionados = estado.filtrosDasTabelas[tabela][coluna.campo];
  var html = '<div class="menu-de-filtro">' +
    '<button class="opcao-de-ordenacao" onclick="ordenarTabela(\'' + tabela + "\', \'" + coluna.campo + '\', true)">Classificar do menor para o maior</button>' +
    '<button class="opcao-de-ordenacao" onclick="ordenarTabela(\'' + tabela + "\', \'" + coluna.campo + '\', false)">Classificar do maior para o menor</button>' +
    '<input type="search" placeholder="Pesquisar" oninput="pesquisarNoMenuDeFiltro(this)">' +
    '<div class="lista-de-valores">' +
    '<label><input type="checkbox" class="selecionar-tudo" onchange="marcarTudoNoFiltro(this)"' +
    (!selecionados ? " checked" : "") + "> (Selecionar Tudo)</label>";
  valoresDaColuna(coluna, linhas).forEach(function (valor) {
    var marcado = !selecionados || selecionados.indexOf(valor) != -1;
    var valorSeguro = valor.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    html += '<label class="valor-do-filtro"><input type="checkbox" value="' + valorSeguro + '"' +
      (marcado ? " checked" : "") + "> " + (valorSeguro || "(vazias)") + "</label>";
  });
  html += '</div><div class="acoes-do-filtro">' +
    '<button onclick="abrirMenuDeFiltro(\'' + tabela + "\', \'" + coluna.campo + '\')">Cancelar</button>' +
    '<button class="botao-ok" onclick="aplicarFiltro(\'' + tabela + "\', \'" + coluna.campo + '\')">OK</button>' +
    "</div></div>";
  return html;
}

// A pesquisa dentro do menu esconde os valores que não combinam
function pesquisarNoMenuDeFiltro(campoDePesquisa) {
  var texto = campoDePesquisa.value.toLowerCase();
  document.querySelectorAll(".valor-do-filtro").forEach(function (rotulo) {
    rotulo.style.display = rotulo.textContent.toLowerCase().includes(texto) ? "" : "none";
  });
}

function marcarTudoNoFiltro(caixa) {
  document.querySelectorAll(".valor-do-filtro input").forEach(function (valor) {
    valor.checked = caixa.checked;
  });
}

// OK aplica os valores marcados; tudo marcado limpa o filtro da coluna
function aplicarFiltro(tabela, campo) {
  var caixas = Array.from(document.querySelectorAll(".valor-do-filtro input"));
  var marcados = caixas
    .filter(function (caixa) { return caixa.checked; })
    .map(function (caixa) { return caixa.value; });
  if (marcados.length == caixas.length) {
    delete estado.filtrosDasTabelas[tabela][campo];
  } else {
    estado.filtrosDasTabelas[tabela][campo] = marcados;
  }
  estado.menuDeFiltroAberto = null;
  desenharTela();
}

// Ordena a tabela pela coluna, crescente ou decrescente
function ordenarTabela(tabela, campo, crescente) {
  estado.ordenacaoDasTabelas[tabela] = { campo: campo, crescente: crescente };
  estado.menuDeFiltroAberto = null;
  desenharTela();
}

// Arrastar a alça entre colunas estica ou diminui a coluna, como no Excel
function arrastarColuna(evento, alca) {
  evento.preventDefault();
  var coluna = document.querySelector('col[data-coluna="' + alca.dataset.coluna + '"]');
  var larguraInicial = coluna.getBoundingClientRect().width;
  var posicaoInicial = evento.clientX;
  function aoArrastar(eventoDoArrasto) {
    var novaLargura = Math.min(600, Math.max(60, larguraInicial + eventoDoArrasto.clientX - posicaoInicial));
    coluna.style.width = novaLargura + "px";
  }
  function aoSoltar() {
    document.removeEventListener("pointermove", aoArrastar);
    document.removeEventListener("pointerup", aoSoltar);
    var larguras = lerJSONSeguro(localStorage.getItem("largurasDasColunas"), {}, "largurasDasColunas");
    larguras[alca.dataset.coluna] = parseInt(coluna.style.width);
    localStorage.setItem("largurasDasColunas", JSON.stringify(larguras));
  }
  document.addEventListener("pointermove", aoArrastar);
  document.addEventListener("pointerup", aoSoltar);
}

// Tela de saída: mesmo desenho da entrada, para retirar material
// ===== Almoxarifado/Saída =====
function desenharTelaDeSaida() {
  var itens = carregarItens();
  var opcoesDeMaterial = itens.map(function (item, posicao) {
    return '<option value="' + posicao + '">' + item.descricao +
      " — " + item.tipo + " — " + item.unidade + "</option>";
  }).join("");
  var html = "<h1>Saída de material</h1>";
  if (itens.length == 0) {
    return html + '<div class="estado-vazio">Nenhum material no estoque ainda.<br>Cadastre pela tela de Entrada primeiro.</div>';
  }
  html += '<div class="formulario-de-entrada">' +
    '<label class="campo-descricao">Descrição<select id="campo-material-da-saida" onchange="mostrarCodigoDoMaterial()">' +
    opcoesDeMaterial + "</select></label>" +
    '<button class="botao-registrar" onclick="registrarSaida()">Registrar saída</button>' +
    '<label class="campo-de-dois">Colaborador<input id="campo-colaborador" placeholder="Quem retirou"></label>' +
    '<label class="campo-de-dois">Quantidade que saiu<input id="campo-quantidade-da-saida" type="number" min="0" step="any" value="1"></label>' +
    '<label class="campo-de-dois">Código do produto<input id="campo-codigo-do-produto" placeholder="Digite o código" onchange="buscarMaterialPeloCodigo()"></label>' +
    "</div>" +
    "<p>A saída diminui o saldo do material no estoque.</p>" +
    desenharTabelaDeSaidas();
  setTimeout(mostrarCodigoDoMaterial, 0);
  return html;
}

// Mostra o código do material escolhido na lista
function mostrarCodigoDoMaterial() {
  var campo = document.getElementById("campo-material-da-saida");
  if (!campo) return;
  var item = carregarItens()[parseInt(campo.value)];
  document.getElementById("campo-codigo-do-produto").value = item ? item.codigo || "" : "";
}

// Digitar o código encontra o produto certo, mesmo com descrição repetida
function buscarMaterialPeloCodigo() {
  var codigo = document.getElementById("campo-codigo-do-produto").value.trim();
  var itens = carregarItens();
  var posicao = itens.findIndex(function (item) { return item.codigo == codigo; });
  if (posicao == -1) {
    alert("Nenhum produto com o código " + codigo + ".");
    mostrarCodigoDoMaterial();
    return;
  }
  document.getElementById("campo-material-da-saida").value = posicao;
}

// Registra a saída, avisando se passar do saldo
function registrarSaida() {
  var posicaoDoItem = parseInt(document.getElementById("campo-material-da-saida").value);
  var quantidade = parseFloat(document.getElementById("campo-quantidade-da-saida").value) || 0;
  var colaborador = document.getElementById("campo-colaborador").value.trim();
  if (quantidade <= 0) {
    alert("Informe uma quantidade maior que zero.");
    return;
  }
  var itens = carregarItens();
  var item = itens[posicaoDoItem];
  if (quantidade > saldoDoItem(item)) {
    alert("Quantidade maior que o saldo: só há " + saldoDoItem(item) + " " + item.unidade + " de " + item.descricao + ".");
    return;
  }
  item.saida += quantidade;
  salvarItens(itens);
  var linhaDaEntrada = buscarNaTabelaDeEntradas(item.codigo);
  var tipoDoMaterial = linhaDaEntrada ? linhaDaEntrada.tipoDoMaterial : item.tipo;
  var chaveEspelhada = chaveDaEntregaEspelhada(tipoDoMaterial);
  var identificador = chaveEspelhada ? novoIdentificadorDoLancamento() : "";
  registrarMovimento("saida", item.descricao, quantidade, colaborador,
    linhaDaEntrada ? linhaDaEntrada.unidade : item.unidade,
    linhaDaEntrada ? linhaDaEntrada.valorUnitario : item.valorUnitario,
    tipoDoMaterial, item.codigo, "", "", "", identificador, "saida");
  if (chaveEspelhada) {
    criarEntregaEspelhada(chaveEspelhada, item, quantidade, colaborador,
      identificador, situacaoDaEntregaEspelhada(chaveEspelhada));
  }
  desenharTela();
}

// Planilha das saídas registradas, editável e com seleção para apagar
function desenharTabelaDeSaidas() {
  var movimentos = carregarMovimentos();
  var linhasBase = movimentos
    .map(function (movimento, posicao) { return { movimento: movimento, posicao: posicao }; })
    .filter(function (registro) { return registro.movimento.tipo == "saida"; });
  var colunas = colunasDasSaidas();
  var saidas = filtrarEOrdenarLinhas("saidas", linhasBase, colunas);
  var html = '<div class="acoes-da-tabela"><h2>Saídas registradas</h2>' +
    '<div class="grupo-de-acoes">' + botoesDeExportar("saidas") +
    '<button class="botao-apagar" onclick="apagarSaidasSelecionadas()">Apagar selecionadas</button></div></div>';
  if (linhasBase.length == 0) {
    return html + '<div class="estado-vazio">Nenhuma saída registrada ainda.</div>';
  }
  html += '<div class="rolagem-da-tabela"><table class="tabela-de-estoque">' +
    desenharColunasDaTabela("saidas", colunas, true) +
    desenharCabecalhoDaTabela("saidas", colunas, linhasBase, true, true) + "<tbody>";
  if (saidas.length == 0) {
    html += '<tr><td colspan="' + (colunas.length + 1) + '">Nenhuma saída passa nesse filtro.</td></tr>';
  }
  saidas.forEach(function (registro) {
    var saida = registro.movimento;
    var posicao = registro.posicao;
    var data = new Date(saida.dataEHora).toLocaleDateString("pt-BR");
    html += '<tr><td><input type="checkbox" class="saida-selecionada" value="' + posicao + '"></td>' +
      "<td>" + escaparTexto(saida.descricao) + "</td><td>" + (saida.tipoDoMaterial || "") + "</td>" +
      "<td>" + (saida.codigo || "") + "</td><td>" + (saida.unidade || "") + "</td>" +
      '<td><input type="number" min="0" step="any" value="' + saida.quantidade +
      '" data-posicao="' + posicao + '" onchange="editarSaida(this)"></td>' +
      '<td class="valor-a-esquerda">' + formatarDinheiro(saida.quantidade * valorUnitarioPeloCodigo(saida)) + "</td>" +
      '<td><input value="' + atributoSeguro(saida.colaborador) +
      '" data-posicao="' + posicao + '" data-campo="colaborador" onchange="editarSaida(this)"></td>' +
      "<td>" + data + "</td></tr>";
  });
  return html + "</tbody></table></div>";
}

// Editar a quantidade da saída corrige o saldo no estoque
function editarSaida(campoEditado) {
  var posicao = parseInt(campoEditado.dataset.posicao);
  var movimentos = carregarMovimentos();
  var saida = movimentos[posicao];
  var itens = carregarItens();
  var item = itens.filter(function (itemAtual) {
    return itemAtual.descricao.toLowerCase() == saida.descricao.toLowerCase();
  })[0];
  var chaveEspelhada = chaveDaEntregaEspelhada(saida.tipoDoMaterial);
  if (campoEditado.dataset.campo == "colaborador") {
    saida.colaborador = campoEditado.value.trim();
    if (chaveEspelhada) {
      var camposDoColaborador = { colaborador: saida.colaborador };
      if (chaveEspelhada == "entregasDeEpi") {
        camposDoColaborador.matricula = buscarMatriculaPeloNome(saida.colaborador);
      }
      atualizarEntregaEspelhada(chaveEspelhada,
        saida.identificadorDoLancamento, camposDoColaborador);
    }
  } else {
    var novaQuantidade = parseFloat(campoEditado.value) || 0;
    if (item) item.saida += novaQuantidade - saida.quantidade;
    saida.quantidade = novaQuantidade;
    if (chaveEspelhada) {
      atualizarEntregaEspelhada(chaveEspelhada,
        saida.identificadorDoLancamento, { quantidade: novaQuantidade });
    }
  }
  localStorage.setItem("movimentosDoEstoque", JSON.stringify(movimentos));
  salvarItens(itens);
  desenharTela();
}

// Apaga as saídas selecionadas e devolve a quantidade ao estoque
function apagarSaidasSelecionadas() {
  var selecionadas = Array.from(document.querySelectorAll(".saida-selecionada:checked"))
    .map(function (caixa) { return parseInt(caixa.value); });
  if (selecionadas.length == 0) {
    alert("Selecione pelo menos uma linha para apagar.");
    return;
  }
  if (!confirm(selecionadas.length == 1 ? "Apagar uma saída?" : "Apagar " + selecionadas.length + " saídas?")) return;
  var movimentos = carregarMovimentos();
  var itens = carregarItens();
  selecionadas.forEach(function (posicao) {
    var saida = movimentos[posicao];
    var item = itens.filter(function (itemAtual) {
      return saida.codigo ? itemAtual.codigo == saida.codigo
        : itemAtual.descricao.toLowerCase() == saida.descricao.toLowerCase();
    })[0];
    if (item) item.saida -= saida.quantidade;
    var chaveEspelhada = chaveDaEntregaEspelhada(saida.tipoDoMaterial);
    if (chaveEspelhada) {
      removerEntregaEspelhada(chaveEspelhada, saida.identificadorDoLancamento);
    }
  });
  movimentos = movimentos.filter(function (movimento, posicao) {
    return selecionadas.indexOf(posicao) == -1;
  });
  localStorage.setItem("movimentosDoEstoque", JSON.stringify(movimentos));
  salvarItens(itens);
  desenharTela();
}

// PROCX: procura na tabela de entradas a linha mais recente do código
// e devolve os valores dela (tipo, unidade, valor unitário)
function buscarNaTabelaDeEntradas(codigo) {
  if (!codigo) return null;
  var entradas = carregarMovimentos().filter(function (movimento) {
    return movimento.tipo == "entrada" && movimento.codigo == codigo;
  });
  return entradas.length ? entradas[entradas.length - 1] : null;
}

// Valor unitário atual do produto, buscado na tabela de entradas pelo código
function valorUnitarioPeloCodigo(saida) {
  var linhaDaEntrada = buscarNaTabelaDeEntradas(saida.codigo);
  return linhaDaEntrada ? linhaDaEntrada.valorUnitario || 0 : saida.valorUnitario || 0;
}

// Agrupa os valores de entrada, saída e transferência no período escolhido
function gruposDoGraficoPorPeriodo(movimentos) {
  var periodos = [
    { chave: "dia", nome: "Dia", dias: 1, agruparPor: "hora" },
    { chave: "semana", nome: "Semana", dias: 7, agruparPor: "dia" },
    { chave: "quinzena", nome: "Quinzena", dias: 15, agruparPor: "dia" },
    { chave: "mes", nome: "Mês", dias: 31, agruparPor: "dia" },
    { chave: "semestre", nome: "Semestre", dias: 182, agruparPor: "mes" },
    { chave: "ano", nome: "Ano", dias: 365, agruparPor: "mes" }
  ];
  var periodo = periodos.filter(function (item) {
    return item.chave == estado.periodoDoGrafico;
  })[0] || periodos[1];

  var hoje = new Date();
  hoje.setHours(23, 59, 59, 999);
  var inicio = new Date(hoje);
  if (periodo.chave == "dia") {
    // Dia é hoje, hora a hora, da 0h às 23h
    inicio.setHours(0, 0, 0, 0);
  } else if (periodo.chave == "mes") {
    // Mês é o mês atual inteiro: do dia 1 ao último dia, 28 a 31 dias
    inicio = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    hoje = new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0, 23, 59, 59, 999);
  } else if (periodo.chave == "semestre") {
    // Semestre é o semestre atual: 6 meses, jan-jun ou jul-dez
    var primeiroMesDoSemestre = hoje.getMonth() < 6 ? 0 : 6;
    inicio = new Date(hoje.getFullYear(), primeiroMesDoSemestre, 1);
    hoje = new Date(hoje.getFullYear(), primeiroMesDoSemestre + 6, 0, 23, 59, 59, 999);
  } else if (periodo.chave == "ano") {
    // Ano é o ano atual inteiro: janeiro a dezembro
    inicio = new Date(hoje.getFullYear(), 0, 1);
    hoje = new Date(hoje.getFullYear(), 12, 0, 23, 59, 59, 999);
  } else {
    inicio.setDate(inicio.getDate() - periodo.dias + 1);
    inicio.setHours(0, 0, 0, 0);
  }

  // Monta os grupos do eixo: dias, semanas ou meses
  // Nos meses, começa no dia 1 para não duplicar o mês das pontas
  var grupos = [];
  var cursor = new Date(inicio);
  if (periodo.agruparPor == "mes") cursor.setDate(1);
  while (cursor <= hoje) {
    var rotulo, proximo = new Date(cursor);
    if (periodo.agruparPor == "hora") {
      // Rótulo de 3 em 3 horas, para não poluir o eixo
      rotulo = cursor.getHours() % 3 == 0 ? cursor.getHours() + "h" : "";
      proximo.setHours(proximo.getHours() + 1);
    } else if (periodo.agruparPor == "dia") {
      rotulo = periodo.chave == "mes"
        ? String(cursor.getDate())
        : cursor.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
      proximo.setDate(proximo.getDate() + 1);
    } else if (periodo.agruparPor == "semana") {
      rotulo = cursor.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
      proximo.setDate(proximo.getDate() + 7);
    } else {
      rotulo = cursor.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
      proximo.setMonth(proximo.getMonth() + 1);
      proximo.setDate(1);
    }
    grupos.push({ rotulo: rotulo, inicio: new Date(cursor), fim: proximo, entrada: 0, saida: 0, transferencia: 0 });
    cursor = proximo;
  }

  // Soma o valor de cada movimentação no seu grupo
  movimentos.forEach(function (movimento) {
    var quando = new Date(movimento.dataEHora);
    if (quando < inicio || quando > hoje) return;
    var grupo = grupos.filter(function (item) {
      return quando >= item.inicio && quando < item.fim;
    })[0];
    if (!grupo) return;
    var valor = movimento.quantidade * (movimento.valorUnitario || 0);
    if (movimento.tipo == "entrada") grupo.entrada += valor;
    else if (movimento.tipo == "transferencia") grupo.transferencia += valor;
    else grupo.saida += valor;
  });

  var maiorValor = 1;
  grupos.forEach(function (grupo) {
    maiorValor = Math.max(maiorValor, grupo.entrada, grupo.saida, grupo.transferencia);
  });
  return { periodos: periodos, periodo: periodo, grupos: grupos, maiorValor: maiorValor };
}

// Gráfico de valor de entrada e saída por período, com botões
function desenharGraficoPorPeriodo(movimentos) {
  var dadosDoGrafico = gruposDoGraficoPorPeriodo(movimentos);
  var periodos = dadosDoGrafico.periodos;
  var grupos = dadosDoGrafico.grupos;
  var maiorValor = dadosDoGrafico.maiorValor;
  var html = '<div class="cartao-do-painel cartao-do-grafico"><h2>Valor de entrada, saída e transferência</h2>' +
    '<div class="botoes-de-periodo">' +
    periodos.map(function (item) {
      return '<button class="' + (item.chave == estado.periodoDoGrafico ? "ativo" : "") +
        '" onclick="trocarPeriodoDoGrafico(\'' + item.chave + '\')">' + item.nome + "</button>";
    }).join("") + "</div>" +
    '<div class="grafico-de-colunas">';
  grupos.forEach(function (grupo) {
    html += '<div class="grupo-de-colunas"><div class="par-de-colunas">' +
      '<div class="coluna-de-entrada" title="' +
      (dadosDoGrafico.periodo.chave == "dia" ? grupo.inicio.getHours() + "h · " : "") +
      'Entradas: ' + formatarDinheiro(grupo.entrada) +
      '" style="height:' + Math.round(grupo.entrada / maiorValor * 100) + '%"></div>' +
      '<div class="coluna-de-saida" title="' +
      (dadosDoGrafico.periodo.chave == "dia" ? grupo.inicio.getHours() + "h · " : "") +
      'Saídas: ' + formatarDinheiro(grupo.saida) +
      '" style="height:' + Math.round(grupo.saida / maiorValor * 100) + '%"></div>' +
      '<div class="coluna-de-transferencia" title="' +
      (dadosDoGrafico.periodo.chave == "dia" ? grupo.inicio.getHours() + "h · " : "") +
      'Transferências: ' + formatarDinheiro(grupo.transferencia) +
      '" style="height:' + Math.round(grupo.transferencia / maiorValor * 100) + '%"></div>' +
      '</div><span class="rotulo-da-coluna">' + grupo.rotulo + "</span></div>";
  });
  html += '</div><div class="legenda-do-grafico">' +
    '<span><span class="quadradinho cor-entrada"></span>Entradas</span>' +
    '<span><span class="quadradinho cor-saida"></span>Saídas</span>' +
    '<span><span class="quadradinho cor-transferencia"></span>Transferências</span>' +
    "</div></div>";
  return html;
}

function trocarPeriodoDoGrafico(periodo) {
  estado.periodoDoGrafico = periodo;
  desenharTela();
}

// Larguras das colunas pelo nome, nunca pela posição na tabela
function desenharColunasDaTabela(tabela, colunas, temColunaDeSelecao) {
  var larguras = {};
  try {
    larguras = lerJSONSeguro(localStorage.getItem("largurasDasColunas"), {}, "largurasDasColunas");
  } catch (erro) {
    larguras = {};
  }
  var chavesAtuais = colunas.map(function (coluna) {
    return tabela + "-" + (coluna.campoDaAlca || coluna.campo);
  });
  var mudou = false;
  Object.keys(larguras).forEach(function (chave) {
    var larguraSalva = Number(larguras[chave]);
    // Coluna que saiu da tabela ou largura fora do legível é descartada
    if ((chave.indexOf(tabela + "-") == 0 &&
        chavesAtuais.indexOf(chave) == -1) ||
        !isFinite(larguraSalva) || larguraSalva < 60 || larguraSalva > 600) {
      delete larguras[chave];
      mudou = true;
    }
  });
  if (mudou) {
    localStorage.setItem("largurasDasColunas", JSON.stringify(larguras));
  }
  var html = "<colgroup>" + (temColunaDeSelecao ? '<col style="width:36px">' : "");
  colunas.forEach(function (coluna, posicao) {
    var chaveDaLargura = chavesAtuais[posicao];
    var larguraPadrao = Math.min(230, Math.max(posicao == 0 ? 170 : 120,
      String(coluna.nome || "").length * 9 + 44));
    html += '<col data-coluna="' + chaveDaLargura + '" style="width:' +
      (larguras[chaveDaLargura] || larguraPadrao) + 'px">';
  });
  return html + "</colgroup>";
}

// Botões de exportar a tabela para Excel ou PDF
function botoesDeExportar(tabela) {
  var botoes = '<button class="botao-exportar" onclick="exportarParaExcel(\'' + tabela + '\')">Exportar Excel</button>';
  if (tabela != "ordensServico") {
    botoes += '<button class="botao-exportar" onclick="exportarParaPdf(\'' + tabela + '\')">Exportar PDF</button>';
  }
  return botoes;
}

// Linhas e colunas da tabela como estão na tela, com filtros aplicados
function dadosDaTabela(tabela) {
  if (tabela == "entradas") {
    var colunas = colunasDasEntradas();
    var linhas = filtrarEOrdenarLinhas("entradas",
      carregarMovimentos()
        .map(function (movimento, posicao) { return { movimento: movimento, posicao: posicao }; })
        .filter(function (registro) { return registro.movimento.tipo == "entrada"; }),
      colunas);
    return { titulo: "Entradas registradas", colunas: colunas, linhas: linhas };
  }
  if (tabela == "saidas") {
    var colunasSaidas = colunasDasSaidas();
    var linhasSaidas = filtrarEOrdenarLinhas("saidas",
      carregarMovimentos()
        .map(function (movimento, posicao) { return { movimento: movimento, posicao: posicao }; })
        .filter(function (registro) { return registro.movimento.tipo == "saida"; }),
      colunasSaidas);
    return { titulo: "Saídas registradas", colunas: colunasSaidas, linhas: linhasSaidas };
  }
  if (tabela == "transferencias") {
    var colunasTransferencias = colunasDasTransferencias();
    var linhasTransferencias = filtrarEOrdenarLinhas("transferencias",
      carregarMovimentos()
        .map(function (movimento, posicao) { return { movimento: movimento, posicao: posicao }; })
        .filter(function (registro) { return registro.movimento.tipo == "transferencia"; }),
      colunasTransferencias);
    return { titulo: "Transferências registradas", colunas: colunasTransferencias, linhas: linhasTransferencias };
  }
  if (tabela == "ferramentas") {
    var colunasFerramentas = colunasDasFerramentas();
    var linhasFerramentas = filtrarEOrdenarLinhas("ferramentas",
      carregarEntregasDeFerramentas().map(function (entrega, posicao) {
        return { entrega: entrega, posicao: posicao };
      }), colunasFerramentas);
    return { titulo: "Entregas de ferramentas", colunas: colunasFerramentas, linhas: linhasFerramentas };
  }
  if (tabela == "abastecimentos") {
    var colunasAbastecimentos = colunasDosAbastecimentos();
    var linhasAbastecimentos = filtrarEOrdenarLinhas("abastecimentos",
      carregarAbastecimentos().map(function (abastecimento, posicao) {
        return { abastecimento: abastecimento, posicao: posicao };
      }), colunasAbastecimentos);
    return { titulo: "Abastecimentos registrados",
      colunas: colunasAbastecimentos, linhas: linhasAbastecimentos };
  }
  var tabelasDaSeguranca = {
    requisicoesEpi: { titulo: "Requisições de EPI", chave: "requisicoesDeEpi", colunas: colunasDasRequisicoesDeEpi },
    fichaEpi: { titulo: "Ficha de EPI", chave: "entregasDeEpi", colunas: colunasDaFichaDeEpi },
    ordensServico: { titulo: "Ordens de serviço", chave: "ordensDeServico", colunas: colunasDasOrdensDeServico },
    analisesRisco: { titulo: "Análises Preliminares de Risco", chave: "analisesDeRisco", colunas: colunasDasAnalisesDeRisco },
    permissoesTrabalho: { titulo: "Permissões de trabalho", chave: "permissoesDeTrabalho", colunas: colunasDasPermissoesDeTrabalho },
    dialogosSeguranca: { titulo: "Diálogos Diários de Segurança", chave: "dialogosDeSeguranca", colunas: colunasDosDialogosDeSeguranca },
    asos: { titulo: "ASOs", chave: "asos", colunas: colunasDosAsos },
    treinamentos: { titulo: "Treinamentos", chave: "treinamentos", colunas: colunasDosTreinamentos },
    comunicacoesAcidente: { titulo: "CATs", chave: "comunicacoesDeAcidente", colunas: colunasDasComunicacoesDeAcidente },
    documentosEmpresa: { titulo: "Documentos da empresa", chave: "documentosDaEmpresa", colunas: colunasDosDocumentosDaEmpresa },
    caixaObra: { titulo: "Lançamentos do caixa", chave: "lancamentosDoCaixa", colunas: colunasDoCaixaDaObra },
    orcamentoObra: { titulo: "Orçamento da obra", chave: "itensDoOrcamento", colunas: colunasDoOrcamento },
    recibos: { titulo: "Recibos emitidos", chave: "recibosEmitidos", colunas: colunasDosRecibos },
    medicoes: { titulo: "Medições", chave: "medicoesDaObra", colunas: colunasDasMedicoes },
    limpezas: { titulo: "Controle de limpeza", chave: "limpezasRegistradas", colunas: colunasDasLimpezas, filtroExtra: limpezaPassaNoFiltroDeMesEAno },
    cronogramaObra: { titulo: "Cronograma da obra", chave: "etapasDoCronograma", colunas: colunasDoCronograma },
    concretagensObra: { titulo: "Rastreio de concretagem", chave: "concretagensRegistradas", colunas: colunasDaConcretagem },
    solicitacoesCompra: { titulo: "Solicitações de compra", chave: "solicitacoesDeCompra", colunas: colunasDasSolicitacoesDeCompra },
    rdosObra: { titulo: "RDOs registrados", chave: "relatoriosDiariosDaObra", colunas: colunasDoRdo }
  };
  if (tabela == "chuvasObra" || tabela == "fotosObra") {
    var registrosCalculados = tabela == "chuvasObra"
      ? mesesDeChuvaDaObra() : fotosDaObra();
    var colunasCalculadas = tabela == "chuvasObra"
      ? colunasDaChuva() : colunasDasFotos();
    return { titulo: tabela == "chuvasObra" ? "Chuva por mês" : "Lista de fotos",
      colunas: colunasCalculadas,
      linhas: filtrarEOrdenarLinhas(tabela,
        registrosCalculados.map(function (registro, posicao) {
          return { registro: registro, posicao: posicao };
        }), colunasCalculadas) };
  }
  if (tabelasDaSeguranca[tabela]) {
    var definicao = tabelasDaSeguranca[tabela];
    var colunasDaSeguranca = definicao.colunas();
    var linhasDaSeguranca = filtrarEOrdenarLinhas(tabela,
      carregarRegistrosDaSeguranca(definicao.chave).map(function (registro, posicao) {
        return { registro: registro, posicao: posicao };
      }).filter(function (linha) {
        return (!definicao.tipoDoLancamento ||
          linha.registro.tipo == definicao.tipoDoLancamento) &&
          (!definicao.filtroExtra || definicao.filtroExtra(linha.registro));
      }), colunasDaSeguranca);
    return { titulo: definicao.titulo, colunas: colunasDaSeguranca, linhas: linhasDaSeguranca };
  }
  var colunasEstoque = colunasDoEstoque();
  return {
    titulo: "Estoque",
    colunas: colunasEstoque,
    linhas: filtrarEOrdenarLinhas("estoque",
      itensComMovimentacao(carregarItens()), colunasEstoque)
  };
}

// Exporta para Excel de verdade: arquivo .xlsx montado na hora
function exportarParaExcel(tabela) {
  var dados = dadosDaTabela(tabela);
  var linhas = [dados.colunas.map(function (coluna) { return coluna.nome; })];
  dados.linhas.forEach(function (linha) {
    linhas.push(dados.colunas.map(function (coluna) {
      var numero = coluna.valorDaOrdenacao(linha);
      if (typeof numero == "number" && coluna.valorDoFiltro(linha) !== "" &&
          !/^(codigo|matricula|ca)$|^numero/.test(coluna.campo)) return numero;
      // Código é texto, para o Excel não comer os zeros da frente
      return coluna.campo == "codigo" || coluna.campo == "notaFiscal" || coluna.campo == "matricula" || coluna.campo == "ca" || coluna.campo == "documento" || coluna.campo == "numeroDoRecibo" || coluna.campo == "numeroDaMedicao" || coluna.campo == "numeroDaSolicitacao" || coluna.campo == "numeroNoSistema" || coluna.campo == "numeroDaNotaFiscal" || coluna.campo == "numeroDoLacre" || coluna.campo == "indice"
        ? { texto: coluna.valorDoFiltro(linha) }
        : coluna.valorDoFiltro(linha);
    }));
  });
  var arquivo = montarArquivoExcel(dados.titulo, linhas);
  var ligacao = document.createElement("a");
  ligacao.href = URL.createObjectURL(arquivo);
  ligacao.download = tabela + ".xlsx";
  ligacao.click();
  URL.revokeObjectURL(ligacao.href);
}

// Monta um .xlsx: é um zip com os XML que o Excel espera
// Aceita uma planilha (nome e linhas) ou várias abas de uma vez
function montarArquivoExcel(nomeDaPlanilha, linhas) {
  var planilhas = Array.isArray(nomeDaPlanilha)
    ? nomeDaPlanilha
    : [{ nome: nomeDaPlanilha, linhas: linhas }];
  function escapar(texto) {
    return String(texto).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function letraDaColuna(indice) {
    var letra = "";
    indice++;
    while (indice > 0) {
      var resto = (indice - 1) % 26;
      letra = String.fromCharCode(65 + resto) + letra;
      indice = Math.floor((indice - 1) / 26);
    }
    return letra;
  }
  // XML de uma aba: número vira número, código marcado vira texto
  function xmlDaPlanilha(linhasDaPlanilha) {
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' +
      linhasDaPlanilha.map(function (linha, numeroDaLinha) {
        return '<row r="' + (numeroDaLinha + 1) + '">' +
          linha.map(function (celula, numeroDaColuna) {
            var referencia = letraDaColuna(numeroDaColuna) + (numeroDaLinha + 1);
            if (celula && typeof celula == "object") {
              return '<c r="' + referencia + '" t="inlineStr"><is><t>' +
                escapar(celula.texto) + "</t></is></c>";
            }
            if (typeof celula == "number" && isFinite(celula)) {
              return '<c r="' + referencia + '"><v>' + celula + "</v></c>";
            }
            var numero = Number(String(celula).replace(".", "").replace(",", "."));
            if (celula !== "" && !isNaN(numero) && /^[\d.,-]+$/.test(String(celula))) {
              return '<c r="' + referencia + '"><v>' + numero + "</v></c>";
            }
            return '<c r="' + referencia + '" t="inlineStr"><is><t>' +
              escapar(celula) + "</t></is></c>";
          }).join("") + "</row>";
      }).join("") + "</sheetData></worksheet>";
  }

  var tiposDeConteudo = planilhas.map(function (planilha, posicao) {
    return '<Override PartName="/xl/worksheets/sheet' + (posicao + 1) + '.xml" ' +
      'ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>';
  }).join("");
  var abasDoLivro = planilhas.map(function (planilha, posicao) {
    return '<sheet name="' + escapar(planilha.nome).slice(0, 31) +
      '" sheetId="' + (posicao + 1) + '" r:id="rId' + (posicao + 1) + '"/>';
  }).join("");
  var ligacoesDoLivro = planilhas.map(function (planilha, posicao) {
    return '<Relationship Id="rId' + (posicao + 1) + '" ' +
      'Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" ' +
      'Target="worksheets/sheet' + (posicao + 1) + '.xml"/>';
  }).join("");

  var arquivos = [
    { nome: "[Content_Types].xml", conteudo:
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      tiposDeConteudo +
      "</Types>" },
    { nome: "_rels/.rels", conteudo:
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
      "</Relationships>" },
    { nome: "xl/workbook.xml", conteudo:
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      "<sheets>" + abasDoLivro + "</sheets></workbook>" },
    { nome: "xl/_rels/workbook.xml.rels", conteudo:
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      ligacoesDoLivro +
      "</Relationships>" }
  ];
  planilhas.forEach(function (planilha, posicao) {
    arquivos.push({
      nome: "xl/worksheets/sheet" + (posicao + 1) + ".xml",
      conteudo: xmlDaPlanilha(planilha.linhas)
    });
  });
  return new Blob([montarZip(arquivos)],
    { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

// Zip simples, sem compressão, suficiente para o .xlsx
function montarZip(arquivos) {
  var codificador = new TextEncoder();
  var partes = [];
  var diretorio = [];
  var posicao = 0;
  arquivos.forEach(function (arquivo) {
    var nome = codificador.encode(arquivo.nome);
    var dados = codificador.encode(arquivo.conteudo);
    var crc = calcularCrc32(dados);
    var cabecalho = new DataView(new ArrayBuffer(30));
    cabecalho.setUint32(0, 0x04034b50, true);
    cabecalho.setUint16(4, 20, true);
    cabecalho.setUint32(14, crc, true);
    cabecalho.setUint32(18, dados.length, true);
    cabecalho.setUint32(22, dados.length, true);
    cabecalho.setUint16(26, nome.length, true);
    partes.push(new Uint8Array(cabecalho.buffer), nome, dados);

    var registro = new DataView(new ArrayBuffer(46));
    registro.setUint32(0, 0x02014b50, true);
    registro.setUint16(4, 20, true);
    registro.setUint16(6, 20, true);
    registro.setUint32(16, crc, true);
    registro.setUint32(20, dados.length, true);
    registro.setUint32(24, dados.length, true);
    registro.setUint16(28, nome.length, true);
    registro.setUint32(42, posicao, true);
    diretorio.push(new Uint8Array(registro.buffer), nome);
    posicao += 30 + nome.length + dados.length;
  });
  var tamanhoDoDiretorio = diretorio.reduce(function (total, parte) {
    return total + parte.length;
  }, 0);
  var fim = new DataView(new ArrayBuffer(22));
  fim.setUint32(0, 0x06054b50, true);
  fim.setUint16(8, arquivos.length, true);
  fim.setUint16(10, arquivos.length, true);
  fim.setUint32(12, tamanhoDoDiretorio, true);
  fim.setUint32(16, posicao, true);
  return new Blob(partes.concat(diretorio, [new Uint8Array(fim.buffer)]));
}

function calcularCrc32(dados) {
  var crc = 0xFFFFFFFF;
  for (var i = 0; i < dados.length; i++) {
    crc ^= dados[i];
    for (var j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (0xEDB88320 & -(crc & 1));
    }
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

// Exporta para PDF: abre a tabela numa janela de impressão
// Maior palavra do título e dos valores; palavra nunca quebra no meio
function maiorPalavraDaColunaNoPdf(coluna, linhas) {
  var textos = [coluna.nome].concat(linhas.map(function (linha) {
    return resumirTextoDoPdf(coluna.valorDoFiltro(linha));
  }));
  return textos.reduce(function (maior, texto) {
    return String(texto || "").split(/[\s;,.()\/]+/).reduce(
      function (maiorDaPalavra, palavra) {
        // Letra maiúscula é mais larga e pede mais espaço
        var larguraDaPalavra = palavra.split("").reduce(
          function (soma, letra) {
            return soma + (letra == letra.toUpperCase() &&
              letra != letra.toLowerCase() ? 1.3 : 1);
          }, 0);
        return Math.max(maiorDaPalavra, larguraDaPalavra);
      }, maior);
  }, 0);
}

// Larguras do PDF em %: mínimo legível garantido, resto para texto longo
function largurasDasColunasNoPdf(colunas, linhas) {
  // Na fonte de 8px, cada letra ocupa cerca de 0,5% da largura útil
  var percentualPorLetra = 0.49;
  var medidas = colunas.map(function (coluna) {
    var maiorTexto = linhas.reduce(function (maior, linha) {
      return Math.max(maior,
        String(coluna.valorDoFiltro(linha) || "").length);
    }, coluna.nome.length);
    var maiorPalavra = maiorPalavraDaColunaNoPdf(coluna, linhas);
    var ehData = linhas.some(function (linha) {
      return /^\d{2}\/\d{2}\/\d{4}$/.test(
        String(coluna.valorDoFiltro(linha) || "").trim());
    });
    // Data, matrícula e número cabem inteiros; título quebra só entre palavras
    var letrasMinimas = Math.max(maiorPalavra, ehData ? 10 : 0) + 2;
    var minima = letrasMinimas * percentualPorLetra;
    var ehTextoLongo = maiorTexto > 45;
    var desejada = ehTextoLongo ? 9
      : Math.min(Math.max((maiorTexto + 2) * percentualPorLetra, minima), 12);
    return { minima: minima, desejada: Math.max(desejada, minima),
      ehTextoLongo: ehTextoLongo, largura: minima };
  });
  var somaMinima = medidas.reduce(function (soma, medida) {
    return soma + medida.minima;
  }, 0);
  // Se nem os mínimos couberem, encolhe tudo na mesma proporção
  if (somaMinima > 100) {
    return medidas.map(function (medida) {
      return medida.minima / somaMinima * 100;
    });
  }
  var sobra = 100 - somaMinima;
  // A sobra dá respiro às colunas curtas e depois vai para texto longo
  [false, true].forEach(function (somenteLongas) {
    medidas.forEach(function (medida) {
      if (medida.ehTextoLongo != somenteLongas || sobra <= 0) return;
      var ganho = Math.min(medida.desejada - medida.largura, sobra);
      medida.largura += ganho;
      sobra -= ganho;
    });
  });
  // Sobrou espaço: todas crescem na proporção do desejado
  if (sobra > 0) {
    var somaDesejada = medidas.reduce(function (soma, medida) {
      return soma + medida.desejada;
    }, 0);
    medidas.forEach(function (medida) {
      medida.largura += sobra * medida.desejada / somaDesejada;
    });
  }
  return medidas.map(function (medida) { return medida.largura; });
}

// Texto longo resumido no PDF da tabela; completo no Excel e no documento
function resumirTextoDoPdf(texto) {
  texto = String(texto || "");
  return texto.length > 110 ? texto.slice(0, 107) + "…" : texto;
}

function exportarParaPdf(tabela) {
  var dados = dadosDaTabela(tabela);
  var larguras = largurasDasColunasNoPdf(dados.colunas, dados.linhas);
  var html = "<html><head><title>" + dados.titulo + "</title><style>" +
    "@page{size:A4 landscape;margin:6mm}" +
    "body{font-family:Arial,sans-serif;margin:0}h1{font-size:18px}" +
    "table{width:100%;border-collapse:collapse;font-size:8px;table-layout:fixed}" +
    "th,td{border:1px solid #999;padding:3px 4px;text-align:center;vertical-align:middle;" +
    "overflow-wrap:normal;word-break:normal;hyphens:none;vertical-align:top}" +
    "th{background:#eee}.sem-quebra{white-space:nowrap}</style></head><body><h1>" + dados.titulo +
    "</h1><table><colgroup>" +
    larguras.map(function (largura) {
      return '<col style="width:' + largura.toFixed(2) + '%">';
    }).join("") +
    "</colgroup><thead><tr>" +
    dados.colunas.map(function (coluna) { return "<th>" + coluna.nome + "</th>"; }).join("") +
    "</tr></thead><tbody>" +
    dados.linhas.map(function (linha) {
      return "<tr>" + dados.colunas.map(function (coluna) {
        var valor = resumirTextoDoPdf(coluna.valorDoFiltro(linha));
        // Data e código curto nunca quebram no meio
        var semQuebra = /^\d{2}\/\d{2}\/\d{4}$/.test(String(valor).trim()) ||
          /^\d+$/.test(String(valor).trim());
        return '<td' + (semQuebra ? ' class="sem-quebra"' : "") + ">" +
          escaparTexto(valor) + "</td>";
      }).join("") + "</tr>";
    }).join("") +
    "</tbody></table></body></html>";
  var janela = window.open("", "_blank");
  janela.document.write(html);
  janela.document.close();
  janela.print();
}

// Módulos apagados pelo X ficam guardados no aparelho
function modulosApagados() {
  return lerJSONSeguro(localStorage.getItem("modulosApagados"), [], "modulosApagados");
}

function moduloEstaApagado(telaDoModulo) {
  return modulosApagados().indexOf(telaDoModulo) != -1;
}

// Apaga o bloco do módulo, depois da confirmação
function apagarModulo(telaDoModulo, nomeDoModulo) {
  if (!confirm("Apagar o módulo " + nomeDoModulo + "?")) return;
  var apagados = modulosApagados();
  apagados.push(telaDoModulo);
  localStorage.setItem("modulosApagados", JSON.stringify(apagados));
  desenharTela();
}

// Traz de volta os módulos apagados da disciplina
function restaurarModulos(telaDaArea) {
  var area = areas.filter(function (item) { return item.tela == telaDaArea; })[0];
  var telasDaArea = modulosDaArea(area).map(function (modulo) { return modulo.tela; });
  var restantes = modulosApagados().filter(function (telaDoModulo) {
    return telasDaArea.indexOf(telaDoModulo) == -1;
  });
  localStorage.setItem("modulosApagados", JSON.stringify(restantes));
  desenharTela();
}

// Módulos criados pelo Saga, guardados no aparelho por disciplina
function modulosPersonalizados() {
  return lerJSONSeguro(localStorage.getItem("modulosPersonalizados"), [], "modulosPersonalizados");
}

// Módulos da disciplina: os de fábrica mais os criados pelo Saga
function modulosDaArea(area) {
  return area.modulos.concat(modulosPersonalizados().filter(function (modulo) {
    return modulo.area == area.tela;
  }));
}

// Adiciona uma nova opção de módulo na disciplina
function adicionarModulo(telaDaArea) {
  var nome = prompt("Nome do novo módulo:");
  if (!nome) return;
  var descricao = prompt("Descrição curta do módulo:") || "";
  var personalizados = modulosPersonalizados();
  personalizados.push({
    area: telaDaArea,
    tela: "modulo-" + Date.now(),
    nome: nome.trim(),
    icone: "▦",
    descricao: descricao.trim()
  });
  localStorage.setItem("modulosPersonalizados", JSON.stringify(personalizados));
  desenharTela();
}

// Obras cadastradas por quem usa o sistema, guardadas no aparelho
function carregarObras() {
  return lerJSONSeguro(localStorage.getItem("obrasCadastradas"), [], "obrasCadastradas");
}

function salvarObras(obras) {
  localStorage.setItem("obrasCadastradas", JSON.stringify(obras));
}

// Adiciona uma obra na lista suspensa de origem e destino
function adicionarObra() {
  var nome = document.getElementById("campo-obra-de-destino").value.trim() ||
    document.getElementById("campo-obra-de-origem").value.trim() ||
    prompt("Nome da obra:");
  if (!nome) return;
  nome = nome.trim();
  var obras = carregarObras();
  if (obras.some(function (obra) { return obra.toLowerCase() == nome.toLowerCase(); })) {
    alert("Essa obra já está na lista."); return;
  }
  obras.push(nome);
  salvarObras(obras);
  redesenharMantendoFormulario();
  alert("Obra " + nome + " entrou na lista.");
}

// Remove uma obra da lista suspensa, perguntando qual
function removerObra() {
  var obras = carregarObras();
  if (obras.length == 0) { alert("Nenhuma obra cadastrada ainda."); return; }
  var nomeDigitado = document.getElementById("campo-obra-de-destino").value.trim() ||
    document.getElementById("campo-obra-de-origem").value.trim();
  var nome = obras.indexOf(nomeDigitado) != -1 ? nomeDigitado :
    prompt("Qual obra quer remover?\n" + obras.join("\n"), nomeDigitado);
  if (!nome) return;
  nome = nome.trim();
  if (obras.indexOf(nome) == -1) { alert("Essa obra não está na lista."); return; }
  if (!confirm("Remover " + nome + " da lista de obras?")) return;
  salvarObras(carregarObras().filter(function (obra) { return obra != nome; }));
  redesenharMantendoFormulario();
}

// Pares obra e cidade salvos nos registros, o mais recente vale
function correspondenciasDeObraECidade() {
  var correspondencias = [];
  function juntar(obra, cidade) {
    obra = String(obra || "").trim();
    cidade = String(cidade || "").trim();
    if (!obra || !cidade) return;
    var existente = correspondencias.filter(function (item) {
      return normalizarTextoDoColaborador(item.obra) ==
        normalizarTextoDoColaborador(obra);
    })[0];
    if (existente) { existente.obra = obra; existente.cidade = cidade; }
    else correspondencias.push({ obra: obra, cidade: cidade });
  }
  carregarRegistrosDaAdministracao("limpezasRegistradas").forEach(function (limpeza) {
    juntar(limpeza.obra, limpeza.cidade);
  });
  carregarRegistrosDaAdministracao("recibosEmitidos").forEach(function (recibo) {
    juntar(recibo.obra, recibo.cidade);
  });
  return correspondencias;
}

// Cidade conhecida de uma obra, pelo nome único dela
function cidadeConhecidaDaObra(obra) {
  var procurada = normalizarTextoDoColaborador(obra);
  var achada = correspondenciasDeObraECidade().filter(function (item) {
    return normalizarTextoDoColaborador(item.obra) == procurada;
  })[0];
  return achada ? achada.cidade : "";
}

// Obras conhecidas de uma cidade
function obrasConhecidasDaCidade(cidade) {
  var procurada = normalizarTextoDoColaborador(cidade);
  return correspondenciasDeObraECidade().filter(function (item) {
    return normalizarTextoDoColaborador(item.cidade) == procurada;
  }).map(function (item) { return item.obra; });
}

// Preenche o campo parceiro só se estiver vazio ou veio do PROCX
function preencherPeloProcxDeObraECidade(campo, valor) {
  if (!campo || !valor) return false;
  var atual = campo.value.trim();
  var veioDoProcx = campo.dataset &&
    campo.dataset.preenchidoPeloProcx == atual && atual;
  if (atual && !veioDoProcx) return false;
  campo.value = valor;
  if (campo.dataset) campo.dataset.preenchidoPeloProcx = valor;
  return true;
}

// Obra escolhida ou digitada por inteiro traz a cidade dela
function preencherCidadePelaObra(idDoCampoDaObra, idDoCampoDaCidade) {
  var campoDaObra = document.getElementById(idDoCampoDaObra);
  var campoDaCidade = document.getElementById(idDoCampoDaCidade);
  if (!campoDaObra || !campoDaCidade) return;
  preencherPeloProcxDeObraECidade(campoDaCidade,
    cidadeConhecidaDaObra(campoDaObra.value));
}

// Cidade conhecida traz a obra, se a cidade tiver uma obra só;
// com várias, abre as sugestões da obra só com as daquela cidade
function preencherObraPelaCidade(idDoCampoDaCidade, idDoCampoDaObra, mostrarObras) {
  var campoDaCidade = document.getElementById(idDoCampoDaCidade);
  var campoDaObra = document.getElementById(idDoCampoDaObra);
  if (!campoDaCidade || !campoDaObra) return;
  var obras = obrasConhecidasDaCidade(campoDaCidade.value);
  if (obras.length == 1) {
    preencherPeloProcxDeObraECidade(campoDaObra, obras[0]);
  } else if (obras.length > 1 && mostrarObras && !campoDaObra.value.trim()) {
    mostrarSugestoesDeObra(idDoCampoDaObra, idDoCampoDaCidade);
  }
}

// Sugestões de obras: vazio mostra todas, digitando filtra pelo começo;
// com cidade conhecida preenchida, só as obras daquela cidade
function mostrarSugestoesDeObra(idDoCampo, idDoCampoDaCidade) {
  var campo = document.getElementById(idDoCampo);
  var lista = document.getElementById(idDoCampo + "-sugestoes");
  if (!campo || !lista) return;
  var obras = carregarObras();
  correspondenciasDeObraECidade().forEach(function (item) {
    if (!obras.some(function (obra) {
      return normalizarTextoDoColaborador(obra) ==
        normalizarTextoDoColaborador(item.obra);
    })) obras.push(item.obra);
  });
  var campoDaCidade = idDoCampoDaCidade &&
    document.getElementById(idDoCampoDaCidade);
  if (campoDaCidade && campoDaCidade.value.trim()) {
    var obrasDaCidade = obrasConhecidasDaCidade(campoDaCidade.value);
    if (obrasDaCidade.length) obras = obrasDaCidade;
  }
  if (obras.length == 0) {
    lista.innerHTML = '<div class="aviso-da-lista-de-obras">Nenhuma obra cadastrada ainda — ' +
      'digite o nome e use + Adicionar obra</div>';
    lista.classList.remove("escondido");
    return;
  }
  var texto = normalizarTextoDoColaborador(campo.value);
  var sugestoes = texto ? obras.filter(function (obra) {
    return normalizarTextoDoColaborador(obra).startsWith(texto);
  }) : obras;
  if (sugestoes.length == 0) {
    lista.innerHTML = "";
    lista.classList.add("escondido");
    return;
  }
  lista.innerHTML = sugestoes.map(function (obra) {
    var cidade = cidadeConhecidaDaObra(obra);
    return '<button type="button" onmousedown="event.preventDefault(); ' +
      "escolherSugestaoDeObra('" + idDoCampo + "', '" +
      encodeURIComponent(obra).replace(/'/g, "%27") + "', '" +
      (idDoCampoDaCidade || "") + '\')">' +
      escaparTexto(obra) + (cidade ? " — " + escaparTexto(cidade) : "") +
      "</button>";
  }).join("");
  lista.classList.remove("escondido");
}

// Fecha a lista de sugestões de obras
function fecharSugestoesDeObra(idDoCampo) {
  var lista = document.getElementById(idDoCampo + "-sugestoes");
  if (lista) lista.classList.add("escondido");
}

// Clicar na sugestão preenche o campo da obra e fecha a lista
function escolherSugestaoDeObra(idDoCampo, obra, idDoCampoDaCidade) {
  var campo = document.getElementById(idDoCampo);
  campo.value = decodeURIComponent(obra);
  if (campo.dataset) campo.dataset.preenchidoPeloProcx = "";
  fecharSugestoesDeObra(idDoCampo);
  if (idDoCampoDaCidade) preencherCidadePelaObra(idDoCampo, idDoCampoDaCidade);
}

// Campo da obra com lista suspensa própria das obras cadastradas
function campoDaObra(idDoCampo, rotulo, textoDeExemplo, classeDoCampo, idDoCampoDaCidade) {
  var cidade = idDoCampoDaCidade || "";
  return '<label class="' + (classeDoCampo || "campo-de-dois") +
    ' campo-da-obra">' + rotulo +
    '<input id="' + idDoCampo + '" autocomplete="off" placeholder="' + textoDeExemplo + '"' +
    ' onfocus="mostrarSugestoesDeObra(\'' + idDoCampo + "', '" + cidade + '\')"' +
    ' oninput="mostrarSugestoesDeObra(\'' + idDoCampo + "', '" + cidade + '\')' +
    (cidade ? '; preencherCidadePelaObra(\'' + idDoCampo + "', '" + cidade + '\')' : "") + '"' +
    ' onblur="fecharSugestoesDeObra(\'' + idDoCampo + '\')">' +
    '<div id="' + idDoCampo + '-sugestoes" class="lista-de-sugestoes escondido"></div></label>';
}

// Tela de transferência: mesmo desenho da saída, para outra obra
// ===== Almoxarifado/Transferência =====
function desenharTelaDeTransferencia() {
  var itens = carregarItens();
  var opcoesDeMaterial = itens.map(function (item, posicao) {
    return '<option value="' + posicao + '">' + item.descricao +
      " — " + item.tipo + " — " + item.unidade + "</option>";
  }).join("");
  var html = "<h1>Transferência de material</h1>";
  if (itens.length == 0) {
    return html + '<div class="estado-vazio">Nenhum material no estoque ainda.<br>Cadastre pela tela de Entrada primeiro.</div>';
  }
  html += '<div class="formulario-de-entrada">' +
    '<label class="campo-descricao">Descrição<select id="campo-material-da-transferencia" onchange="mostrarCodigoDaTransferencia()">' +
    opcoesDeMaterial + "</select></label>" +
    '<button class="botao-registrar" onclick="registrarTransferencia()">Registrar transferência</button>' +
    campoDaObra("campo-obra-de-origem", "Obra de origem", "De onde está saindo") +
    campoDaObra("campo-obra-de-destino", "Obra de destino", "Para qual obra vai") +
    '<button class="botao-oval" onclick="adicionarObra()">＋ Adicionar obra</button>' +
    '<button class="botao-oval" onclick="removerObra()">－ Remover obra</button>' +
    '<label class="campo-de-dois">Quantidade transferida<input id="campo-quantidade-da-transferencia" type="number" min="0" step="any" value="1"></label>' +
    '<label class="campo-de-dois">Código do produto<input id="campo-codigo-da-transferencia" placeholder="Digite o código" onchange="buscarMaterialDaTransferenciaPeloCodigo()"></label>' +
    '<label class="campo-de-dois">Responsável<input id="campo-responsavel" placeholder="Quem autorizou a transferência"></label>' +
    "</div>" +
    "<p>A transferência baixa do estoque e fica registrada para a obra de destino.</p>" +
    desenharTabelaDeTransferencias();
  setTimeout(mostrarCodigoDaTransferencia, 0);
  return html;
}

// Mostra o código do material escolhido na lista
function mostrarCodigoDaTransferencia() {
  var campo = document.getElementById("campo-material-da-transferencia");
  if (!campo) return;
  var item = carregarItens()[parseInt(campo.value)];
  document.getElementById("campo-codigo-da-transferencia").value = item ? item.codigo || "" : "";
}

// Digitar o código encontra o produto certo, mesmo com descrição repetida
function buscarMaterialDaTransferenciaPeloCodigo() {
  var codigo = document.getElementById("campo-codigo-da-transferencia").value.trim();
  var posicao = carregarItens().findIndex(function (item) { return item.codigo == codigo; });
  if (posicao == -1) {
    alert("Nenhum produto com o código " + codigo + ".");
    mostrarCodigoDaTransferencia();
    return;
  }
  document.getElementById("campo-material-da-transferencia").value = posicao;
}

// Registra a transferência, avisando se passar do saldo
function registrarTransferencia() {
  var posicaoDoItem = parseInt(document.getElementById("campo-material-da-transferencia").value);
  var quantidade = parseFloat(document.getElementById("campo-quantidade-da-transferencia").value) || 0;
  var obraDeOrigem = document.getElementById("campo-obra-de-origem").value.trim();
  var obraDeDestino = document.getElementById("campo-obra-de-destino").value.trim();
  var responsavel = document.getElementById("campo-responsavel").value.trim();
  if (!obraDeDestino) {
    alert("Informe a obra de destino.");
    return;
  }
  if (quantidade <= 0) {
    alert("Informe uma quantidade maior que zero.");
    return;
  }
  var itens = carregarItens();
  var item = itens[posicaoDoItem];
  if (quantidade > saldoDoItem(item)) {
    alert("Quantidade maior que o saldo: só há " + saldoDoItem(item) + " " + item.unidade + " de " + item.descricao + ".");
    return;
  }
  item.saida += quantidade;
  salvarItens(itens);
  var linhaDaEntrada = buscarNaTabelaDeEntradas(item.codigo);
  registrarMovimento("transferencia", item.descricao, quantidade, responsavel,
    linhaDaEntrada ? linhaDaEntrada.unidade : item.unidade,
    linhaDaEntrada ? linhaDaEntrada.valorUnitario : item.valorUnitario,
    linhaDaEntrada ? linhaDaEntrada.tipoDoMaterial : item.tipo,
    item.codigo, obraDeDestino, responsavel, obraDeOrigem);
  desenharTela();
}

// Planilha das transferências registradas, editável e com seleção para apagar
function desenharTabelaDeTransferencias() {
  var linhasBase = carregarMovimentos()
    .map(function (movimento, posicao) { return { movimento: movimento, posicao: posicao }; })
    .filter(function (registro) { return registro.movimento.tipo == "transferencia"; });
  var colunas = colunasDasTransferencias();
  var transferencias = filtrarEOrdenarLinhas("transferencias", linhasBase, colunas);
  var html = '<div class="acoes-da-tabela"><h2>Transferências registradas</h2>' +
    '<div class="grupo-de-acoes">' + botoesDeExportar("transferencias") +
    '<button class="botao-apagar" onclick="apagarTransferenciasSelecionadas()">Apagar selecionadas</button></div></div>';
  if (linhasBase.length == 0) {
    return html + '<div class="estado-vazio">Nenhuma transferência registrada ainda.</div>';
  }
  html += '<div class="rolagem-da-tabela"><table class="tabela-de-estoque">' +
    desenharColunasDaTabela("transferencias", colunas, true) +
    desenharCabecalhoDaTabela("transferencias", colunas, linhasBase, true, true) + "<tbody>";
  if (transferencias.length == 0) {
    html += '<tr><td colspan="' + (colunas.length + 1) + '">Nenhuma transferência passa nesse filtro.</td></tr>';
  }
  transferencias.forEach(function (registro) {
    var transferencia = registro.movimento;
    var posicao = registro.posicao;
    var data = new Date(transferencia.dataEHora).toLocaleDateString("pt-BR");
    html += '<tr><td><input type="checkbox" class="transferencia-selecionada" value="' + posicao + '"></td>' +
      "<td>" + escaparTexto(transferencia.descricao) + "</td><td>" + (transferencia.tipoDoMaterial || "") + "</td>" +
      "<td>" + (transferencia.codigo || "") + "</td><td>" + (transferencia.unidade || "") + "</td>" +
      '<td><input type="number" min="0" step="any" value="' + transferencia.quantidade +
      '" data-posicao="' + posicao + '" data-campo="quantidade" onchange="editarTransferencia(this)"></td>' +
      '<td class="valor-a-esquerda">' + formatarDinheiro(transferencia.quantidade * valorUnitarioPeloCodigo(transferencia)) + "</td>" +
      '<td><input value="' + String(transferencia.obraDeOrigem || "").replace(/"/g, "&quot;") +
      '" data-posicao="' + posicao + '" data-campo="obraDeOrigem" onchange="editarTransferencia(this)"></td>' +
      '<td><input value="' + String(transferencia.obraDeDestino || "").replace(/"/g, "&quot;") +
      '" data-posicao="' + posicao + '" data-campo="obraDeDestino" onchange="editarTransferencia(this)"></td>' +
      '<td><input value="' + String(transferencia.responsavel || "").replace(/"/g, "&quot;") +
      '" data-posicao="' + posicao + '" data-campo="responsavel" onchange="editarTransferencia(this)"></td>' +
      "<td>" + data + "</td></tr>";
  });
  return html + "</tbody></table></div>";
}

// Item de um movimento, pelo código quando houver
function itemDoMovimento(itens, movimento) {
  return itens.filter(function (item) {
    return movimento.codigo ? item.codigo == movimento.codigo
      : item.descricao.toLowerCase() == movimento.descricao.toLowerCase();
  })[0];
}

// Editar a transferência corrige o saldo no estoque
function editarTransferencia(campoEditado) {
  var posicao = parseInt(campoEditado.dataset.posicao);
  var movimentos = carregarMovimentos();
  var transferencia = movimentos[posicao];
  var itens = carregarItens();
  var item = itemDoMovimento(itens, transferencia);
  if (campoEditado.dataset.campo == "quantidade") {
    var novaQuantidade = parseFloat(campoEditado.value) || 0;
    if (item) item.saida += novaQuantidade - transferencia.quantidade;
    transferencia.quantidade = novaQuantidade;
  } else {
    transferencia[campoEditado.dataset.campo] = campoEditado.value.trim();
  }
  localStorage.setItem("movimentosDoEstoque", JSON.stringify(movimentos));
  salvarItens(itens);
  desenharTela();
}

// Apaga as transferências selecionadas e devolve a quantidade ao estoque
function apagarTransferenciasSelecionadas() {
  var selecionadas = Array.from(document.querySelectorAll(".transferencia-selecionada:checked"))
    .map(function (caixa) { return parseInt(caixa.value); });
  if (selecionadas.length == 0) {
    alert("Selecione pelo menos uma linha para apagar.");
    return;
  }
  if (!confirm(selecionadas.length == 1 ? "Apagar uma transferência?" : "Apagar " + selecionadas.length + " transferências?")) return;
  var movimentos = carregarMovimentos();
  var itens = carregarItens();
  selecionadas.forEach(function (posicao) {
    var transferencia = movimentos[posicao];
    var item = itemDoMovimento(itens, transferencia);
    if (item) item.saida -= transferencia.quantidade;
  });
  movimentos = movimentos.filter(function (movimento, posicao) {
    return selecionadas.indexOf(posicao) == -1;
  });
  localStorage.setItem("movimentosDoEstoque", JSON.stringify(movimentos));
  salvarItens(itens);
  desenharTela();
}

// Entregas de ferramentas ficam salvas no aparelho, separadas dos movimentos
function carregarEntregasDeFerramentas() {
  return lerJSONSeguro(localStorage.getItem("entregasDeFerramentas"), [], "entregasDeFerramentas");
}

function salvarEntregasDeFerramentas(entregas) {
  localStorage.setItem("entregasDeFerramentas", JSON.stringify(entregas));
}

// Data guardada em texto vira data brasileira para mostrar na tela
function formatarData(dataEmTexto) {
  if (!dataEmTexto) return "";
  var data = dataEmTexto.length == 10
    ? new Date(dataEmTexto + "T12:00:00") : new Date(dataEmTexto);
  return data.toLocaleDateString("pt-BR");
}

// Colunas da tabela de ferramentas; o valor vem do PROCX, como o exibido
function colunasDasFerramentas() {
  return [
    { campo: "descricao", nome: "Descrição",
      valorDoFiltro: function (registro) { return registro.entrega.descricao; },
      valorDaOrdenacao: function (registro) { return registro.entrega.descricao; } },
    { campo: "codigo", nome: "Código",
      valorDoFiltro: function (registro) { return registro.entrega.codigo || ""; },
      valorDaOrdenacao: function (registro) { return registro.entrega.codigo || ""; } },
    { campo: "colaborador", nome: "Nome do colaborador",
      valorDoFiltro: function (registro) { return registro.entrega.colaborador || ""; },
      valorDaOrdenacao: function (registro) { return registro.entrega.colaborador || ""; } },
    { campo: "quantidade", nome: "Quantidade",
      valorDoFiltro: function (registro) { return String(registro.entrega.quantidade); },
      valorDaOrdenacao: function (registro) { return registro.entrega.quantidade; } },
    { campo: "valorUnitario", nome: "Valor unitário (" + simboloDaMoeda() + ")",
      valorDoFiltro: function (registro) {
        return formatarDinheiro(valorUnitarioPeloCodigo(registro.entrega));
      },
      valorDaOrdenacao: function (registro) {
        return valorUnitarioPeloCodigo(registro.entrega);
      } },
    { campo: "dataEntrega", nome: "Data da entrega",
      valorDoFiltro: function (registro) { return formatarData(registro.entrega.dataEntrega); },
      valorDaOrdenacao: function (registro) { return registro.entrega.dataEntrega || ""; } },
    { campo: "dataDevolucao", nome: "Data de devolução",
      valorDoFiltro: function (registro) { return formatarData(registro.entrega.dataDevolucao); },
      valorDaOrdenacao: function (registro) { return registro.entrega.dataDevolucao || ""; } },
    { campo: "situacao", nome: "Situação",
      valorDoFiltro: function (registro) {
        return registro.entrega.situacao == "devolvida" ? "Devolvida" : "Emprestada";
      },
      valorDaOrdenacao: function (registro) { return registro.entrega.situacao || ""; } }
  ];
}

// Tela de ferramentas: entrega com termo, no mesmo desenho da saída
// ===== Almoxarifado/Ferramentas =====
function desenharTelaDeFerramentas() {
  var itens = carregarItens();
  var ferramentas = itens
    .map(function (item, posicao) { return { item: item, posicao: posicao }; })
    .filter(function (registro) { return registro.item.tipo == "FERRAMENTA"; });
  var opcoes = ferramentas.length ? ferramentas
    : itens.map(function (item, posicao) { return { item: item, posicao: posicao }; });
  var opcoesDeFerramenta = opcoes.map(function (registro) {
    return '<option value="' + registro.posicao + '">' + registro.item.descricao +
      " — " + registro.item.tipo + " — " + registro.item.unidade + "</option>";
  }).join("");
  var html = "<h1>Entrega de ferramentas</h1>";
  if (itens.length == 0) {
    return html + '<div class="estado-vazio">Nenhuma ferramenta no estoque ainda.<br>Cadastre pela tela de Entrada primeiro.</div>';
  }
  html += '<div class="formulario-de-entrada">' +
    '<label class="campo-descricao">Descrição<select id="campo-ferramenta" onchange="mostrarCodigoDaFerramenta()">' +
    opcoesDeFerramenta + "</select></label>" +
    '<button class="botao-registrar" onclick="registrarEntregaDeFerramenta()">Registrar entrega</button>' +
    '<label class="campo-de-dois">Código<input id="campo-codigo-da-ferramenta" placeholder="Digite o código" onchange="buscarFerramentaPeloCodigo()"></label>' +
    '<label class="campo-de-dois">Nome do colaborador<input id="campo-colaborador-da-ferramenta" placeholder="Quem recebe a ferramenta"></label>' +
    '<label class="campo-de-dois">Quantidade<input id="campo-quantidade-da-ferramenta" type="number" min="0" step="any" value="1"></label>' +
    '<label class="campo-de-dois">Valor unitário<input id="campo-valor-unitario-da-ferramenta" readonly></label>' +
    '<label class="campo-de-dois">Data da entrega<input id="campo-data-da-entrega" type="date" value="' + dataDeHoje() + '"></label>' +
    '<label class="campo-de-dois">Data de devolução<input id="campo-data-de-devolucao" type="date"></label>' +
    "</div>" +
    "<p>A entrega baixa a ferramenta do estoque até a devolução.</p>" +
    desenharTabelaDeFerramentas();
  setTimeout(mostrarCodigoDaFerramenta, 0);
  return html;
}

// Data de hoje no formato do campo de data
function dataDeHoje() {
  var hoje = new Date();
  return hoje.getFullYear() + "-" + String(hoje.getMonth() + 1).padStart(2, "0") +
    "-" + String(hoje.getDate()).padStart(2, "0");
}

// Mostra código e valor unitário da ferramenta escolhida, pelo PROCX
function mostrarCodigoDaFerramenta() {
  var campo = document.getElementById("campo-ferramenta");
  if (!campo) return;
  var item = carregarItens()[parseInt(campo.value)];
  document.getElementById("campo-codigo-da-ferramenta").value = item ? item.codigo || "" : "";
  var linhaDaEntrada = item ? buscarNaTabelaDeEntradas(item.codigo) : null;
  document.getElementById("campo-valor-unitario-da-ferramenta").value = item
    ? formatarDinheiro(linhaDaEntrada ? linhaDaEntrada.valorUnitario : item.valorUnitario) : "";
}

// Digitar o código encontra a ferramenta certa na lista
function buscarFerramentaPeloCodigo() {
  var codigo = document.getElementById("campo-codigo-da-ferramenta").value.trim();
  var campo = document.getElementById("campo-ferramenta");
  var opcao = Array.from(campo.options).filter(function (opcaoAtual) {
    var item = carregarItens()[parseInt(opcaoAtual.value)];
    return item && item.codigo == codigo;
  })[0];
  if (!opcao) {
    alert("Nenhuma ferramenta com o código " + codigo + ".");
    mostrarCodigoDaFerramenta();
    return;
  }
  campo.value = opcao.value;
  mostrarCodigoDaFerramenta();
}

// Registra a entrega, avisando se passar do saldo
function registrarEntregaDeFerramenta() {
  var posicaoDoItem = parseInt(document.getElementById("campo-ferramenta").value);
  var quantidade = parseFloat(document.getElementById("campo-quantidade-da-ferramenta").value) || 0;
  var colaborador = document.getElementById("campo-colaborador-da-ferramenta").value.trim();
  var dataEntrega = document.getElementById("campo-data-da-entrega").value || dataDeHoje();
  var dataDevolucao = document.getElementById("campo-data-de-devolucao").value;
  if (!colaborador) {
    alert("Informe o colaborador que recebe a ferramenta.");
    return;
  }
  if (quantidade <= 0) {
    alert("Informe uma quantidade maior que zero.");
    return;
  }
  var itens = carregarItens();
  var item = itens[posicaoDoItem];
  if (quantidade > saldoDoItem(item)) {
    alert("Quantidade maior que o saldo: só há " + saldoDoItem(item) + " " + item.unidade + " de " + item.descricao + ".");
    return;
  }
  item.saida += quantidade;
  salvarItens(itens);
  var linhaDaEntrada = buscarNaTabelaDeEntradas(item.codigo);
  var entregas = carregarEntregasDeFerramentas();
  var novaEntrega = {
    descricao: item.descricao,
    codigo: item.codigo || "",
    tipoDoMaterial: linhaDaEntrada ? linhaDaEntrada.tipoDoMaterial : item.tipo,
    unidade: linhaDaEntrada ? linhaDaEntrada.unidade : item.unidade,
    quantidade: quantidade,
    valorUnitario: linhaDaEntrada ? linhaDaEntrada.valorUnitario : item.valorUnitario,
    colaborador: colaborador,
    dataEntrega: dataEntrega,
    situacao: dataDevolucao ? "devolvida" : "emprestada",
    dataDevolucao: dataDevolucao || "",
    identificadorDoLancamento: novoIdentificadorDoLancamento(),
    origemDoLancamento: "ferramentas"
  };
  entregas.push(novaEntrega);
  salvarEntregasDeFerramentas(entregas);
  if (!dataDevolucao) {
    criarSaidaEspelhada(novaEntrega,
      novaEntrega.identificadorDoLancamento, "ferramentas");
  }
  desenharTela();
}

// Planilha das entregas de ferramentas, editável e com seleção para apagar
function desenharTabelaDeFerramentas() {
  var linhasBase = carregarEntregasDeFerramentas()
    .map(function (entrega, posicao) { return { entrega: entrega, posicao: posicao }; });
  var colunas = colunasDasFerramentas();
  var entregas = filtrarEOrdenarLinhas("ferramentas", linhasBase, colunas);
  var html = '<div class="acoes-da-tabela"><h2>Entregas de ferramentas</h2>' +
    '<div class="grupo-de-acoes">' +
    '<button id="botao-gerar-termo" class="botao-exportar escondido" onclick="gerarTermoDasSelecionadas()">Gerar termo</button>' +
    '<button class="botao-exportar" onclick="gerarPlanilhaEmBranco()">Planilha em branco (PDF)</button>' +
    botoesDeExportar("ferramentas") +
    '<button class="botao-apagar" onclick="apagarEntregasSelecionadas()">Apagar selecionadas</button></div></div>';
  if (linhasBase.length == 0) {
    return html + '<div class="estado-vazio">Nenhuma entrega de ferramenta registrada ainda.</div>';
  }
  html += '<div class="rolagem-da-tabela"><table class="tabela-de-estoque">' +
    desenharColunasDaTabela("ferramentas", colunas, true).replace("</colgroup>", '<col style="width:150px"></colgroup>') +
    desenharCabecalhoDaTabela("ferramentas", colunas, linhasBase, true, true)
      .replace("</tr></thead>", "<th>Ações</th></tr></thead>") + "<tbody>";
  if (entregas.length == 0) {
    html += '<tr><td colspan="' + (colunas.length + 2) + '">Nenhuma entrega passa nesse filtro.</td></tr>';
  }
  entregas.forEach(function (registro) {
    var entrega = registro.entrega;
    var posicao = registro.posicao;
    var emprestada = entrega.situacao != "devolvida";
    html += '<tr><td><input type="checkbox" class="entrega-selecionada" value="' + posicao + '" onchange="atualizarBotaoGerarTermo()"></td>' +
      "<td>" + entrega.descricao + "</td>" +
      "<td>" + (entrega.codigo || "") + "</td>" +
      '<td><input value="' + String(entrega.colaborador || "").replace(/"/g, "&quot;") +
      '" data-posicao="' + posicao + '" data-campo="colaborador" onchange="editarEntregaDeFerramenta(this)"></td>' +
      '<td><input type="number" min="0" step="any" value="' + entrega.quantidade + '"' +
      (emprestada ? "" : " disabled") +
      ' data-posicao="' + posicao + '" data-campo="quantidade" onchange="editarEntregaDeFerramenta(this)"></td>' +
      '<td class="valor-a-esquerda">' + formatarDinheiro(valorUnitarioPeloCodigo(entrega)) + "</td>" +
      '<td><input type="date" value="' + String(entrega.dataEntrega || "").slice(0, 10) +
      '" data-posicao="' + posicao + '" data-campo="dataEntrega" onchange="editarEntregaDeFerramenta(this)"></td>' +
      '<td><input type="date" value="' + String(entrega.dataDevolucao || "").slice(0, 10) +
      '" data-posicao="' + posicao + '" data-campo="dataDevolucao" onchange="editarEntregaDeFerramenta(this)"></td>' +
      "<td>" + (emprestada ? "Emprestada" : "Devolvida") + "</td>" +
      '<td><div class="acoes-da-linha">' +
      (emprestada
        ? '<button class="botao-da-linha" onclick="devolverFerramenta(' + posicao + ')">Devolver</button>'
        : "") +
      "</div></td></tr>";
  });
  return html + "</tbody></table></div>";
}

// Item de uma entrega, pelo código quando houver
function itemDaEntrega(itens, entrega) {
  return itens.filter(function (item) {
    return entrega.codigo ? item.codigo == entrega.codigo
      : item.descricao.toLowerCase() == entrega.descricao.toLowerCase();
  })[0];
}

// Editar a entrega corrige o estoque enquanto estiver emprestada
function editarEntregaDeFerramenta(campoEditado) {
  var posicao = parseInt(campoEditado.dataset.posicao);
  var entregas = carregarEntregasDeFerramentas();
  var entrega = entregas[posicao];
  var itens = carregarItens();
  if (campoEditado.dataset.campo == "quantidade") {
    var novaQuantidade = parseFloat(campoEditado.value) || 0;
    if (entrega.situacao != "devolvida") {
      var item = itemDaEntrega(itens, entrega);
      if (item) item.saida += novaQuantidade - entrega.quantidade;
    }
    entrega.quantidade = novaQuantidade;
    atualizarSaidaEspelhada(entrega.identificadorDoLancamento,
      { quantidade: novaQuantidade });
  } else if (campoEditado.dataset.campo == "dataDevolucao") {
    var novaData = campoEditado.value;
    var itemDaData = itemDaEntrega(itens, entrega);
    if (novaData && entrega.situacao != "devolvida") {
      if (itemDaData) itemDaData.saida -= entrega.quantidade;
      entrega.situacao = "devolvida";
      removerSaidaEspelhada(entrega.identificadorDoLancamento);
    } else if (!novaData && entrega.situacao == "devolvida") {
      if (itemDaData && entrega.quantidade > saldoDoItem(itemDaData)) {
        alert("Quantidade maior que o saldo: só há " + saldoDoItem(itemDaData) +
          " " + itemDaData.unidade + " de " + itemDaData.descricao + ".");
        desenharTela();
        return;
      }
      if (itemDaData) itemDaData.saida += entrega.quantidade;
      entrega.situacao = "emprestada";
      if (!entrega.identificadorDoLancamento) {
        entrega.identificadorDoLancamento = novoIdentificadorDoLancamento();
        entrega.origemDoLancamento = "ferramentas";
      }
      criarSaidaEspelhada(entrega, entrega.identificadorDoLancamento, "ferramentas");
    }
    entrega.dataDevolucao = novaData;
  } else {
    entrega[campoEditado.dataset.campo] = campoEditado.value.trim();
    if (campoEditado.dataset.campo == "colaborador") {
      atualizarSaidaEspelhada(entrega.identificadorDoLancamento,
        { colaborador: entrega.colaborador });
    }
    if (campoEditado.dataset.campo == "dataEntrega" && entrega.dataEntrega) {
      atualizarSaidaEspelhada(entrega.identificadorDoLancamento,
        { dataEHora: entrega.dataEntrega + "T12:00:00" });
    }
  }
  salvarEntregasDeFerramentas(entregas);
  salvarItens(itens);
  desenharTela();
}

// Devolver registra a data e a quantidade volta ao estoque
function devolverFerramenta(posicao) {
  var entregas = carregarEntregasDeFerramentas();
  var entrega = entregas[posicao];
  if (!entrega || entrega.situacao == "devolvida") return;
  var itens = carregarItens();
  var item = itemDaEntrega(itens, entrega);
  if (item) item.saida -= entrega.quantidade;
  entrega.situacao = "devolvida";
  entrega.dataDevolucao = new Date().toISOString();
  removerSaidaEspelhada(entrega.identificadorDoLancamento);
  salvarEntregasDeFerramentas(entregas);
  salvarItens(itens);
  desenharTela();
}

// Apaga as entregas selecionadas, devolvendo ao estoque as emprestadas
function apagarEntregasSelecionadas() {
  var selecionadas = Array.from(document.querySelectorAll(".entrega-selecionada:checked"))
    .map(function (caixa) { return parseInt(caixa.value); });
  if (selecionadas.length == 0) {
    alert("Selecione pelo menos uma linha para apagar.");
    return;
  }
  if (!confirm(selecionadas.length == 1 ? "Apagar uma entrega?" : "Apagar " + selecionadas.length + " entregas?")) return;
  var entregas = carregarEntregasDeFerramentas();
  var itens = carregarItens();
  selecionadas.forEach(function (posicao) {
    var entrega = entregas[posicao];
    if (entrega.situacao != "devolvida") {
      var item = itemDaEntrega(itens, entrega);
      if (item) item.saida -= entrega.quantidade;
    }
    removerSaidaEspelhada(entrega.identificadorDoLancamento);
  });
  entregas = entregas.filter(function (entrega, posicao) {
    return selecionadas.indexOf(posicao) == -1;
  });
  salvarEntregasDeFerramentas(entregas);
  salvarItens(itens);
  desenharTela();
}

// O botão Gerar termo só aparece com alguma entrega selecionada
function atualizarBotaoGerarTermo() {
  var botao = document.getElementById("botao-gerar-termo");
  if (!botao) return;
  var algumaSelecionada = document.querySelectorAll(".entrega-selecionada:checked").length > 0;
  botao.classList.toggle("escondido", !algumaSelecionada);
}

// Termo com os itens selecionados discriminados, uma assinatura só
function gerarTermoDasSelecionadas() {
  var entregas = carregarEntregasDeFerramentas();
  var selecionadas = Array.from(document.querySelectorAll(".entrega-selecionada:checked"))
    .map(function (caixinha) { return entregas[parseInt(caixinha.value)]; })
    .filter(function (entrega) { return entrega; });
  if (selecionadas.length == 0) return;
  var nomeDoColaborador = selecionadas[0].colaborador;
  var outroColaborador = selecionadas.some(function (entrega) {
    return entrega.colaborador.toLowerCase() != nomeDoColaborador.toLowerCase();
  });
  if (outroColaborador) {
    alert("Selecione entregas de um colaborador só para gerar o termo.");
    return;
  }
  function textoSeguro(texto) {
    return String(texto || "").replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }
  var totalDeItens = selecionadas.length;
  var html = "<html><head><title>Termo de Entrega de Ferramentas</title><style>" +
    "@page{size:A4;margin:18mm}body{font-family:Arial,sans-serif;color:#111}" +
    "h1{font-size:20px;text-align:center}table{width:100%;border-collapse:collapse;margin:18px 0}" +
    "th,td{border:1px solid #999;padding:8px;text-align:center}th{background:#eee}" +
    ".assinaturas{display:flex;gap:48px;margin-top:72px}.assinatura{flex:1;text-align:center}" +
    ".linha{border-top:1px solid #111;padding-top:8px}</style></head><body>" +
    "<h1>Termo de Entrega de Ferramentas</h1>" +
    "<p>Declaro que recebi as ferramentas abaixo, comprometendo-me a utilizá-las " +
    "exclusivamente no desempenho das minhas funções, zelando pela sua conservação " +
    "e devolução após o uso, respondendo por perda, dano ou extravio.</p>" +
    "<p><b>Nome do colaborador:</b> " + textoSeguro(nomeDoColaborador) + "</p>" +
    "<table><thead><tr><th>Descrição</th><th>Código</th><th>Quantidade</th>" +
    "<th>Valor unitário</th><th>Data da entrega</th><th>Data de devolução</th>" +
    "</tr></thead><tbody>" +
    selecionadas.map(function (entrega) {
      return "<tr><td>" + textoSeguro(entrega.descricao) + "</td><td>" +
        textoSeguro(entrega.codigo) + "</td><td>" + entrega.quantidade + " " +
        textoSeguro(entrega.unidade) + "</td><td>" +
        formatarDinheiro(valorUnitarioPeloCodigo(entrega)) + "</td><td>" +
        formatarData(entrega.dataEntrega) + "</td><td>" +
        (entrega.dataDevolucao ? formatarData(entrega.dataDevolucao) : "Emprestada") +
        "</td></tr>";
    }).join("") +
    "</tbody></table>" +
    "<p><b>Total de itens:</b> " + totalDeItens + "</p>" +
    '<div class="assinaturas"><div class="assinatura"><div class="linha">Quem entregou</div></div>' +
    '<div class="assinatura"><div class="linha">' + textoSeguro(nomeDoColaborador) +
    "</div></div></div>" +
    "</body></html>";
  var janela = window.open("", "_blank");
  janela.document.write(html);
  janela.document.close();
  janela.print();
}


// Abastecimentos ficam salvos no aparelho, separados do estoque
function carregarAbastecimentos() {
  return lerJSONSeguro(localStorage.getItem("abastecimentos"), [], "abastecimentos");
}

function salvarAbastecimentos(abastecimentos) {
  localStorage.setItem("abastecimentos", JSON.stringify(abastecimentos));
}

// Combustíveis da lista, editáveis como tipos e unidades
var combustiveisPadrao = ["Gasolina", "Etanol", "Diesel", "Diesel S10", "GNV"];

function carregarCombustiveis() {
  var salvos = localStorage.getItem("combustiveis");
  return lerJSONSeguro(salvos, combustiveisPadrao.slice(), "combustiveis");
}

// Valor total de um abastecimento: litros vezes o valor do litro
function valorTotalDoAbastecimento(abastecimento) {
  return (Number(abastecimento.litros) || 0) *
    (Number(abastecimento.valorDoLitro) || 0);
}

// Número com casas e vírgula, no padrão brasileiro
function formatarNumero(valor, casas) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    minimumFractionDigits: casas, maximumFractionDigits: casas
  });
}

// Consumo deste abastecimento: km desde o anterior do mesmo veículo
function consumoDoAbastecimento(abastecimentos, posicao) {
  var atual = abastecimentos[posicao];
  if (!atual || !(Number(atual.quilometragem) > 0) || !(Number(atual.litros) > 0)) {
    return null;
  }
  var anterior = null;
  abastecimentos.forEach(function (outro, outraPosicao) {
    var mesmoVeiculo = String(outro.veiculo || "").trim().toLowerCase() ==
      String(atual.veiculo || "").trim().toLowerCase();
    var antes = String(outro.data || "") < String(atual.data || "") ||
      (String(outro.data || "") == String(atual.data || "") && outraPosicao < posicao);
    if (mesmoVeiculo && antes && Number(outro.quilometragem) > 0 &&
        Number(outro.quilometragem) < Number(atual.quilometragem) &&
        (!anterior || Number(outro.quilometragem) > Number(anterior.quilometragem))) {
      anterior = outro;
    }
  });
  if (!anterior) return null;
  return (Number(atual.quilometragem) - Number(anterior.quilometragem)) /
    Number(atual.litros);
}

// Colunas da tabela de abastecimentos, para filtros e exportação
function colunasDosAbastecimentos() {
  function texto(campo) {
    return {
      campo: campo,
      valorDoFiltro: function (registro) { return registro.abastecimento[campo] || ""; },
      valorDaOrdenacao: function (registro) { return registro.abastecimento[campo] || ""; }
    };
  }
  function numero(campo, nome, casas) {
    return {
      campo: campo, nome: nome,
      valorDoFiltro: function (registro) {
        return formatarNumero(registro.abastecimento[campo], casas);
      },
      valorDaOrdenacao: function (registro) {
        return Number(registro.abastecimento[campo]) || 0;
      }
    };
  }
  var colunaVeiculo = texto("veiculo"); colunaVeiculo.nome = "Veículo/Equipamento";
  var colunaPlaca = texto("placa"); colunaPlaca.nome = "Código/Placa";
  var colunaCombustivel = texto("combustivel"); colunaCombustivel.nome = "Combustível";
  var colunaResponsavel = texto("responsavel"); colunaResponsavel.nome = "Responsável/Motorista";
  var colunaPosto = texto("posto"); colunaPosto.nome = "Posto (razão social)";
  var colunaNota = texto("notaFiscal"); colunaNota.nome = "NF";
  var colunaObservacao = texto("observacao"); colunaObservacao.nome = "Observação";
  return [
    { campo: "data", nome: "Data",
      valorDoFiltro: function (registro) { return formatarData(registro.abastecimento.data); },
      valorDaOrdenacao: function (registro) { return registro.abastecimento.data || ""; } },
    colunaVeiculo,
    colunaPlaca,
    colunaCombustivel,
    numero("litros", "Litros", 2),
    { campo: "valorDoLitro", nome: "Valor do litro (" + simboloDaMoeda() + ")",
      valorDoFiltro: function (registro) {
        return formatarDinheiro(registro.abastecimento.valorDoLitro);
      },
      valorDaOrdenacao: function (registro) {
        return Number(registro.abastecimento.valorDoLitro) || 0;
      } },
    { campo: "valorTotal", nome: "Valor total (" + simboloDaMoeda() + ")",
      valorDoFiltro: function (registro) {
        return formatarDinheiro(valorTotalDoAbastecimento(registro.abastecimento));
      },
      valorDaOrdenacao: function (registro) {
        return valorTotalDoAbastecimento(registro.abastecimento);
      } },
    numero("quilometragem", "Km/Horímetro", 0),
    { campo: "consumo", nome: "Consumo (km/L)",
      valorDoFiltro: function (registro) {
        var consumo = consumoDoAbastecimento(carregarAbastecimentos(), registro.posicao);
        return consumo == null ? "" : formatarNumero(consumo, 2);
      },
      valorDaOrdenacao: function (registro) {
        return consumoDoAbastecimento(carregarAbastecimentos(), registro.posicao) || 0;
      } },
    colunaResponsavel,
    colunaPosto,
    colunaNota,
    colunaObservacao
  ];
}

// Registros de abastecimento com a posição original de cada um
function registrosDoAbastecimento(abastecimentos) {
  return abastecimentos.map(function (abastecimento, posicao) {
    return { abastecimento: abastecimento, posicao: posicao };
  });
}

// Abastecimentos que passam nos filtros do dashboard
function abastecimentosFiltradosDoPainel(abastecimentos) {
  var busca = estado.buscaNoAbastecimento.trim().toLowerCase();
  return registrosDoAbastecimento(abastecimentos).filter(function (registro) {
    var abastecimento = registro.abastecimento;
    var passaNoVeiculo = estado.filtroDeVeiculoDoAbastecimento == "todos" ||
      abastecimento.veiculo == estado.filtroDeVeiculoDoAbastecimento;
    var passaNoCombustivel =
      estado.filtroDeCombustivelDoAbastecimento == "todos" ||
      abastecimento.combustivel == estado.filtroDeCombustivelDoAbastecimento;
    var textoDaBusca = [abastecimento.veiculo, abastecimento.placa,
      abastecimento.posto, abastecimento.responsavel]
      .join(" ").toLowerCase();
    return passaNoVeiculo && passaNoCombustivel &&
      (!busca || textoDaBusca.includes(busca));
  });
}

// Soma um valor dos abastecimentos agrupando por um campo
function somarAbastecimentosPor(registros, campo, valorDoRegistro) {
  var somas = {};
  registros.forEach(function (registro) {
    var nome = String(registro.abastecimento[campo] || "").trim();
    if (!nome) return;
    somas[nome] = (somas[nome] || 0) + valorDoRegistro(registro.abastecimento);
  });
  return Object.keys(somas).map(function (nome) {
    return { nome: nome, valor: somas[nome] };
  }).sort(function (a, b) { return b.valor - a.valor; });
}

// Consumo médio de cada veículo, em km por litro
function consumoMedioPorVeiculo(registros, abastecimentos) {
  var consumosPorVeiculo = {};
  registros.forEach(function (registro) {
    var consumo = consumoDoAbastecimento(abastecimentos, registro.posicao);
    var veiculo = String(registro.abastecimento.veiculo || "").trim();
    if (consumo == null || !veiculo) return;
    if (!consumosPorVeiculo[veiculo]) consumosPorVeiculo[veiculo] = [];
    consumosPorVeiculo[veiculo].push(consumo);
  });
  return Object.keys(consumosPorVeiculo).map(function (veiculo) {
    var consumos = consumosPorVeiculo[veiculo];
    return {
      nome: veiculo,
      valor: consumos.reduce(function (total, consumo) {
        return total + consumo;
      }, 0) / consumos.length
    };
  }).sort(function (a, b) { return b.valor - a.valor; });
}

// Resumo do mês e totais dos abastecimentos filtrados
function resumoDoAbastecimento(registros, abastecimentos) {
  var hoje = new Date();
  var doMes = registros.filter(function (registro) {
    var data = new Date(String(registro.abastecimento.data || "") + "T12:00:00");
    return data.getFullYear() == hoje.getFullYear() &&
      data.getMonth() == hoje.getMonth();
  });
  function somar(lista, valorDoRegistro) {
    return lista.reduce(function (total, registro) {
      return total + valorDoRegistro(registro.abastecimento);
    }, 0);
  }
  var consumos = registros.map(function (registro) {
    return consumoDoAbastecimento(abastecimentos, registro.posicao);
  }).filter(function (consumo) { return consumo != null; });
  return {
    quantidade: registros.length,
    litrosDoMes: somar(doMes, function (abastecimento) {
      return Number(abastecimento.litros) || 0;
    }),
    gastoDoMes: somar(doMes, valorTotalDoAbastecimento),
    litrosTotais: somar(registros, function (abastecimento) {
      return Number(abastecimento.litros) || 0;
    }),
    gastoTotal: somar(registros, valorTotalDoAbastecimento),
    consumoMedio: consumos.length
      ? consumos.reduce(function (total, consumo) { return total + consumo; }, 0) /
        consumos.length
      : null
  };
}

// Agrupa o gasto de abastecimento no período escolhido
function gruposDoGraficoDeAbastecimento(registros) {
  var periodos = [
    { chave: "dia", nome: "Dia", dias: 1, agruparPor: "hora" },
    { chave: "semana", nome: "Semana", dias: 7, agruparPor: "dia" },
    { chave: "quinzena", nome: "Quinzena", dias: 15, agruparPor: "dia" },
    { chave: "mes", nome: "Mês", dias: 31, agruparPor: "dia" },
    { chave: "semestre", nome: "Semestre", dias: 182, agruparPor: "mes" },
    { chave: "ano", nome: "Ano", dias: 365, agruparPor: "mes" }
  ];
  var periodo = periodos.filter(function (item) {
    return item.chave == estado.periodoDoGraficoDoAbastecimento;
  })[0] || periodos[1];
  var hoje = new Date();
  hoje.setHours(23, 59, 59, 999);
  var inicio = new Date(hoje);
  if (periodo.chave == "dia") {
    // Dia é hoje, hora a hora, da 0h às 23h
    inicio.setHours(0, 0, 0, 0);
  } else if (periodo.chave == "mes") {
    inicio = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    hoje = new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0, 23, 59, 59, 999);
  } else if (periodo.chave == "semestre") {
    var primeiroMesDoSemestre = hoje.getMonth() < 6 ? 0 : 6;
    inicio = new Date(hoje.getFullYear(), primeiroMesDoSemestre, 1);
    hoje = new Date(hoje.getFullYear(), primeiroMesDoSemestre + 6, 0, 23, 59, 59, 999);
  } else if (periodo.chave == "ano") {
    inicio = new Date(hoje.getFullYear(), 0, 1);
    hoje = new Date(hoje.getFullYear(), 12, 0, 23, 59, 59, 999);
  } else {
    inicio.setDate(inicio.getDate() - periodo.dias + 1);
    inicio.setHours(0, 0, 0, 0);
  }
  var grupos = [];
  var cursor = new Date(inicio);
  if (periodo.agruparPor == "mes") cursor.setDate(1);
  while (cursor <= hoje) {
    var rotulo, proximo = new Date(cursor);
    if (periodo.agruparPor == "hora") {
      // Rótulo de 3 em 3 horas, para não poluir o eixo
      rotulo = cursor.getHours() % 3 == 0 ? cursor.getHours() + "h" : "";
      proximo.setHours(proximo.getHours() + 1);
    } else if (periodo.agruparPor == "dia") {
      rotulo = periodo.chave == "mes"
        ? String(cursor.getDate())
        : cursor.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
      proximo.setDate(proximo.getDate() + 1);
    } else {
      rotulo = cursor.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
      proximo.setMonth(proximo.getMonth() + 1);
      proximo.setDate(1);
    }
    grupos.push({ rotulo: rotulo, inicio: new Date(cursor), fim: proximo, gasto: 0 });
    cursor = proximo;
  }
  registros.forEach(function (registro) {
    var quando = registro.abastecimento.dataEHora
      ? new Date(registro.abastecimento.dataEHora)
      : new Date(String(registro.abastecimento.data || "") + "T12:00:00");
    if (isNaN(quando) || quando < inicio || quando > hoje) return;
    var grupo = grupos.filter(function (item) {
      return quando >= item.inicio && quando < item.fim;
    })[0];
    if (grupo) grupo.gasto += valorTotalDoAbastecimento(registro.abastecimento);
  });
  var maiorValor = 1;
  grupos.forEach(function (grupo) {
    maiorValor = Math.max(maiorValor, grupo.gasto);
  });
  return { periodos: periodos, periodo: periodo, grupos: grupos, maiorValor: maiorValor };
}

// Todos os dados do dashboard, já com os filtros aplicados
function dadosDoPainelDoAbastecimento() {
  var abastecimentos = carregarAbastecimentos();
  var registros = abastecimentosFiltradosDoPainel(abastecimentos);
  return {
    abastecimentos: abastecimentos,
    registros: registros,
    resumo: resumoDoAbastecimento(registros, abastecimentos),
    gastoPorVeiculo: somarAbastecimentosPor(registros, "veiculo",
      valorTotalDoAbastecimento),
    litrosPorCombustivel: somarAbastecimentosPor(registros, "combustivel",
      function (abastecimento) { return Number(abastecimento.litros) || 0; }),
    gastoPorPosto: somarAbastecimentosPor(registros, "posto",
      valorTotalDoAbastecimento),
    consumoPorVeiculo: consumoMedioPorVeiculo(registros, abastecimentos),
    graficoPorPeriodo: gruposDoGraficoDeAbastecimento(registros)
  };
}

// Valores únicos de um campo, para as opções dos filtros
function valoresUnicosDoAbastecimento(abastecimentos, campo) {
  var valores = [];
  abastecimentos.forEach(function (abastecimento) {
    var valor = String(abastecimento[campo] || "").trim();
    if (valor && valores.indexOf(valor) == -1) valores.push(valor);
  });
  return valores.sort();
}

// Filtros do dashboard: veículo, combustível e busca
function desenharFiltrosDoAbastecimento(abastecimentos) {
  function opcoes(valores, escolhido, rotuloDeTodos) {
    return '<option value="todos"' + (escolhido == "todos" ? " selected" : "") +
      ">" + rotuloDeTodos + "</option>" + valores.map(function (valor) {
        return '<option value="' + escaparTexto(valor).replace(/"/g, "&quot;") + '"' +
          (valor == escolhido ? " selected" : "") + ">" +
          escaparTexto(valor) + "</option>";
      }).join("");
  }
  var combustiveis = valoresUnicosDoAbastecimento(abastecimentos, "combustivel");
  carregarCombustiveis().forEach(function (combustivel) {
    if (combustiveis.indexOf(combustivel) == -1) combustiveis.push(combustivel);
  });
  return '<div class="filtros-do-painel">' +
    '<label>Veículo/Equipamento<select onchange="filtrarAbastecimentoPorVeiculo(this.value)">' +
    opcoes(valoresUnicosDoAbastecimento(abastecimentos, "veiculo"),
      estado.filtroDeVeiculoDoAbastecimento, "Todos os veículos") +
    "</select></label>" +
    '<label>Combustível<select onchange="filtrarAbastecimentoPorCombustivel(this.value)">' +
    opcoes(combustiveis.sort(), estado.filtroDeCombustivelDoAbastecimento,
      "Todos os combustíveis") +
    "</select></label>" +
    '<label class="campo-de-busca-do-abastecimento">Buscar' +
    '<input type="search" value="' +
    escaparTexto(estado.buscaNoAbastecimento).replace(/"/g, "&quot;") +
    '" oninput="buscarNoAbastecimento(this.value)" ' +
    'placeholder="Veículo, placa ou posto"></label>' +
    desenharSeletorDeMoeda() +
    "</div>";
}

// Cartões de resumo do dashboard de abastecimento
function desenharResumoDoAbastecimento(dados) {
  var resumo = dados.resumo;
  function cartao(rotulo, valor) {
    return '<div class="cartao-de-resumo"><small>' + rotulo + "</small><b>" +
      valor + "</b></div>";
  }
  return '<div class="resumo-do-estoque resumo-do-abastecimento">' +
    cartao("Total abastecido no mês", formatarNumero(resumo.litrosDoMes, 2) + " L") +
    cartao("Gasto no mês", formatarDinheiro(resumo.gastoDoMes)) +
    cartao("Média por litro no mês",
      resumo.litrosDoMes ? formatarDinheiro(resumo.gastoDoMes / resumo.litrosDoMes) : "—") +
    cartao("Consumo médio",
      resumo.consumoMedio == null ? "—" : formatarNumero(resumo.consumoMedio, 2) + " km/L") +
    cartao("Gasto total filtrado", formatarDinheiro(resumo.gastoTotal)) +
    cartao("Abastecimentos filtrados", resumo.quantidade) +
    "</div>";
}

// Um cartão de barras do dashboard de abastecimento
function cartaoDeBarrasDoAbastecimento(titulo, itens, classeDaBarra, formatarValor, mensagemVazia) {
  var html = '<div class="cartao-do-painel"><h2>' + titulo + "</h2>";
  if (!itens.length) return html + "<p>" + mensagemVazia + "</p></div>";
  var maiorValor = Math.max.apply(null, itens.map(function (item) {
    return item.valor;
  }).concat([1]));
  itens.slice(0, 8).forEach(function (item) {
    html += linhaDoGrafico(escaparTexto(item.nome), item.valor, maiorValor,
      classeDaBarra, formatarValor(item.valor));
  });
  return html + "</div>";
}

// Gráfico de gasto por período, com os botões de período
function desenharGraficoDeAbastecimentoPorPeriodo(dadosDoGrafico) {
  var html = '<div class="cartao-do-painel cartao-do-grafico">' +
    "<h2>Gasto com abastecimento por período</h2>" +
    '<div class="botoes-de-periodo">' +
    dadosDoGrafico.periodos.map(function (item) {
      return '<button class="' +
        (item.chave == estado.periodoDoGraficoDoAbastecimento ? "ativo" : "") +
        '" onclick="trocarPeriodoDoGraficoDoAbastecimento(\'' + item.chave + '\')">' +
        item.nome + "</button>";
    }).join("") + '</div><div class="grafico-de-colunas">';
  dadosDoGrafico.grupos.forEach(function (grupo) {
    html += '<div class="grupo-de-colunas"><div class="par-de-colunas">' +
      '<div class="coluna-de-abastecimento" title="' +
      (dadosDoGrafico.periodo.chave == "dia" ? grupo.inicio.getHours() + "h · " : "") +
      'Gasto: ' +
      formatarDinheiro(grupo.gasto) + '" style="height:' +
      Math.round(grupo.gasto / dadosDoGrafico.maiorValor * 100) + '%"></div>' +
      '</div><span class="rotulo-da-coluna">' + escaparTexto(grupo.rotulo) +
      "</span></div>";
  });
  return html + '</div><div class="legenda-do-grafico">' +
    '<span><span class="quadradinho cor-abastecimento"></span>Gasto</span>' +
    "</div></div>";
}

// Dashboard de abastecimento: filtros, cartões e gráficos juntos
function desenharPainelDoAbastecimento() {
  var dados = dadosDoPainelDoAbastecimento();
  var html = desenharFiltrosDoAbastecimento(dados.abastecimentos) +
    desenharResumoDoAbastecimento(dados);
  if (!dados.abastecimentos.length) {
    return html + '<div class="estado-vazio">Nenhum abastecimento registrado ainda.</div>';
  }
  if (!dados.registros.length) {
    return html + '<div class="estado-vazio">Nenhum abastecimento passa nesse filtro.</div>';
  }
  html += '<div class="grade-do-painel">' +
    cartaoDeBarrasDoAbastecimento("Gasto por veículo/equipamento",
      dados.gastoPorVeiculo, "barra-de-saida", formatarDinheiro,
      "Nenhum veículo nesse filtro.") +
    cartaoDeBarrasDoAbastecimento("Litros por combustível",
      dados.litrosPorCombustivel, "barra-neutra",
      function (valor) { return formatarNumero(valor, 2) + " L"; },
      "Nenhum combustível nesse filtro.");
  if (dados.gastoPorPosto.length) {
    html += cartaoDeBarrasDoAbastecimento("Gasto por posto",
      dados.gastoPorPosto, "barra-de-entrada", formatarDinheiro,
      "Nenhum posto nesse filtro.");
  }
  if (dados.consumoPorVeiculo.length) {
    html += cartaoDeBarrasDoAbastecimento("Consumo médio por veículo",
      dados.consumoPorVeiculo, "barra-de-consumo",
      function (valor) { return formatarNumero(valor, 2) + " km/L"; },
      "Sem consumo calculado ainda.");
  }
  return html + desenharGraficoDeAbastecimentoPorPeriodo(dados.graficoPorPeriodo) +
    "</div>";
}

// Redesenha só o dashboard, sem apagar o formulário preenchido
function atualizarPainelDoAbastecimento() {
  var painel = document.getElementById("painel-do-abastecimento");
  if (painel) painel.innerHTML = desenharPainelDoAbastecimento();
}

function filtrarAbastecimentoPorVeiculo(veiculo) {
  estado.filtroDeVeiculoDoAbastecimento = veiculo;
  atualizarPainelDoAbastecimento();
}

function filtrarAbastecimentoPorCombustivel(combustivel) {
  estado.filtroDeCombustivelDoAbastecimento = combustivel;
  atualizarPainelDoAbastecimento();
}

// Busca do dashboard, mantendo o cursor no campo ao redesenhar
function buscarNoAbastecimento(texto) {
  estado.buscaNoAbastecimento = texto;
  atualizarPainelDoAbastecimento();
  var campo = document.querySelector(".campo-de-busca-do-abastecimento input");
  if (campo) {
    campo.focus();
    campo.setSelectionRange(campo.value.length, campo.value.length);
  }
}

function trocarPeriodoDoGraficoDoAbastecimento(periodo) {
  estado.periodoDoGraficoDoAbastecimento = periodo;
  atualizarPainelDoAbastecimento();
}

// Tela de abastecimento: mesmo desenho das outras telas do almoxarifado
// ===== Almoxarifado/Abastecimento =====
function desenharTelaDeAbastecimento() {
  var abastecimentos = carregarAbastecimentos();
  var veiculos = [];
  abastecimentos.forEach(function (abastecimento) {
    if (abastecimento.veiculo && veiculos.indexOf(abastecimento.veiculo) == -1) {
      veiculos.push(abastecimento.veiculo);
    }
  });
  var placas = [];
  abastecimentos.forEach(function (abastecimento) {
    if (abastecimento.placa && placas.indexOf(abastecimento.placa) == -1) {
      placas.push(abastecimento.placa);
    }
  });
  var opcoesDeCombustivel = carregarCombustiveis().map(function (combustivel) {
    return "<option>" + escaparTexto(combustivel) + "</option>";
  }).join("");
  return '<div class="cabecalho-da-tela"><h1>Abastecimento</h1>' +
    '<div class="acoes-do-estoque">' +
    '<button class="botao-exportar" onclick="gerarDashboardDoAbastecimentoEmPdf()">Dashboard em PDF</button>' +
    "</div></div>" +
    '<div id="painel-do-abastecimento">' + desenharPainelDoAbastecimento() + "</div>" +
    '<div class="formulario-de-entrada formulario-de-abastecimento">' +
    '<label class="campo-descricao">Veículo/Equipamento' +
    '<input id="campo-veiculo" list="veiculos-cadastrados" placeholder="Ex.: Caminhão basculante" onchange="preencherPlacaDoVeiculo()">' +
    '<datalist id="veiculos-cadastrados">' +
    veiculos.map(function (veiculo) {
      return '<option value="' + escaparTexto(veiculo).replace(/"/g, "&quot;") + '">';
    }).join("") + "</datalist></label>" +
    '<button class="botao-registrar" onclick="registrarAbastecimento()">Registrar abastecimento</button>' +
    '<label class="campo-de-dois">Código/Placa<input id="campo-placa-do-veiculo" list="placas-cadastradas" placeholder="Ex.: ABC1D23">' +
    '<datalist id="placas-cadastradas">' +
    placas.map(function (placa) {
      return '<option value="' + escaparTexto(placa).replace(/"/g, "&quot;") + '">';
    }).join("") + "</datalist></label>" +
    '<label class="campo-de-dois">Combustível<select id="campo-combustivel">' +
    opcoesDeCombustivel + "</select></label>" +
    '<button class="botao-oval" onclick="adicionarCombustivel()">＋ Adicionar combustível</button>' +
    '<button class="botao-oval" onclick="removerCombustivel()">－ Remover combustível</button>' +
    '<label class="campo-de-dois">Quantidade em litros<input id="campo-litros" type="number" min="0" step="any" value="1" oninput="atualizarValorTotalDoAbastecimento()"></label>' +
    '<label class="campo-de-dois">Valor do litro (' + simboloDaMoeda() + ')<input id="campo-valor-do-litro" type="number" min="0" step="0.01" value="0" oninput="atualizarValorTotalDoAbastecimento()"></label>' +
    '<label class="campo-de-dois">Valor total<input id="campo-valor-total-do-abastecimento" readonly value="' + formatarDinheiro(0) + '"></label>' +
    '<label class="campo-de-dois">Quilometragem/Horímetro<input id="campo-quilometragem" type="number" min="0" step="any" placeholder="Ex.: 152340"></label>' +
    '<label class="campo-de-dois">Data<input id="campo-data-do-abastecimento" type="date" value="' + dataDeHoje() + '"></label>' +
    '<label class="campo-de-dois">Responsável/Motorista<input id="campo-responsavel-do-abastecimento" placeholder="Quem abasteceu"></label>' +
    '<label class="campo-de-dois">Posto (razão social)<input id="campo-posto" placeholder="Ex.: Posto Central Ltda"></label>' +
    '<label class="campo-de-dois">NF<input id="campo-nota-fiscal" placeholder="Número da nota"></label>' +
    '<label class="campo-inteiro">Observação<input id="campo-observacao-do-abastecimento" placeholder="Descrição ou observação do abastecimento"></label>' +
    "</div>" +
    "<p>O abastecimento fica registrado aqui e não mexe no estoque de materiais.</p>" +
    desenharTabelaDeAbastecimentos();
}

// Preenche a placa conhecida do veículo escolhido
function preencherPlacaDoVeiculo() {
  var veiculo = document.getElementById("campo-veiculo").value.trim().toLowerCase();
  var conhecido = carregarAbastecimentos().filter(function (abastecimento) {
    return abastecimento.placa &&
      String(abastecimento.veiculo || "").trim().toLowerCase() == veiculo;
  }).pop();
  if (conhecido) {
    document.getElementById("campo-placa-do-veiculo").value = conhecido.placa;
  }
}

// Mostra o valor total calculado enquanto digita litros e valor
function atualizarValorTotalDoAbastecimento() {
  var litros = parseFloat(document.getElementById("campo-litros").value) || 0;
  var valorDoLitro = parseFloat(document.getElementById("campo-valor-do-litro").value) || 0;
  document.getElementById("campo-valor-total-do-abastecimento").value =
    formatarDinheiro(litros * valorDoLitro);
}

// Adiciona um combustível novo na lista
function adicionarCombustivel() {
  var nome = prompt("Nome do novo combustível:");
  if (!nome) return;
  nome = nome.trim();
  var combustiveis = carregarCombustiveis();
  var jaExiste = combustiveis.some(function (combustivel) {
    return combustivel.toLowerCase() == nome.toLowerCase();
  });
  if (jaExiste) { alert("Isso já existe na lista."); return; }
  combustiveis.push(nome);
  localStorage.setItem("combustiveis", JSON.stringify(combustiveis));
  redesenharMantendoFormulario();
  alert(nome + " entrou na lista.");
}

// Remove o combustível selecionado no formulário
function removerCombustivel() {
  var selecionado = document.getElementById("campo-combustivel").value;
  if (!selecionado || !confirm("Remover " + selecionado + " da lista?")) return;
  var combustiveis = carregarCombustiveis().filter(function (combustivel) {
    return combustivel != selecionado;
  });
  localStorage.setItem("combustiveis", JSON.stringify(combustiveis));
  redesenharMantendoFormulario();
}

// Registra o abastecimento e continua na mesma tela
function registrarAbastecimento() {
  var veiculo = document.getElementById("campo-veiculo").value.trim();
  var litros = parseFloat(document.getElementById("campo-litros").value) || 0;
  var valorDoLitro = parseFloat(document.getElementById("campo-valor-do-litro").value) || 0;
  if (!veiculo || litros <= 0) {
    alert("Preencha o veículo/equipamento e uma quantidade de litros maior que zero.");
    return;
  }
  var abastecimentos = carregarAbastecimentos();
  var dataDoAbastecimento =
    document.getElementById("campo-data-do-abastecimento").value || dataDeHoje();
  abastecimentos.push({
    data: dataDoAbastecimento,
    // Hora do registro, para o gráfico do dia; outra data cai ao meio-dia
    dataEHora: dataDoAbastecimento == dataDeHoje()
      ? new Date().toISOString() : dataDoAbastecimento + "T12:00:00",
    veiculo: veiculo,
    placa: document.getElementById("campo-placa-do-veiculo").value.trim().toUpperCase(),
    combustivel: document.getElementById("campo-combustivel").value,
    litros: litros,
    valorDoLitro: valorDoLitro,
    valorTotal: litros * valorDoLitro,
    quilometragem: parseFloat(document.getElementById("campo-quilometragem").value) || 0,
    responsavel: document.getElementById("campo-responsavel-do-abastecimento").value.trim(),
    posto: document.getElementById("campo-posto").value.trim(),
    notaFiscal: document.getElementById("campo-nota-fiscal").value.trim(),
    observacao: document.getElementById("campo-observacao-do-abastecimento").value.trim()
  });
  salvarAbastecimentos(abastecimentos);
  desenharTela();
}

// Planilha dos abastecimentos, editável e com seleção para apagar
function desenharTabelaDeAbastecimentos() {
  var abastecimentos = carregarAbastecimentos();
  var linhasBase = abastecimentos.map(function (abastecimento, posicao) {
    return { abastecimento: abastecimento, posicao: posicao };
  });
  var colunas = colunasDosAbastecimentos();
  var linhas = filtrarEOrdenarLinhas("abastecimentos", linhasBase, colunas);
  var html = '<div class="acoes-da-tabela"><h2>Abastecimentos registrados</h2>' +
    '<div class="grupo-de-acoes">' +
    '<button class="botao-exportar" onclick="gerarPlanilhaEmBrancoDoAbastecimento()">Planilha em branco (PDF)</button>' +
    botoesDeExportar("abastecimentos") +
    '<button class="botao-apagar" onclick="apagarAbastecimentosSelecionados()">Apagar selecionadas</button></div></div>';
  if (linhasBase.length == 0) {
    return html + '<div class="estado-vazio">Nenhum abastecimento registrado ainda.</div>';
  }
  html += '<div class="rolagem-da-tabela"><table class="tabela-de-estoque">' +
    desenharColunasDaTabela("abastecimentos", colunas, true) +
    desenharCabecalhoDaTabela("abastecimentos", colunas, linhasBase, true, true) +
    "<tbody>";
  if (linhas.length == 0) {
    html += '<tr><td colspan="' + (colunas.length + 1) +
      '">Nenhum abastecimento passa nesse filtro.</td></tr>';
  }
  function campoDeTexto(abastecimento, posicao, campo) {
    return '<td><input value="' +
      escaparTexto(abastecimento[campo] || "").replace(/"/g, "&quot;") +
      '" data-posicao="' + posicao + '" data-campo="' + campo +
      '" onchange="editarAbastecimento(this)"></td>';
  }
  function campoDeNumero(abastecimento, posicao, campo) {
    return '<td><input type="number" min="0" step="any" value="' +
      (Number(abastecimento[campo]) || 0) + '" data-posicao="' + posicao +
      '" data-campo="' + campo + '" onchange="editarAbastecimento(this)"></td>';
  }
  linhas.forEach(function (registro) {
    var abastecimento = registro.abastecimento;
    var posicao = registro.posicao;
    var consumo = consumoDoAbastecimento(abastecimentos, posicao);
    var opcoes = carregarCombustiveis().slice();
    if (abastecimento.combustivel && opcoes.indexOf(abastecimento.combustivel) == -1) {
      opcoes.push(abastecimento.combustivel);
    }
    html += '<tr><td><input type="checkbox" class="abastecimento-selecionado" value="' +
      posicao + '"></td>' +
      '<td><input type="date" value="' + String(abastecimento.data || "").slice(0, 10) +
      '" data-posicao="' + posicao + '" data-campo="data" onchange="editarAbastecimento(this)"></td>' +
      campoDeTexto(abastecimento, posicao, "veiculo") +
      campoDeTexto(abastecimento, posicao, "placa") +
      '<td><select data-posicao="' + posicao + '" data-campo="combustivel" onchange="editarAbastecimento(this)">' +
      opcoes.map(function (combustivel) {
        return "<option" + (combustivel == abastecimento.combustivel ? " selected" : "") +
          ">" + escaparTexto(combustivel) + "</option>";
      }).join("") + "</select></td>" +
      campoDeNumero(abastecimento, posicao, "litros") +
      campoDeNumero(abastecimento, posicao, "valorDoLitro") +
      '<td class="valor-a-esquerda">' + formatarDinheiro(valorTotalDoAbastecimento(abastecimento)) + "</td>" +
      campoDeNumero(abastecimento, posicao, "quilometragem") +
      "<td>" + (consumo == null ? "—" : formatarNumero(consumo, 2)) + "</td>" +
      campoDeTexto(abastecimento, posicao, "responsavel") +
      campoDeTexto(abastecimento, posicao, "posto") +
      campoDeTexto(abastecimento, posicao, "notaFiscal") +
      campoDeTexto(abastecimento, posicao, "observacao") +
      "</tr>";
  });
  return html + "</tbody></table></div>";
}

// Editar um abastecimento recalcula o valor total na hora
function editarAbastecimento(campoEditado) {
  var posicao = parseInt(campoEditado.dataset.posicao);
  var abastecimentos = carregarAbastecimentos();
  var abastecimento = abastecimentos[posicao];
  if (!abastecimento) return;
  var campo = campoEditado.dataset.campo;
  if (campo == "litros" || campo == "valorDoLitro" || campo == "quilometragem") {
    abastecimento[campo] = parseFloat(campoEditado.value) || 0;
  } else {
    abastecimento[campo] = campoEditado.value.trim();
  }
  abastecimento.valorTotal = valorTotalDoAbastecimento(abastecimento);
  salvarAbastecimentos(abastecimentos);
  desenharTela();
}

// Apaga os abastecimentos selecionados, depois da confirmação
function apagarAbastecimentosSelecionados() {
  var selecionados = Array.from(document.querySelectorAll(".abastecimento-selecionado:checked"))
    .map(function (caixa) { return parseInt(caixa.value); });
  if (selecionados.length == 0) {
    alert("Selecione pelo menos uma linha para apagar.");
    return;
  }
  if (!confirm(selecionados.length == 1
      ? "Apagar um abastecimento?"
      : "Apagar " + selecionados.length + " abastecimentos?")) return;
  salvarAbastecimentos(carregarAbastecimentos().filter(function (abastecimento, posicao) {
    return selecionados.indexOf(posicao) == -1;
  }));
  desenharTela();
}

// Planilha em branco de abastecimento, para imprimir e assinar
function gerarPlanilhaEmBrancoDoAbastecimento() {
  var colunas = ["Data", "Veículo/Equipamento", "Código/Placa", "Combustível", "Litros",
    "Valor do litro", "Valor total", "Km/Horímetro", "Responsável",
    "Posto", "NF", "Assinatura"];
  var larguras = [9, 16, 11, 11, 8, 10, 10, 11, 13, 14, 7, 15];
  var totalDasLarguras = larguras.reduce(function (total, largura) {
    return total + largura;
  }, 0);
  var linhasEmBranco = "";
  for (var linha = 0; linha < 20; linha++) {
    linhasEmBranco += "<tr>" + colunas.map(function () {
      return "<td>&nbsp;</td>";
    }).join("") + "</tr>";
  }
  var html = "<html><head><title>Abastecimento</title><style>" +
    "@page{size:landscape;margin:12mm}" +
    "body{font-family:Arial,sans-serif;margin:0}h1{font-size:20px;text-align:center}" +
    "table{width:100%;border-collapse:collapse;font-size:11px;table-layout:fixed}" +
    "th,td{border:1px solid #999;padding:7px 6px;text-align:center}" +
    "th{background:#eee}</style></head><body>" +
    "<h1>Abastecimento</h1><table><colgroup>" +
    larguras.map(function (largura) {
      return '<col style="width:' + (largura * 100 / totalDasLarguras) + '%">';
    }).join("") + "</colgroup><thead><tr>" +
    colunas.map(function (coluna) { return "<th>" + coluna + "</th>"; }).join("") +
    "</tr></thead><tbody>" + linhasEmBranco + "</tbody></table></body></html>";
  var janela = window.open("", "_blank");
  janela.document.write(html);
  janela.document.close();
  janela.print();
}


// Dashboard do abastecimento em PDF, respeitando os filtros do painel
function gerarDashboardDoAbastecimentoEmPdf() {
  var dados = dadosDoPainelDoAbastecimento();
  var resumo = dados.resumo;

  // Uma barra horizontal do dashboard impresso
  function barra(nome, valor, maiorValor, cor, textoDoValor) {
    var largura = Math.round(valor / Math.max(maiorValor, 1) * 100);
    return '<div class="linha"><span class="nome">' + escaparTexto(nome) + "</span>" +
      '<div class="trilho"><div class="preenchimento" style="width:' + largura +
      "%;background:" + cor + '"></div></div>' +
      "<b>" + escaparTexto(textoDoValor) + "</b></div>";
  }

  // Um painel de barras do dashboard impresso
  function painel(titulo, itens, cor, formatarValor) {
    if (!itens.length) return "";
    var maiorValor = Math.max.apply(null, itens.map(function (item) {
      return item.valor;
    }).concat([1]));
    return '<div class="painel"><h2>' + titulo + "</h2>" +
      itens.slice(0, 8).map(function (item) {
        return barra(item.nome, item.valor, maiorValor, cor, formatarValor(item.valor));
      }).join("") + "</div>";
  }

  var cartoes = [
    ["Total abastecido no mês", formatarNumero(resumo.litrosDoMes, 2) + " L"],
    ["Gasto no mês", formatarDinheiro(resumo.gastoDoMes)],
    ["Média por litro no mês",
      resumo.litrosDoMes ? formatarDinheiro(resumo.gastoDoMes / resumo.litrosDoMes) : "—"],
    ["Consumo médio",
      resumo.consumoMedio == null ? "—" : formatarNumero(resumo.consumoMedio, 2) + " km/L"],
    ["Gasto total filtrado", formatarDinheiro(resumo.gastoTotal)],
    ["Abastecimentos filtrados", resumo.quantidade]
  ].map(function (cartao) {
    return '<div class="cartao"><small>' + escaparTexto(cartao[0]) + "</small><b>" +
      escaparTexto(cartao[1]) + "</b></div>";
  }).join("");

  var dadosDoGrafico = dados.graficoPorPeriodo;
  var colunasDoPeriodo = dadosDoGrafico.grupos.map(function (grupo) {
    var altura = Math.round(grupo.gasto / dadosDoGrafico.maiorValor * 100);
    return '<div class="grupo"><div class="par">' +
      '<div class="coluna" title="Gasto: ' + formatarDinheiro(grupo.gasto) +
      '" style="height:' + altura + '%;background:#d9552c"></div>' +
      '</div><span class="rotulo">' + escaparTexto(grupo.rotulo) + "</span>" +
      '<span class="valores">' +
      (dadosDoGrafico.periodo.chave == "dia" && !grupo.gasto
        ? "" : formatarDinheiro(grupo.gasto)) + "</span></div>";
  }).join("");

  var linhasDosAbastecimentos = dados.registros.map(function (registro) {
    var abastecimento = registro.abastecimento;
    return "<tr><td>" + escaparTexto(formatarData(abastecimento.data)) + "</td><td>" +
      escaparTexto(abastecimento.veiculo || "") + "</td><td>" +
      escaparTexto(abastecimento.placa || "") + "</td><td>" +
      escaparTexto(abastecimento.combustivel || "") + "</td><td>" +
      formatarNumero(abastecimento.litros, 2) + "</td><td>" +
      formatarDinheiro(abastecimento.valorDoLitro) + "</td><td>" +
      formatarDinheiro(valorTotalDoAbastecimento(abastecimento)) + "</td><td>" +
      escaparTexto(abastecimento.posto || "") + "</td></tr>";
  }).join("") ||
    '<tr><td colspan="8">Nenhum abastecimento passa nesse filtro.</td></tr>';

  var filtrosAplicados = "Veículo: " +
    (estado.filtroDeVeiculoDoAbastecimento == "todos"
      ? "todos os veículos" : estado.filtroDeVeiculoDoAbastecimento) +
    " · Combustível: " +
    (estado.filtroDeCombustivelDoAbastecimento == "todos"
      ? "todos os combustíveis" : estado.filtroDeCombustivelDoAbastecimento) +
    " · Busca: " + (estado.buscaNoAbastecimento || "sem busca") +
    " · Período do gráfico: " + dadosDoGrafico.periodo.nome +
    " · Moeda: " + moedaEscolhida();

  var html = "<html><head><title>Dashboard do Abastecimento</title><style>" +
    "@page{size:landscape;margin:8mm}" +
    "*{-webkit-print-color-adjust:exact;print-color-adjust:exact}" +
    "body{font-family:Arial,sans-serif;margin:0;color:#111}" +
    "h1{font-size:20px;margin:0 0 4px}h2{font-size:14px;margin:0 0 8px}" +
    ".cabecalho{color:#444;font-size:12px;margin-bottom:12px}" +
    ".cartoes{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}" +
    ".cartao{flex:1 1 120px;border:1px solid #999;border-radius:10px;padding:7px 10px}" +
    ".cartao small{display:block;color:#555;text-align:center}" +
    ".cartao b{display:block;text-align:center;font-size:17px;white-space:nowrap}" +
    ".grade{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}" +
    ".painel{flex:1 1 300px;border:1px solid #999;border-radius:10px;padding:9px}" +
    ".painel-largo{flex-basis:100%}" +
    ".linha{display:grid;grid-template-columns:minmax(80px,150px) 1fr auto;" +
    "gap:8px;align-items:center;margin:6px 0;font-size:12px}" +
    ".trilho{background:#eee;border-radius:6px;height:14px;overflow:hidden}" +
    ".preenchimento{height:100%;border-radius:6px}" +
    ".grafico{display:flex;gap:4px;align-items:end;height:110px}" +
    ".grupo{flex:1;display:flex;flex-direction:column;align-items:center;min-width:0}" +
    ".par{display:flex;gap:2px;align-items:end;height:64px;width:100%}" +
    ".coluna{flex:1;min-height:1px;border-radius:3px 3px 0 0}" +
    ".rotulo{font-size:10px;color:#444;margin-top:4px}" +
    ".valores{font-size:8px;color:#666;text-align:center;line-height:1.5}" +
    ".legenda{font-size:11px;color:#444;margin-top:8px}" +
    ".quadradinho{display:inline-block;width:10px;height:10px;border-radius:3px;" +
    "margin:0 4px 0 12px}" +
    "table{width:100%;border-collapse:collapse;font-size:11px;table-layout:fixed}" +
    "th,td{border:1px solid #999;padding:4px 7px;text-align:center;vertical-align:middle;overflow-wrap:anywhere}" +
    "th{background:#eee;text-align:center}" +
    ".painel,.cartao,tr{page-break-inside:avoid}" +
    "</style></head><body>" +
    "<h1>Dashboard do Abastecimento — Sistema de Gestão de Obra</h1>" +
    '<div class="cabecalho">Gerado em ' +
    new Date().toLocaleString("pt-BR") + " · " + escaparTexto(filtrosAplicados) +
    "</div>" +
    '<div class="cartoes">' + cartoes + "</div>" +
    '<div class="grade">' +
    painel("Gasto por veículo/equipamento", dados.gastoPorVeiculo, "#d9552c",
      formatarDinheiro) +
    painel("Litros por combustível", dados.litrosPorCombustivel, "#2f7df6",
      function (valor) { return formatarNumero(valor, 2) + " L"; }) +
    painel("Gasto por posto", dados.gastoPorPosto, "#2f9e6e", formatarDinheiro) +
    painel("Consumo médio por veículo", dados.consumoPorVeiculo, "#8b5cf6",
      function (valor) { return formatarNumero(valor, 2) + " km/L"; }) +
    '<div class="painel painel-largo"><h2>Gasto com abastecimento — ' +
    escaparTexto(dadosDoGrafico.periodo.nome) + '</h2><div class="grafico">' +
    colunasDoPeriodo + '</div><div class="legenda">' +
    '<span class="quadradinho" style="background:#d9552c"></span>Gasto' +
    "</div></div></div>" +
    "<h2>Abastecimentos</h2><table><thead><tr>" +
    "<th>Data</th><th>Veículo/Equipamento</th><th>Código/Placa</th>" +
    "<th>Combustível</th><th>Litros</th>" +
    "<th>Valor do litro (" + simboloDaMoeda() + ")</th>" +
    "<th>Valor total (" + simboloDaMoeda() + ")</th><th>Posto</th>" +
    "</tr></thead><tbody>" + linhasDosAbastecimentos + "</tbody></table>" +
    "</body></html>";
  var janela = window.open("", "_blank");
  janela.document.write(html);
  janela.document.close();
  janela.print();
}

// ===== Meus dados: exportar e importar o .json =====
// Todas as chaves que o sistema guarda no aparelho
var chavesDosDados = [
  "itensDoEstoque", "movimentosDoEstoque", "tiposDeMaterial",
  "unidadesDeMedida", "moedaDoSistema", "temaDoSistema", "larguraDaBarra",
  "largurasDasColunas", "modulosApagados", "modulosPersonalizados",
  "obrasCadastradas", "entregasDeFerramentas", "abastecimentos", "combustiveis",
  "requisicoesDeEpi", "entregasDeEpi", "ordensDeServico", "analisesDeRisco",
  "permissoesDeTrabalho", "dialogosDeSeguranca", "asos", "treinamentos",
  "comunicacoesDeAcidente", "documentosDaEmpresa", "nomeDaEmpresa",
  "lancamentosDoCaixa", "notasForaDoCaixa", "itensDoOrcamento", "recibosEmitidos",
  "medicoesDaObra", "refeicoesDosColaboradores", "limpezasRegistradas",
  "colaboradoresDasRefeicoes", "precosDasRefeicoes", "tiposDeRecibo",
  "etapasDoCronograma", "concretagensRegistradas", "solicitacoesDeCompra",
  "relatoriosDiariosDaObra", "equipesDoRdo", "camposCongeladosDoRdo"
];

// Salva todos os dados num arquivo, para levar a outro computador
function salvarDados() {
  var dados = {};
  chavesDosDados.forEach(function (chave) {
    var valor = localStorage.getItem(chave);
    if (valor !== null) dados[chave] = valor;
  });
  var arquivo = {
    sistema: "sistema-de-gestao-de-obra",
    exportadoEm: new Date().toISOString(),
    dados: dados
  };
  var hoje = new Date();
  var dataDoArquivo = hoje.getFullYear() + "-" +
    String(hoje.getMonth() + 1).padStart(2, "0") + "-" +
    String(hoje.getDate()).padStart(2, "0");
  var ligacao = document.createElement("a");
  ligacao.href = URL.createObjectURL(new Blob(
    [JSON.stringify(arquivo, null, 2)], { type: "application/json" }));
  ligacao.download = "dados-gestao-de-obra-" + dataDoArquivo + ".json";
  ligacao.click();
  URL.revokeObjectURL(ligacao.href);
}

// Confere se o arquivo é mesmo um backup deste sistema
function arquivoDeDadosValido(arquivo) {
  if (!arquivo || arquivo.sistema != "sistema-de-gestao-de-obra") return false;
  if (!arquivo.dados || typeof arquivo.dados != "object") return false;
  var chavesDoArquivo = Object.keys(arquivo.dados);
  if (chavesDoArquivo.length == 0) return false;
  return chavesDoArquivo.every(function (chave) {
    if (chavesDosDados.indexOf(chave) == -1) return false;
    if (typeof arquivo.dados[chave] != "string") return false;
    if (chave == "moedaDoSistema" || chave == "larguraDaBarra" ||
        chave == "nomeDaEmpresa") return true;
    try { JSON.parse(arquivo.dados[chave]); return true; }
    catch (erro) { return false; }
  });
}

// Texto canônico do registro, para reconhecer registros idênticos
function textoCanonicoDoRegistro(registro) {
  if (Array.isArray(registro)) {
    return "[" + registro.map(textoCanonicoDoRegistro).join(",") + "]";
  }
  if (registro && typeof registro == "object") {
    return "{" + Object.keys(registro).sort().map(function (chave) {
      return JSON.stringify(chave) + ":" +
        textoCanonicoDoRegistro(registro[chave]);
    }).join(",") + "}";
  }
  return JSON.stringify(registro);
}

// Registros do arquivo que ainda não existem neste computador
function registrosNovosDoArquivo(atuais, doArquivo, campoIgnorado) {
  function textoDoRegistro(registro) {
    if (!campoIgnorado || !registro || typeof registro != "object") {
      return textoCanonicoDoRegistro(registro);
    }
    var copia = Object.assign({}, registro);
    delete copia[campoIgnorado];
    return textoCanonicoDoRegistro(copia);
  }
  var conhecidos = {};
  atuais.forEach(function (registro) {
    conhecidos[textoDoRegistro(registro)] = true;
  });
  return doArquivo.filter(function (registro) {
    var texto = textoDoRegistro(registro);
    if (conhecidos[texto]) return false;
    conhecidos[texto] = true;
    return true;
  });
}

// Lista guardada numa chave, ou lista vazia se não houver
function listaGuardadaNaChave(dados, chave) {
  if (!dados || !(chave in dados)) return [];
  try {
    var lista = JSON.parse(dados[chave]);
    return Array.isArray(lista) ? lista : [];
  } catch (erro) { return []; }
}

// O registro do arquivo é do mesmo item do estoque
function mesmoItemDoEstoque(itemAtual, itemDoArquivo) {
  if (itemAtual.codigo && itemDoArquivo.codigo) {
    return String(itemAtual.codigo) == String(itemDoArquivo.codigo);
  }
  return String(itemAtual.descricao || "").toLowerCase() ==
    String(itemDoArquivo.descricao || "").toLowerCase();
}

// Junta os itens somando só o efeito dos lançamentos novos do arquivo
function juntarItensDoEstoque(atuais, doArquivo, lancamentosNovos) {
  var itens = atuais.map(function (item) {
    return Object.assign({}, item);
  });
  doArquivo.forEach(function (itemDoArquivo) {
    var existente = itens.find(function (item) {
      return mesmoItemDoEstoque(item, itemDoArquivo);
    });
    if (!existente) {
      itens.push(Object.assign({}, itemDoArquivo));
      return;
    }
    lancamentosNovos.forEach(function (lancamento) {
      if (!mesmoItemDoEstoque(existente, lancamento)) return;
      if (lancamento.tipo == "entrada") {
        existente.entrada = (Number(existente.entrada) || 0) +
          (Number(lancamento.quantidade) || 0);
      } else {
        existente.saida = (Number(existente.saida) || 0) +
          (Number(lancamento.quantidade) || 0);
      }
    });
  });
  return itens;
}

// Lançamentos novos que mexem no saldo: movimentos e entregas abertas
function lancamentosNovosQueMexemNoSaldo(dadosAtuais, dadosDoArquivo) {
  var movimentosNovos = registrosNovosDoArquivo(
    listaGuardadaNaChave(dadosAtuais, "movimentosDoEstoque"),
    listaGuardadaNaChave(dadosDoArquivo, "movimentosDoEstoque"));
  var identificadoresDosMovimentos = {};
  movimentosNovos.forEach(function (movimento) {
    if (movimento.identificadorDoLancamento) {
      identificadoresDosMovimentos[movimento.identificadorDoLancamento] = true;
    }
  });
  var entregasNovas = registrosNovosDoArquivo(
    listaGuardadaNaChave(dadosAtuais, "entregasDeEpi"),
    listaGuardadaNaChave(dadosDoArquivo, "entregasDeEpi"))
    .concat(registrosNovosDoArquivo(
      listaGuardadaNaChave(dadosAtuais, "entregasDeFerramentas"),
      listaGuardadaNaChave(dadosDoArquivo, "entregasDeFerramentas")))
    .filter(function (entrega) {
      return entrega.situacao != "devolvida" && !entrega.dataDevolucao &&
        !identificadoresDosMovimentos[entrega.identificadorDoLancamento];
    })
    .map(function (entrega) {
      return Object.assign({}, entrega, { tipo: "saida" });
    });
  return movimentosNovos.concat(entregasNovas);
}

// Número repetido de ordem, APR ou RDO novo ganha o próximo
function renumerarRegistrosNovos(atuais, novos, campoDoNumero) {
  var maiorNumero = atuais.reduce(function (maior, registro) {
    return Math.max(maior, Number(registro[campoDoNumero]) || 0);
  }, 0);
  var numerosUsados = {};
  atuais.forEach(function (registro) {
    numerosUsados[Number(registro[campoDoNumero]) || 0] = true;
  });
  return novos.map(function (registro) {
    var copia = Object.assign({}, registro);
    if (numerosUsados[Number(copia[campoDoNumero]) || 0]) {
      maiorNumero += 1;
      copia[campoDoNumero] = maiorNumero;
    }
    numerosUsados[Number(copia[campoDoNumero]) || 0] = true;
    maiorNumero = Math.max(maiorNumero, Number(copia[campoDoNumero]) || 0);
    return copia;
  });
}

// Junta os dados do arquivo aos atuais, sem apagar nem duplicar
function juntarDadosDoArquivo(dadosAtuais, dadosDoArquivo) {
  var chavesDeAjuste = ["moedaDoSistema", "larguraDaBarra",
    "nomeDaEmpresa", "modulosApagados"];
  var chavesDeListaSimples = ["tiposDeMaterial", "unidadesDeMedida",
    "obrasCadastradas", "combustiveis", "tiposDeRecibo", "equipesDoRdo"];
  var camposDeNumero = { ordensDeServico: "numeroDaOrdem",
    analisesDeRisco: "numeroDaApr",
    relatoriosDiariosDaObra: "numeroDoRdo" };
  var lancamentosNovos = lancamentosNovosQueMexemNoSaldo(
    dadosAtuais, dadosDoArquivo);
  var dadosJuntados = {};
  chavesDosDados.forEach(function (chave) {
    var atual = dadosAtuais[chave];
    var doArquivo = dadosDoArquivo[chave];
    if (doArquivo === undefined) {
      if (atual !== undefined) dadosJuntados[chave] = atual;
      return;
    }
    if (atual === undefined) {
      dadosJuntados[chave] = doArquivo;
      return;
    }
    if (chavesDeAjuste.indexOf(chave) != -1) {
      dadosJuntados[chave] = atual;
      return;
    }
    if (chave == "largurasDasColunas" ||
        chave == "camposCongeladosDoRdo") {
      var objetoDoArquivo = JSON.parse(doArquivo);
      var objetoAtual = JSON.parse(atual);
      var objetoJuntado = Object.assign({},
        objetoDoArquivo && typeof objetoDoArquivo == "object" &&
          !Array.isArray(objetoDoArquivo) ? objetoDoArquivo : {},
        objetoAtual && typeof objetoAtual == "object" &&
          !Array.isArray(objetoAtual) ? objetoAtual : {});
      dadosJuntados[chave] = JSON.stringify(objetoJuntado);
      return;
    }
    var listaAtual = listaGuardadaNaChave(dadosAtuais, chave);
    var listaDoArquivo = listaGuardadaNaChave(dadosDoArquivo, chave);
    if (chave == "itensDoEstoque") {
      dadosJuntados[chave] = JSON.stringify(juntarItensDoEstoque(
        listaAtual, listaDoArquivo, lancamentosNovos));
      return;
    }
    var novos = registrosNovosDoArquivo(listaAtual, listaDoArquivo,
      camposDeNumero[chave]);
    if (chave == "limpezasRegistradas") {
      var identificadoresAtuais = {};
      listaAtual.forEach(function (limpeza) {
        if (limpeza.identificadorDaLimpeza) {
          identificadoresAtuais[limpeza.identificadorDaLimpeza] = true;
        }
      });
      novos = novos.filter(function (limpeza) {
        return !limpeza.identificadorDaLimpeza ||
          !identificadoresAtuais[limpeza.identificadorDaLimpeza];
      });
    }
    if (chave == "solicitacoesDeCompra") {
      var solicitacoesAtuais = {};
      listaAtual.forEach(function (solicitacao) {
        if (solicitacao.identificadorDaSolicitacao) {
          solicitacoesAtuais[solicitacao.identificadorDaSolicitacao] = true;
        }
      });
      novos = novos.filter(function (solicitacao) {
        return !solicitacao.identificadorDaSolicitacao ||
          !solicitacoesAtuais[solicitacao.identificadorDaSolicitacao];
      });
    }
    if (chave == "recibosEmitidos") {
      var limpezasComRecibo = {};
      listaAtual.forEach(function (recibo) {
        if (recibo.identificadorDaLimpeza) {
          limpezasComRecibo[recibo.identificadorDaLimpeza] = true;
        }
      });
      novos = novos.filter(function (recibo) {
        return !recibo.identificadorDaLimpeza ||
          !limpezasComRecibo[recibo.identificadorDaLimpeza];
      });
    }
    if (chave == "lancamentosDoCaixa") {
      var origensVinculadasAtuais = {};
      listaAtual.forEach(function (lancamento) {
        if (/^(Recibo nº |Limpeza )/.test(String(lancamento.origem || ""))) {
          origensVinculadasAtuais[lancamento.origem] = true;
        }
      });
      novos = novos.filter(function (lancamento) {
        return !origensVinculadasAtuais[lancamento.origem];
      });
    }
    if (chavesDeListaSimples.indexOf(chave) != -1) {
      var conhecidos = {};
      listaAtual.forEach(function (valor) {
        conhecidos[String(valor).toLowerCase()] = true;
      });
      novos = listaDoArquivo.filter(function (valor) {
        var texto = String(valor).toLowerCase();
        if (conhecidos[texto]) return false;
        conhecidos[texto] = true;
        return true;
      });
    }
    if (camposDeNumero[chave]) {
      novos = renumerarRegistrosNovos(listaAtual, novos,
        camposDeNumero[chave]);
    }
    dadosJuntados[chave] = JSON.stringify(listaAtual.concat(novos));
  });
  return dadosJuntados;
}

// Dados atuais deste computador, no mesmo formato do arquivo
function dadosAtuaisDoComputador() {
  var dados = {};
  chavesDosDados.forEach(function (chave) {
    var valor = localStorage.getItem(chave);
    if (valor !== null) dados[chave] = valor;
  });
  return dados;
}

// Grava os dados escolhidos e redesenha a tela
function gravarDadosAbertos(dados, mensagem) {
  chavesDosDados.forEach(function (chave) {
    if (chave in dados) localStorage.setItem(chave, dados[chave]);
    else localStorage.removeItem(chave);
  });
  aplicarLarguraDaBarra();
  desenharTela();
  alert(mensagem);
}

// Janela para escolher adicionar, substituir ou cancelar
function perguntarComoAbrirDados(dadosDoArquivo) {
  var fundo = document.createElement("div");
  fundo.className = "fundo-da-janela-de-dados";
  fundo.innerHTML =
    '<div class="janela-de-dados" role="dialog" aria-modal="true">' +
    "<h2>Abrir dados do arquivo</h2>" +
    "<p><b>Adicionar aos dados atuais</b> junta os registros do arquivo " +
    "com os deste computador, sem apagar nada e sem duplicar registro " +
    "igual.</p>" +
    "<p><b>Substituir tudo</b> apaga os dados deste computador e deixa " +
    "só os do arquivo.</p>" +
    '<div class="botoes-da-janela-de-dados">' +
    '<button class="botao-adicionar-dados">Adicionar aos dados atuais</button>' +
    '<button class="botao-substituir-dados">Substituir tudo</button>' +
    '<button class="botao-cancelar-dados">Cancelar</button>' +
    "</div></div>";
  document.body.appendChild(fundo);
  function fecharJanela() { fundo.remove(); }
  fundo.querySelector(".botao-adicionar-dados").onclick = function () {
    fecharJanela();
    gravarDadosAbertos(
      juntarDadosDoArquivo(dadosAtuaisDoComputador(), dadosDoArquivo),
      "Dados adicionados. Nada foi apagado nem duplicado.");
  };
  fundo.querySelector(".botao-substituir-dados").onclick = function () {
    fecharJanela();
    gravarDadosAbertos(dadosDoArquivo,
      "Dados abertos. O sistema já está com os dados do arquivo.");
  };
  fundo.querySelector(".botao-cancelar-dados").onclick = fecharJanela;
  fundo.onclick = function (evento) {
    if (evento.target == fundo) fecharJanela();
  };
}

// Abre o arquivo de dados perguntando adicionar ou substituir
function abrirDados(campoDoArquivo) {
  var arquivoEscolhido = campoDoArquivo.files[0];
  campoDoArquivo.value = "";
  if (!arquivoEscolhido) return;
  var leitor = new FileReader();
  leitor.onload = function () {
    var arquivo;
    try { arquivo = JSON.parse(leitor.result); }
    catch (erro) { arquivo = null; }
    if (!arquivoDeDadosValido(arquivo)) {
      alert("Esse arquivo não é um backup do Sistema de Gestão de Obra. Nada foi alterado.");
      return;
    }
    perguntarComoAbrirDados(arquivo.dados);
  };
  leitor.readAsText(arquivoEscolhido);
}

// Aplica a largura da barra lateral guardada nos dados
function aplicarLarguraDaBarra() {
  var largura = localStorage.getItem("larguraDaBarra");
  if (!largura) {
    barraLateral.style.width = "";
    barraLateral.classList.remove("recolhida");
    return;
  }
  barraLateral.style.width = largura + "px";
  barraLateral.classList.toggle("recolhida", parseInt(largura) <= 90);
}

// Planilha em branco para imprimir e preencher à mão, com assinatura
function gerarPlanilhaEmBranco() {
  var colunas = ["Descrição", "Código", "Nome do colaborador", "Qtd",
    "Valor unitário", "Entrega",
    "Devolução", "Assinatura"];
  var larguras = [28, 10, 18, 6, 12, 10, 10, 16];
  var linhasEmBranco = "";
  for (var linha = 0; linha < 20; linha++) {
    linhasEmBranco += "<tr>" + colunas.map(function () { return "<td>&nbsp;</td>"; }).join("") + "</tr>";
  }
  var html = "<html><head><title>Entrega de ferramentas</title><style>" +
    "@page{size:landscape;margin:12mm}" +
    "body{font-family:Arial,sans-serif;margin:0}h1{font-size:20px}" +
    "table{width:100%;border-collapse:collapse;font-size:12px;table-layout:fixed}" +
    "th,td{border:1px solid #999;padding:7px 8px;text-align:center}" +
    "th{background:#eee}</style></head><body>" +
    "<h1>Entrega de ferramentas</h1><table><colgroup>" +
    larguras.map(function (largura) {
      return '<col style="width:' + largura + '%">';
    }).join("") + "</colgroup><thead><tr>" +
    colunas.map(function (coluna) { return "<th>" + coluna + "</th>"; }).join("") +
    "</tr></thead><tbody>" + linhasEmBranco + "</tbody></table></body></html>";
  var janela = window.open("", "_blank");
  janela.document.write(html);
  janela.document.close();
  janela.print();
}

// Texto do usuário seguro para entrar no HTML de impressão
function escaparTexto(texto) {
  return String(texto == null ? "" : texto)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// O movimento ou entrega pertence a algum item da lista filtrada
function pertenceAosItens(registro, itens) {
  return itens.some(function (item) {
    return item.codigo && item.codigo == registro.codigo ||
      item.descricao.toLowerCase() == String(registro.descricao || "").toLowerCase();
  });
}

// Dashboard do estoque em PDF, respeitando os filtros do painel
function gerarDashboardEmPdf() {
  var itens = itensComMovimentacao(carregarItens()).filter(function (item) {
    var passaNoTipo = estado.filtroDeTipo == "todos" || item.tipo == estado.filtroDeTipo;
    var passaNaBusca = item.descricao.toLowerCase()
      .includes(estado.buscaNoEstoque.toLowerCase());
    return passaNoTipo && passaNaBusca;
  });
  var movimentos = carregarMovimentos().filter(function (movimento) {
    return pertenceAosItens(movimento, itens);
  });
  var totalDeEntradas = 0, totalDeSaidas = 0, valorGeral = 0;
  itens.forEach(function (item) {
    totalDeEntradas += item.entrada;
    totalDeSaidas += item.saida;
    valorGeral += valorTotalDoItem(item);
  });
  var quantidadeTransferida = 0, valorTransferido = 0;
  movimentos.forEach(function (movimento) {
    if (movimento.tipo != "transferencia") return;
    quantidadeTransferida += movimento.quantidade;
    valorTransferido += movimento.quantidade * valorUnitarioPeloCodigo(movimento);
  });
  var quantidadeEmprestada = carregarEntregasDeFerramentas()
    .filter(function (entrega) {
      return entrega.situacao == "emprestada" && pertenceAosItens(entrega, itens);
    })
    .reduce(function (total, entrega) { return total + entrega.quantidade; }, 0);

  // Uma barra horizontal do dashboard impresso
  function barra(nome, valor, maiorValor, cor, textoDoValor) {
    var largura = Math.round(valor / Math.max(maiorValor, 1) * 100);
    return '<div class="linha"><span class="nome">' + escaparTexto(nome) + "</span>" +
      '<div class="trilho"><div class="preenchimento" style="width:' + largura +
      "%;background:" + cor + '"></div></div>' +
      "<b>" + escaparTexto(textoDoValor == null ? valor : textoDoValor) + "</b></div>";
  }

  var cartoes = [
    ["Valor total em estoque", formatarDinheiro(valorGeral)],
    ["Itens cadastrados", itens.length],
    ["Quantidade total que entrou", totalDeEntradas],
    ["Quantidade total que saiu", totalDeSaidas],
    ["Balanço de quantidades (entrou − saiu)", totalDeEntradas - totalDeSaidas],
    ["Transferido para outras obras (" + formatarDinheiro(valorTransferido) + ")",
      quantidadeTransferida],
    ["Ferramentas emprestadas", quantidadeEmprestada]
  ].map(function (cartao) {
    return '<div class="cartao"><small>' + escaparTexto(cartao[0]) + "</small><b>" +
      escaparTexto(cartao[1]) + "</b></div>";
  }).join("");

  var maiorTotal = Math.max(totalDeEntradas, totalDeSaidas, quantidadeTransferida, 1);
  var relacao = barra("Entradas", totalDeEntradas, maiorTotal, "#2f9e6e") +
    barra("Saídas", totalDeSaidas, maiorTotal, "#d9552c") +
    barra("Transferências", quantidadeTransferida, maiorTotal, "#2f7df6");

  var itensQueMaisSaem = itens.slice()
    .sort(function (a, b) { return b.saida - a.saida; }).slice(0, 5)
    .filter(function (item) { return item.saida > 0; });
  var maiorSaida = itensQueMaisSaem.length ? itensQueMaisSaem[0].saida : 1;
  var maisSaem = itensQueMaisSaem.length
    ? itensQueMaisSaem.map(function (item) {
        return barra(item.descricao, item.saida, maiorSaida, "#d9552c");
      }).join("")
    : "<p>Nenhuma saída registrada ainda.</p>";

  var valorPorTipo = {};
  itens.forEach(function (item) {
    valorPorTipo[item.tipo] = (valorPorTipo[item.tipo] || 0) + valorTotalDoItem(item);
  });
  var maiorValorPorTipo = Math.max.apply(null, Object.values(valorPorTipo).concat([1]));
  var porTipo = Object.keys(valorPorTipo).map(function (tipo) {
    return barra(tipo, valorPorTipo[tipo], maiorValorPorTipo, "#666",
      formatarDinheiro(valorPorTipo[tipo]));
  }).join("") || "<p>Nenhum material nesse filtro.</p>";

  var dadosDoGrafico = gruposDoGraficoPorPeriodo(movimentos);
  var colunasDoPeriodo = dadosDoGrafico.grupos.map(function (grupo) {
    function coluna(valor, cor, rotulo) {
      var altura = Math.round(valor / dadosDoGrafico.maiorValor * 100);
      return '<div class="coluna" title="' + rotulo + ": " + formatarDinheiro(valor) +
        '" style="height:' + altura + "%;background:" + cor + '"></div>';
    }
    return '<div class="grupo"><div class="par">' +
      coluna(grupo.entrada, "#2f9e6e", "Entradas") +
      coluna(grupo.saida, "#d9552c", "Saídas") +
      coluna(grupo.transferencia, "#2f7df6", "Transferências") +
      '</div><span class="rotulo">' + escaparTexto(grupo.rotulo) + "</span>" +
      '<span class="valores">' +
      (dadosDoGrafico.periodo.chave == "dia" &&
        !grupo.entrada && !grupo.saida && !grupo.transferencia
        ? "" : formatarDinheiro(grupo.entrada) + "<br>" +
          formatarDinheiro(grupo.saida) + "<br>" +
          formatarDinheiro(grupo.transferencia)) + "</span></div>";
  }).join("");

  var linhasDosMateriais = itens.map(function (item) {
    return "<tr><td>" + escaparTexto(item.descricao) + "</td><td>" +
      escaparTexto(item.tipo) + "</td><td>" + escaparTexto(item.codigo || "") +
      "</td><td>" + escaparTexto(item.unidade) + "</td><td>" + item.entrada +
      "</td><td>" + item.saida + "</td><td><b>" + saldoDoItem(item) +
      "</b></td><td>" + formatarDinheiro(item.valorUnitario) + "</td><td>" +
      formatarDinheiro(valorTotalDoItem(item)) + "</td></tr>";
  }).join("") || '<tr><td colspan="9">Nenhum material passa nesse filtro.</td></tr>';

  var filtrosAplicados = "Tipo: " +
    (estado.filtroDeTipo == "todos" ? "todos os tipos" : estado.filtroDeTipo) +
    " · Busca: " + (estado.buscaNoEstoque || "sem busca") +
    " · Período do gráfico: " + dadosDoGrafico.periodo.nome +
    " · Moeda: " + moedaEscolhida();

  var html = "<html><head><title>Dashboard do Estoque</title><style>" +
    "@page{size:landscape;margin:8mm}" +
    "*{-webkit-print-color-adjust:exact;print-color-adjust:exact}" +
    "body{font-family:Arial,sans-serif;margin:0;color:#111}" +
    "h1{font-size:20px;margin:0 0 4px}h2{font-size:14px;margin:0 0 8px}" +
    ".cabecalho{color:#444;font-size:12px;margin-bottom:12px}" +
    ".cartoes{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}" +
    ".cartao{flex:1 1 120px;border:1px solid #999;border-radius:10px;padding:7px 10px}" +
    ".cartao small{display:block;color:#555;text-align:center}" +
    ".cartao b{display:block;text-align:center;font-size:17px;white-space:nowrap}" +
    ".grade{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}" +
    ".painel{flex:1 1 300px;border:1px solid #999;border-radius:10px;padding:9px}" +
    ".painel-largo{flex-basis:100%}" +
    ".linha{display:grid;grid-template-columns:minmax(80px,150px) 1fr auto;" +
    "gap:8px;align-items:center;margin:6px 0;font-size:12px}" +
    ".trilho{background:#eee;border-radius:6px;height:14px;overflow:hidden}" +
    ".preenchimento{height:100%;border-radius:6px}" +
    ".grafico{display:flex;gap:4px;align-items:end;height:110px}" +
    ".grupo{flex:1;display:flex;flex-direction:column;align-items:center;min-width:0}" +
    ".par{display:flex;gap:2px;align-items:end;height:64px;width:100%}" +
    ".coluna{flex:1;min-height:1px;border-radius:3px 3px 0 0}" +
    ".rotulo{font-size:10px;color:#444;margin-top:4px}" +
    ".valores{font-size:8px;color:#666;text-align:center;line-height:1.5}" +
    ".legenda{font-size:11px;color:#444;margin-top:8px}" +
    ".quadradinho{display:inline-block;width:10px;height:10px;border-radius:3px;" +
    "margin:0 4px 0 12px}" +
    "table{width:100%;border-collapse:collapse;font-size:11px;table-layout:fixed}" +
    "th,td{border:1px solid #999;padding:4px 7px;text-align:center;vertical-align:middle;overflow-wrap:anywhere}" +
    "th{background:#eee;text-align:center}" +
    ".painel,.cartao,tr{page-break-inside:avoid}" +
    "</style></head><body>" +
    "<h1>Dashboard do Estoque — Sistema de Gestão de Obra</h1>" +
    '<div class="cabecalho">Gerado em ' +
    new Date().toLocaleString("pt-BR") + " · " + escaparTexto(filtrosAplicados) +
    "</div>" +
    '<div class="cartoes">' + cartoes + "</div>" +
    '<div class="grade">' +
    '<div class="painel"><h2>Entrada x Saída x Transferência</h2>' + relacao + "</div>" +
    '<div class="painel"><h2>Itens que mais saem</h2>' + maisSaem + "</div>" +
    '<div class="painel"><h2>Valor em estoque por tipo</h2>' + porTipo + "</div>" +
    '<div class="painel painel-largo"><h2>Valor de entrada, saída e transferência — ' +
    escaparTexto(dadosDoGrafico.periodo.nome) + '</h2><div class="grafico">' +
    colunasDoPeriodo + '</div><div class="legenda">' +
    '<span class="quadradinho" style="background:#2f9e6e"></span>Entradas' +
    '<span class="quadradinho" style="background:#d9552c"></span>Saídas' +
    '<span class="quadradinho" style="background:#2f7df6"></span>Transferências' +
    "</div></div></div>" +
    "<h2>Materiais</h2><table><thead><tr>" +
    "<th>Descrição</th><th>Tipo</th><th>Código</th><th>Unidade</th>" +
    "<th>Entrada</th><th>Saída</th><th>Total</th>" +
    "<th>Valor unitário (" + simboloDaMoeda() + ")</th>" +
    "<th>Valor total (" + simboloDaMoeda() + ")</th>" +
    "</tr></thead><tbody>" + linhasDosMateriais + "</tbody></table>" +
    "</body></html>";
  var janela = window.open("", "_blank");
  janela.document.write(html);
  janela.document.close();
  janela.print();
}

// Excel com abas prontas para o Power BI importar e montar o dashboard
function gerarDadosParaPowerBi() {
  var nomesDosTipos = { entrada: "Entrada", saida: "Saída", transferencia: "Transferência" };
  var linhasDeMateriais = [["Descrição", "Tipo", "Código", "Unidade", "Entrada",
    "Saída", "Total", "Valor unitário", "Valor total"]];
  itensComMovimentacao(carregarItens()).forEach(function (item) {
    linhasDeMateriais.push([item.descricao, item.tipo, { texto: item.codigo || "" },
      item.unidade, item.entrada, item.saida, saldoDoItem(item),
      item.valorUnitario, valorTotalDoItem(item)]);
  });

  var linhasDeMovimentos = [["Tipo", "Descrição", "Código", "Tipo do material",
    "Unidade", "Quantidade", "Valor unitário", "Valor", "Colaborador",
    "Obra de origem", "Obra de destino", "Data", "Hora"]];
  carregarMovimentos().forEach(function (movimento) {
    var valorUnitario = valorUnitarioPeloCodigo(movimento);
    var quando = new Date(movimento.dataEHora);
    linhasDeMovimentos.push([
      nomesDosTipos[movimento.tipo] || movimento.tipo,
      movimento.descricao, { texto: movimento.codigo || "" },
      movimento.tipoDoMaterial || "", movimento.unidade || "",
      movimento.quantidade, valorUnitario, movimento.quantidade * valorUnitario,
      movimento.colaborador || movimento.responsavel || "",
      movimento.obraDeOrigem || "", movimento.obraDeDestino || "",
      isNaN(quando) ? "" : quando.getFullYear() + "-" +
        String(quando.getMonth() + 1).padStart(2, "0") + "-" +
        String(quando.getDate()).padStart(2, "0"),
      isNaN(quando) ? "" : String(quando.getHours()).padStart(2, "0") + ":" +
        String(quando.getMinutes()).padStart(2, "0")
    ]);
  });

  var linhasDeFerramentas = [["Descrição", "Código", "Nome do colaborador",
    "Quantidade", "Valor unitário", "Valor", "Data da entrega",
    "Data de devolução", "Situação"]];
  carregarEntregasDeFerramentas().forEach(function (entrega) {
    var valorUnitario = valorUnitarioPeloCodigo(entrega);
    linhasDeFerramentas.push([entrega.descricao, { texto: entrega.codigo || "" },
      entrega.colaborador || "", entrega.quantidade, valorUnitario,
      entrega.quantidade * valorUnitario,
      String(entrega.dataEntrega || "").slice(0, 10),
      String(entrega.dataDevolucao || "").slice(0, 10),
      entrega.situacao == "devolvida" ? "Devolvida" : "Emprestada"]);
  });

  var arquivo = montarArquivoExcel([
    { nome: "Materiais", linhas: linhasDeMateriais },
    { nome: "Movimentos", linhas: linhasDeMovimentos },
    { nome: "Ferramentas", linhas: linhasDeFerramentas }
  ]);
  var ligacao = document.createElement("a");
  ligacao.href = URL.createObjectURL(arquivo);
  ligacao.download = "dados-power-bi-" + dataDeHoje() + ".xlsx";
  ligacao.click();
  URL.revokeObjectURL(ligacao.href);
}


// ===== 4. Segurança: base comum dos temas =====

// Registros de um módulo da Segurança, guardados no aparelho
function carregarRegistrosDaSeguranca(chave) {
  return lerJSONSeguro(localStorage.getItem(chave), [], chave);
}

function salvarRegistrosDaSeguranca(chave, registros) {
  localStorage.setItem(chave, JSON.stringify(registros));
}

// Texto de um campo do formulário, já sem espaços das pontas
function textoDoCampoDaSeguranca(idDoCampo) {
  var campo = document.getElementById(idDoCampo);
  return campo ? campo.value.trim() : "";
}

// Cartões de resumo no topo da tela, esticando sem espaço vazio
function desenharResumoDaSeguranca(cartoes) {
  return '<div class="resumo-do-estoque">' + cartoes.map(function (cartao) {
    return '<div class="cartao-de-resumo"><small>' + cartao.rotulo +
      "</small><b>" + cartao.valor + "</b></div>";
  }).join("") + "</div>";
}

// Registros cuja data cai no mês atual
function registrosDoMesDaSeguranca(registros, campoDaData) {
  var hoje = new Date();
  return registros.filter(function (registro) {
    var data = String(registro[campoDaData] || "").slice(0, 10);
    return data.slice(0, 7) == hoje.getFullYear() + "-" +
      String(hoje.getMonth() + 1).padStart(2, "0");
  });
}

// Situação de uma validade: vencido, vencendo em 30 dias ou em dia
function situacaoDaValidade(validade) {
  if (!validade) return { rotulo: "Sem validade", classe: "" };
  var hoje = new Date(dataDeHoje() + "T12:00:00");
  var data = new Date(String(validade).slice(0, 10) + "T12:00:00");
  var dias = Math.round((data - hoje) / 86400000);
  if (dias < 0) return { rotulo: "Vencido", classe: "validade-vencida" };
  if (dias <= 30) return { rotulo: "Vencendo", classe: "validade-vencendo" };
  return { rotulo: "Em dia", classe: "" };
}

// Cartões de vencimento: vencidos, vencendo e total
function cartoesDeVencimentoDaSeguranca(registros, campoDaValidade, rotuloDoTotal) {
  var vencidos = registros.filter(function (registro) {
    return situacaoDaValidade(registro[campoDaValidade]).rotulo == "Vencido";
  }).length;
  var vencendo = registros.filter(function (registro) {
    return situacaoDaValidade(registro[campoDaValidade]).rotulo == "Vencendo";
  }).length;
  return [
    { rotulo: "Vencidos", valor: vencidos },
    { rotulo: "Vencendo em 30 dias", valor: vencendo },
    { rotulo: rotuloDoTotal, valor: registros.length }
  ];
}

// Coluna de texto da tabela da Segurança
function colunaDeTextoDaSeguranca(campo, nome) {
  return { campo: campo, nome: nome,
    valorDoFiltro: function (linha) { return linha.registro[campo] || ""; },
    valorDaOrdenacao: function (linha) { return linha.registro[campo] || ""; } };
}

// Coluna de data da tabela da Segurança
function colunaDeDataDaSeguranca(campo, nome) {
  return { campo: campo, nome: nome,
    valorDoFiltro: function (linha) { return formatarData(linha.registro[campo]); },
    valorDaOrdenacao: function (linha) { return linha.registro[campo] || ""; } };
}

// Coluna de número da tabela da Segurança
function colunaDeNumeroDaSeguranca(campo, nome) {
  return { campo: campo, nome: nome,
    valorDoFiltro: function (linha) { return String(linha.registro[campo] || 0); },
    valorDaOrdenacao: function (linha) { return Number(linha.registro[campo]) || 0; } };
}

// Coluna de situação com os nomes que aparecem na tela
function colunaDeSituacaoDaSeguranca(rotulos) {
  return { campo: "situacao", nome: "Situação",
    valorDoFiltro: function (linha) {
      return rotulos[linha.registro.situacao] || linha.registro.situacao || "";
    },
    valorDaOrdenacao: function (linha) { return linha.registro.situacao || ""; } };
}

// Coluna calculada da situação da validade
function colunaDaSituacaoDaValidade(campoDaValidade) {
  return { campo: "situacaoDaValidade", nome: "Validade",
    valorDoFiltro: function (linha) {
      return situacaoDaValidade(linha.registro[campoDaValidade]).rotulo;
    },
    valorDaOrdenacao: function (linha) {
      return linha.registro[campoDaValidade] || "9999-12-31";
    } };
}

// Célula de texto editável da tabela da Segurança
function celulaDeTextoDaSeguranca(registro, posicao, campo, funcaoDeEditar, desabilitado) {
  return '<td><input value="' +
    escaparTexto(registro[campo] || "").replace(/"/g, "&quot;") +
    '" data-posicao="' + posicao + '" data-campo="' + campo +
    '" onchange="' + funcaoDeEditar + '"' + (desabilitado ? " disabled" : "") + "></td>";
}

// Célula de número editável da tabela da Segurança
function celulaDeNumeroDaSeguranca(registro, posicao, campo, funcaoDeEditar, desabilitado) {
  return '<td><input type="number" min="0" step="any" value="' +
    (Number(registro[campo]) || 0) + '" data-posicao="' + posicao +
    '" data-campo="' + campo + '" onchange="' + funcaoDeEditar + '"' +
    (desabilitado ? " disabled" : "") + "></td>";
}

// Célula de data editável, com destaque se for validade vencida ou vencendo
function celulaDeDataDaSeguranca(registro, posicao, campo, funcaoDeEditar, ehValidade) {
  var situacao = ehValidade ? situacaoDaValidade(registro[campo]) : { classe: "" };
  return '<td class="' + situacao.classe + '"><input type="date" value="' +
    String(registro[campo] || "").slice(0, 10) + '" data-posicao="' + posicao +
    '" data-campo="' + campo + '" onchange="' + funcaoDeEditar + '"></td>';
}

// Célula de lista editável da tabela da Segurança
function celulaDeSelecaoDaSeguranca(registro, posicao, campo, opcoes, funcaoDeEditar) {
  var lista = opcoes.slice();
  if (registro[campo] && lista.indexOf(registro[campo]) == -1) lista.push(registro[campo]);
  return '<td><select data-posicao="' + posicao + '" data-campo="' + campo +
    '" onchange="' + funcaoDeEditar + '">' + lista.map(function (opcao) {
      return "<option" + (opcao == registro[campo] ? " selected" : "") + ">" +
        escaparTexto(opcao) + "</option>";
    }).join("") + "</select></td>";
}

// Tabela da Segurança: filtros estilo Excel, seleção, exportar e apagar
function desenharTabelaDaSeguranca(configuracao) {
  var linhasBase = configuracao.linhasBase || configuracao.registros.map(function (registro, posicao) {
    return { registro: registro, posicao: posicao };
  });
  var linhas = filtrarEOrdenarLinhas(configuracao.tabela, linhasBase, configuracao.colunas);
  var html = '<div class="acoes-da-tabela"><h2>' + configuracao.titulo + "</h2>" +
    '<div class="grupo-de-acoes">';
  if (configuracao.rotuloDoBotaoGerar) {
    html += '<button id="' + configuracao.idDoBotaoGerar +
      '" class="botao-exportar escondido" onclick="' + configuracao.aoGerar + '">' +
      configuracao.rotuloDoBotaoGerar + "</button>";
  }
  if (configuracao.aoGerarPlanilhaEmBranco) {
    html += '<button class="botao-exportar" onclick="' +
      configuracao.aoGerarPlanilhaEmBranco + '">' +
      (configuracao.rotuloDaPlanilhaEmBranco ||
        "Planilha em branco (PDF)") + "</button>";
  }
  html += botoesDeExportar(configuracao.tabela) +
    '<button class="botao-apagar" onclick="' + configuracao.aoApagar +
    '">Apagar selecionadas</button></div></div>';
  if (linhasBase.length == 0) {
    return html + '<div class="estado-vazio">' + configuracao.mensagemVazia + "</div>";
  }
  var colunasDaTabela = desenharColunasDaTabela(configuracao.tabela, configuracao.colunas, true);
  var cabecalho = desenharCabecalhoDaTabela(
    configuracao.tabela, configuracao.colunas, linhasBase, true, true);
  if (configuracao.acoesDaLinha) {
    colunasDaTabela = colunasDaTabela.replace("</colgroup>", '<col style="width:150px"></colgroup>');
    cabecalho = cabecalho.replace("</tr></thead>", "<th>Ações</th></tr></thead>");
  }
  html += '<div class="rolagem-da-tabela"><table class="tabela-de-estoque">' + colunasDaTabela + cabecalho + "<tbody>";
  if (linhas.length == 0) {
    html += '<tr><td colspan="' + (configuracao.colunas.length + 2) +
      '">Nenhum registro passa nesse filtro.</td></tr>';
  }
  linhas.forEach(function (linha) {
    html += '<tr><td><input type="checkbox" class="' + configuracao.classeDeSelecao +
      '" value="' + linha.posicao + '" onchange="atualizarBotaoDaSeguranca(\'' +
      configuracao.classeDeSelecao + "', '" + configuracao.idDoBotaoGerar + '\')"></td>' +
      configuracao.celulas(linha.registro, linha.posicao) +
      (configuracao.acoesDaLinha
        ? '<td><div class="acoes-da-linha">' +
          configuracao.acoesDaLinha(linha.registro, linha.posicao) + "</div></td>"
        : "") +
      "</tr>";
  });
  return html + "</tbody></table></div>";
}

// O botão de gerar documento só aparece com alguma linha selecionada
function atualizarBotaoDaSeguranca(classeDeSelecao, idDoBotao) {
  var botao = document.getElementById(idDoBotao);
  if (!botao) return;
  var algumaSelecionada =
    document.querySelectorAll("." + classeDeSelecao + ":checked").length > 0;
  botao.classList.toggle("escondido", !algumaSelecionada);
}

// Registros marcados nas caixinhas da tabela
function selecionadosDaSeguranca(classeDeSelecao, chave) {
  var registros = carregarRegistrosDaSeguranca(chave);
  return Array.from(document.querySelectorAll("." + classeDeSelecao + ":checked"))
    .map(function (caixinha) { return registros[parseInt(caixinha.value)]; })
    .filter(function (registro) { return registro; });
}

// Editar um registro simples da Segurança guarda na hora
function editarRegistroDaSeguranca(campoEditado, chave) {
  var registros = carregarRegistrosDaSeguranca(chave);
  var registro = registros[parseInt(campoEditado.dataset.posicao)];
  if (!registro) return;
  var campo = campoEditado.dataset.campo;
  var camposDeNumero = ["quantidade", "diasDeAfastamento", "cargaHoraria",
    "numeroDaOrdem", "numeroDaApr", "valor", "valorUnitario",
    "valorRealizado", "numeroDoRecibo", "numeroDaMedicao", "peso",
    "progresso", "quantidadeDeCorposDeProva", "slump", "fck",
    "resultado7Dias", "resultado14Dias", "resultado28Dias", "quantidade",
    "chuvaMm", "volumePedido", "volumeAplicado", "quantidadePrevista"];
  if (camposDeNumero.indexOf(campo) != -1) {
    registro[campo] = parseFloat(campoEditado.value) || 0;
  } else if (campo == "presentes") {
    registro[campo] = campoEditado.value.split(";")
      .map(function (nome) { return nome.trim(); })
      .filter(function (nome) { return nome; }).join("\n");
  } else {
    registro[campo] = campoEditado.value.trim();
  }
  // Na APR, a Data da tabela é a data de início do documento impresso
  if (chave == "analisesDeRisco" && campo == "data" && registro.data) {
    var horaDoInicioDaApr = String(registro.dataDeInicio || "").split("T")[1] || "00:00";
    registro.dataDeInicio = registro.data + "T" + horaDoInicioDaApr;
  }
  salvarRegistrosDaSeguranca(chave, registros);
  desenharTela();
}

// Apaga os registros selecionados, depois da confirmação
function apagarRegistrosDaSeguranca(classeDeSelecao, chave, nomeNoSingular, nomeNoPlural) {
  var selecionados = Array.from(document.querySelectorAll("." + classeDeSelecao + ":checked"))
    .map(function (caixa) { return parseInt(caixa.value); });
  if (selecionados.length == 0) {
    alert("Selecione pelo menos uma linha para apagar.");
    return;
  }
  if (!confirm(selecionados.length == 1
      ? "Apagar " + nomeNoSingular + "?"
      : "Apagar " + selecionados.length + " " + nomeNoPlural + "?")) return;
  salvarRegistrosDaSeguranca(chave,
    carregarRegistrosDaSeguranca(chave).filter(function (registro, posicao) {
      return selecionados.indexOf(posicao) == -1;
    }));
  desenharTela();
}

// Janela de impressão de um documento da Segurança, uma página por documento
function imprimirDocumentoDaSeguranca(titulo, paginas) {
  var html = "<html><head><title>" + titulo + "</title><style>" +
    "@page{size:A4;margin:18mm}" +
    "*{-webkit-print-color-adjust:exact;print-color-adjust:exact}" +
    "body{font-family:Arial,sans-serif;color:#111}" +
    "h1{font-size:20px;text-align:center}" +
    "table{width:100%;border-collapse:collapse;margin:18px 0}" +
    "th,td{border:1px solid #999;padding:8px;text-align:center}" +
    "th{background:#eee;text-align:center}" +
    ".campos th{text-align:left;width:32%}.campos td{text-align:left}" +
    ".assinaturas{display:flex;gap:48px;margin-top:72px}" +
    ".assinatura{flex:1;text-align:center}" +
    ".linha{border-top:1px solid #111;padding-top:8px}" +
    ".pagina{page-break-after:always}.pagina:last-child{page-break-after:auto}" +
    "</style></head><body>" +
    paginas.map(function (pagina) {
      return '<div class="pagina">' + pagina + "</div>";
    }).join("") + "</body></html>";
  var janela = window.open("", "_blank");
  janela.document.write(html);
  janela.document.close();
  janela.print();
}

// Tabela simples dentro do documento impresso
function tabelaImpressaDaSeguranca(cabecalhos, linhas) {
  return "<table><thead><tr>" + cabecalhos.map(function (cabecalho) {
      return "<th>" + escaparTexto(cabecalho) + "</th>";
    }).join("") + "</tr></thead><tbody>" + linhas.map(function (linha) {
      return "<tr>" + linha.map(function (celula) {
        return "<td>" + escaparTexto(celula) + "</td>";
      }).join("") + "</tr>";
    }).join("") + "</tbody></table>";
}

// Campos do documento impresso, nome de um lado e valor do outro
function camposImpressosDaSeguranca(pares) {
  return '<table class="campos"><tbody>' + pares.map(function (par) {
    return "<tr><th>" + escaparTexto(par[0]) + "</th><td>" +
      escaparTexto(par[1]).replace(/\n/g, "<br>") + "</td></tr>";
  }).join("") + "</tbody></table>";
}

// Linhas de assinatura do documento, com o nome embaixo de cada uma
function assinaturasDaSeguranca(nomes) {
  return '<div class="assinaturas">' + nomes.map(function (nome) {
    return '<div class="assinatura"><div class="linha">' +
      escaparTexto(nome) + "</div></div>";
  }).join("") + "</div>";
}

// Nome da empresa, guardado para reaproveitar nos documentos
function nomeDaEmpresaSalvo() {
  return localStorage.getItem("nomeDaEmpresa") || "";
}

// Guarda o nome da empresa digitado, para os próximos documentos
function salvarNomeDaEmpresa(nome) {
  if (nome) localStorage.setItem("nomeDaEmpresa", nome);
}

// Texto do usuário com quebras de linha, seguro para o HTML impresso
function textoImpressoComQuebras(texto) {
  return escaparTexto(texto).replace(/\n/g, "<br>");
}

// Lista impressa com um item por linha digitada
function listaImpressaDaSeguranca(texto) {
  var itens = String(texto || "").split("\n")
    .map(function (item) { return item.trim(); })
    .filter(function (item) { return item; });
  if (itens.length == 0) return '<div class="espaco-em-branco"></div>';
  return "<ul>" + itens.map(function (item) {
    return "<li>" + escaparTexto(item) + "</li>";
  }).join("") + "</ul>";
}

// Janela de impressão em folha A4, com o visual do style.css
function imprimirFolhasDaSeguranca(titulo, paginas, classeExtraDoCorpo,
    estiloExtraDaPagina) {
  var html = "<html><head><title>" + titulo + "</title>" +
    '<link rel="stylesheet" href="style.css">' +
    (estiloExtraDaPagina ? "<style>" + estiloExtraDaPagina + "</style>" : "") +
    "</head>" +
    '<body class="impressao-de-folha' +
    (classeExtraDoCorpo ? " " + classeExtraDoCorpo : "") + '">' +
    paginas.map(function (pagina) {
      return '<div class="folha-impressa">' + pagina + "</div>";
    }).join("") + "</body></html>";
  var janela = window.open("", "_blank");
  janela.document.write(html);
  janela.document.close();
  janela.focus();
  setTimeout(function () { janela.print(); }, 300);
}

// Imprime um documento para cada registro selecionado
function gerarDocumentosSelecionadosDaSeguranca(classeDeSelecao, chave, titulo, corpoDoDocumento) {
  var selecionados = selecionadosDaSeguranca(classeDeSelecao, chave);
  if (selecionados.length == 0) return;
  imprimirDocumentoDaSeguranca(titulo, selecionados.map(corpoDoDocumento));
}

// Planilha em branco da Segurança, folha deitada e uma página só
function gerarPlanilhaEmBrancoDaSeguranca(titulo, colunas, larguras) {
  var totalDasLarguras = larguras.reduce(function (total, largura) {
    return total + largura;
  }, 0);
  var linhasEmBranco = "";
  for (var linha = 0; linha < 20; linha++) {
    linhasEmBranco += "<tr>" + colunas.map(function () {
      return "<td>&nbsp;</td>";
    }).join("") + "</tr>";
  }
  var html = "<html><head><title>" + titulo + "</title><style>" +
    "@page{size:landscape;margin:12mm}" +
    "*{-webkit-print-color-adjust:exact;print-color-adjust:exact}" +
    "body{font-family:Arial,sans-serif;margin:0}" +
    "h1{font-size:20px;text-align:center}" +
    "table{width:100%;border-collapse:collapse;font-size:11px;table-layout:fixed}" +
    "th,td{border:1px solid #999;padding:7px 6px;text-align:center}" +
    "th{background:#eee}</style></head><body>" +
    "<h1>" + titulo + "</h1><table><colgroup>" +
    larguras.map(function (largura) {
      return '<col style="width:' + (largura * 100 / totalDasLarguras) + '%">';
    }).join("") + "</colgroup><thead><tr>" +
    colunas.map(function (coluna) { return "<th>" + coluna + "</th>"; }).join("") +
    "</tr></thead><tbody>" + linhasEmBranco + "</tbody></table></body></html>";
  var janela = window.open("", "_blank");
  janela.document.write(html);
  janela.document.close();
  janela.print();
}

// Itens de EPI do estoque; sem nenhum, lista todos os itens
function registrosDeEpiDoEstoque() {
  var itens = carregarItens();
  var epis = itens
    .map(function (item, posicao) { return { item: item, posicao: posicao }; })
    .filter(function (registro) {
      return String(registro.item.tipo || "").toUpperCase().indexOf("EPI") != -1;
    });
  return epis.length ? epis
    : itens.map(function (item, posicao) { return { item: item, posicao: posicao }; });
}

// Opções da lista de descrição do EPI
function opcoesDeEpiDaSeguranca() {
  return registrosDeEpiDoEstoque().map(function (registro) {
    return '<option value="' + registro.posicao + '">' +
      escaparTexto(registro.item.descricao) + " — " +
      escaparTexto(registro.item.tipo) + " — " +
      escaparTexto(registro.item.unidade) + "</option>";
  }).join("");
}

// PROCX do CA: último CA lançado para esse EPI na tabela de entregas
function buscarCaNaTabelaDeEntregas(codigo) {
  var entregas = lerJSONSeguro(localStorage.getItem("entregasDeEpi"), [], "entregasDeEpi");
  for (var posicao = entregas.length - 1; posicao >= 0; posicao--) {
    if (entregas[posicao].codigo == codigo && entregas[posicao].ca) {
      return entregas[posicao].ca;
    }
  }
  return "";
}

// CA novo preenche as linhas anteriores do mesmo código que estavam em branco
function preencherCaEmBrancoDasEntregas(entregas, codigo, ca) {
  if (!codigo || !ca) return;
  entregas.forEach(function (entrega) {
    if (entrega.codigo == codigo && !entrega.ca) entrega.ca = ca;
  });
}

// Acerta CAs em branco com o último CA conhecido de cada código
function acertarCasEmBrancoDasEntregas() {
  var entregas = carregarRegistrosDaSeguranca("entregasDeEpi");
  var ultimoCaPorCodigo = {};
  entregas.forEach(function (entrega) {
    if (entrega.codigo && entrega.ca) ultimoCaPorCodigo[entrega.codigo] = entrega.ca;
  });
  var mudou = false;
  entregas.forEach(function (entrega) {
    if (!entrega.ca && ultimoCaPorCodigo[entrega.codigo]) {
      entrega.ca = ultimoCaPorCodigo[entrega.codigo];
      mudou = true;
    }
  });
  if (mudou) salvarRegistrosDaSeguranca("entregasDeEpi", entregas);
}

// Mostra código e valor unitário do EPI escolhido, pelo PROCX
function mostrarCodigoDoEpi(idDaDescricao, idDoCodigo, idDoValor) {
  var campo = document.getElementById(idDaDescricao);
  if (!campo) return;
  var item = carregarItens()[parseInt(campo.value)];
  document.getElementById(idDoCodigo).value = item ? item.codigo || "" : "";
  var campoDoCa = document.getElementById("campo-ca-da-ficha");
  if (campoDoCa) {
    campoDoCa.value = item ? buscarCaNaTabelaDeEntregas(item.codigo) : "";
  }
  if (idDoValor) {
    var linhaDaEntrada = item ? buscarNaTabelaDeEntradas(item.codigo) : null;
    document.getElementById(idDoValor).value = item
      ? formatarDinheiro(linhaDaEntrada ? linhaDaEntrada.valorUnitario : item.valorUnitario)
      : "";
  }
}

// Digitar o código encontra o EPI certo na lista
function buscarEpiPeloCodigo(idDaDescricao, idDoCodigo, idDoValor) {
  var codigo = document.getElementById(idDoCodigo).value.trim();
  var campo = document.getElementById(idDaDescricao);
  var opcao = Array.from(campo.options).filter(function (opcaoAtual) {
    var item = carregarItens()[parseInt(opcaoAtual.value)];
    return item && item.codigo == codigo;
  })[0];
  if (!opcao) {
    alert("Nenhum EPI com o código " + codigo + ".");
    mostrarCodigoDoEpi(idDaDescricao, idDoCodigo, idDoValor);
    return;
  }
  campo.value = opcao.value;
  mostrarCodigoDoEpi(idDaDescricao, idDoCodigo, idDoValor);
}

// Nome sem acento nem maiúscula, para comparar na procura
function normalizarTextoDoColaborador(texto) {
  return String(texto || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().trim().replace(/\s+/g, " ");
}

// Colaboradores já registrados com nome e matrícula, o último vale
function colaboradoresConhecidosDaSeguranca() {
  var chaves = ["entregasDeEpi", "requisicoesDeEpi", "ordensDeServico",
    "asos", "treinamentos", "comunicacoesDeAcidente",
    "colaboradoresDasRefeicoes", "refeicoesDosColaboradores"];
  var conhecidos = [];
  chaves.forEach(function (chave) {
    carregarRegistrosDaSeguranca(chave).forEach(function (registro) {
      var nome = String(registro.colaborador || "").trim();
      var matricula = String(registro.matricula || "").trim();
      if (!nome || !matricula) return;
      var jaExiste = conhecidos.filter(function (conhecido) {
        return normalizarTextoDoColaborador(conhecido.colaborador) ==
          normalizarTextoDoColaborador(nome) && conhecido.matricula == matricula;
      })[0];
      if (jaExiste) {
        jaExiste.colaborador = nome;
      } else {
        conhecidos.push({ colaborador: nome, matricula: matricula });
      }
    });
  });
  return conhecidos;
}

// PROCX do nome: última matrícula lançada para esse colaborador
function buscarMatriculaPeloNome(nome) {
  var procurado = normalizarTextoDoColaborador(nome);
  var conhecidos = colaboradoresConhecidosDaSeguranca();
  for (var posicao = conhecidos.length - 1; posicao >= 0; posicao--) {
    if (normalizarTextoDoColaborador(conhecidos[posicao].colaborador) == procurado) {
      return conhecidos[posicao].matricula;
    }
  }
  return "";
}

// Matrícula nova preenche as linhas anteriores do mesmo nome em branco
function preencherMatriculaEmBrancoDosRegistros(registros, colaborador, matricula) {
  if (!colaborador || !matricula) return false;
  var procurado = normalizarTextoDoColaborador(colaborador);
  var mudou = false;
  registros.forEach(function (registro) {
    if (!String(registro.matricula || "").trim() &&
        normalizarTextoDoColaborador(registro.colaborador) == procurado) {
      registro.matricula = matricula;
      mudou = true;
    }
  });
  return mudou;
}

// Preenche matrículas em branco do colaborador na ficha e nas requisições
function preencherMatriculasEmBrancoNasListas(colaborador, matricula) {
  ["entregasDeEpi", "requisicoesDeEpi"].forEach(function (chave) {
    var registros = carregarRegistrosDaSeguranca(chave);
    if (preencherMatriculaEmBrancoDosRegistros(registros, colaborador, matricula)) {
      salvarRegistrosDaSeguranca(chave, registros);
    }
  });
}

// Acerta matrículas em branco pelo PROCX nome -> matrícula conhecido
function acertarMatriculasEmBrancoNasListas() {
  ["entregasDeEpi", "requisicoesDeEpi"].forEach(function (chave) {
    var registros = carregarRegistrosDaSeguranca(chave);
    var mudou = false;
    registros.forEach(function (registro) {
      if (!String(registro.matricula || "").trim() && registro.colaborador) {
        var matricula = buscarMatriculaPeloNome(registro.colaborador);
        if (matricula) {
          registro.matricula = matricula;
          mudou = true;
        }
      }
    });
    if (mudou) salvarRegistrosDaSeguranca(chave, registros);
  });
}

// PROCX inverso: nome do colaborador dono dessa matrícula
function buscarNomePelaMatricula(matricula) {
  var procurada = String(matricula || "").trim().toLowerCase();
  var conhecidos = colaboradoresConhecidosDaSeguranca();
  for (var posicao = conhecidos.length - 1; posicao >= 0; posicao--) {
    if (conhecidos[posicao].matricula.toLowerCase() == procurada) {
      return conhecidos[posicao].colaborador;
    }
  }
  return "";
}

// Nome conhecido preenche a matrícula, sem apagar o que foi digitado
function preencherMatriculaPeloNome(idDoNome, idDaMatricula) {
  var matricula = buscarMatriculaPeloNome(document.getElementById(idDoNome).value);
  if (matricula) document.getElementById(idDaMatricula).value = matricula;
}

// Matrícula conhecida preenche o nome, sem apagar o que foi digitado
function preencherNomePelaMatricula(idDoNome, idDaMatricula) {
  var nome = buscarNomePelaMatricula(document.getElementById(idDaMatricula).value);
  if (nome) document.getElementById(idDoNome).value = nome;
}

// Sugestões de nomes que começam com o texto digitado, letra a letra
function mostrarSugestoesDoColaborador(idDoNome, idDaMatricula) {
  var campo = document.getElementById(idDoNome);
  var lista = document.getElementById(idDoNome + "-sugestoes");
  if (!campo || !lista) return;
  preencherMatriculaPeloNome(idDoNome, idDaMatricula);
  var texto = normalizarTextoDoColaborador(campo.value);
  var sugestoes = texto ? colaboradoresConhecidosDaSeguranca().filter(function (conhecido) {
    return normalizarTextoDoColaborador(conhecido.colaborador).startsWith(texto);
  }).slice(0, 10) : [];
  if (sugestoes.length == 0) {
    lista.innerHTML = "";
    lista.classList.add("escondido");
    return;
  }
  lista.innerHTML = sugestoes.map(function (conhecido) {
    return '<button type="button" onmousedown="event.preventDefault(); ' +
      "escolherSugestaoDoColaborador('" + idDoNome + "', '" + idDaMatricula + "', '" +
      encodeURIComponent(conhecido.colaborador).replace(/'/g, "%27") + "', '" +
      encodeURIComponent(conhecido.matricula).replace(/'/g, "%27") + '\')">' +
      escaparTexto(conhecido.colaborador) +
      "<small>matrícula " + escaparTexto(conhecido.matricula) + "</small></button>";
  }).join("");
  lista.classList.remove("escondido");
}

// Fecha a lista de sugestões do colaborador
function fecharSugestoesDoColaborador(idDoNome) {
  var lista = document.getElementById(idDoNome + "-sugestoes");
  if (lista) lista.classList.add("escondido");
}

// Clicar na sugestão preenche nome e matrícula de uma vez
function escolherSugestaoDoColaborador(idDoNome, idDaMatricula, nome, matricula) {
  document.getElementById(idDoNome).value = decodeURIComponent(nome);
  document.getElementById(idDaMatricula).value = decodeURIComponent(matricula);
  fecharSugestoesDoColaborador(idDoNome);
  fecharSugestoesDoColaborador(idDaMatricula);
}

// Sugestões de matrículas que começam com o texto digitado
function mostrarSugestoesDaMatricula(idDoNome, idDaMatricula) {
  var campo = document.getElementById(idDaMatricula);
  var lista = document.getElementById(idDaMatricula + "-sugestoes");
  if (!campo || !lista) return;
  preencherNomePelaMatricula(idDoNome, idDaMatricula);
  var texto = normalizarTextoDoColaborador(campo.value);
  var sugestoes = texto ? colaboradoresConhecidosDaSeguranca().filter(function (conhecido) {
    return normalizarTextoDoColaborador(conhecido.matricula).startsWith(texto);
  }).slice(0, 10) : [];
  if (sugestoes.length == 0) {
    lista.innerHTML = "";
    lista.classList.add("escondido");
    return;
  }
  lista.innerHTML = sugestoes.map(function (conhecido) {
    return '<button type="button" onmousedown="event.preventDefault(); ' +
      "escolherSugestaoDoColaborador('" + idDoNome + "', '" + idDaMatricula + "', '" +
      encodeURIComponent(conhecido.colaborador).replace(/'/g, "%27") + "', '" +
      encodeURIComponent(conhecido.matricula).replace(/'/g, "%27") + '\')">' +
      escaparTexto(conhecido.matricula) +
      "<small>" + escaparTexto(conhecido.colaborador) + "</small></button>";
  }).join("");
  lista.classList.remove("escondido");
}

// Nomes de TST e responsáveis já usados, o último vale
function responsaveisConhecidosDaSeguranca() {
  var fontes = [["requisicoesDeEpi", "tst"], ["ordensDeServico", "responsavel"],
    ["analisesDeRisco", "responsavel"], ["permissoesDeTrabalho", "responsavel"],
    ["dialogosDeSeguranca", "responsavel"], ["comunicacoesDeAcidente", "responsavel"],
    ["documentosDaEmpresa", "responsavel"]];
  var nomes = [];
  fontes.forEach(function (fonte) {
    carregarRegistrosDaSeguranca(fonte[0]).forEach(function (registro) {
      var nome = String(registro[fonte[1]] || "").trim();
      if (nome && !nomes.some(function (existente) {
        return normalizarTextoDoColaborador(existente) == normalizarTextoDoColaborador(nome);
      })) nomes.push(nome);
    });
  });
  colaboradoresConhecidosDaSeguranca().forEach(function (conhecido) {
    if (!nomes.some(function (existente) {
      return normalizarTextoDoColaborador(existente) ==
        normalizarTextoDoColaborador(conhecido.colaborador);
    })) nomes.push(conhecido.colaborador);
  });
  return nomes;
}

// Sugestões de TST/responsável que começam com o texto digitado
function mostrarSugestoesDoResponsavel(idDoCampo) {
  var campo = document.getElementById(idDoCampo);
  var lista = document.getElementById(idDoCampo + "-sugestoes");
  if (!campo || !lista) return;
  var texto = normalizarTextoDoColaborador(campo.value);
  var sugestoes = texto ? responsaveisConhecidosDaSeguranca().filter(function (nome) {
    return normalizarTextoDoColaborador(nome).startsWith(texto);
  }).slice(0, 10) : [];
  if (sugestoes.length == 0) {
    lista.innerHTML = "";
    lista.classList.add("escondido");
    return;
  }
  lista.innerHTML = sugestoes.map(function (nome) {
    return '<button type="button" onmousedown="event.preventDefault(); ' +
      "escolherSugestaoDoResponsavel('" + idDoCampo + "', '" +
      encodeURIComponent(nome).replace(/'/g, "%27") + '\')">' +
      escaparTexto(nome) + "</button>";
  }).join("");
  lista.classList.remove("escondido");
}

// Clicar na sugestão preenche o TST/responsável e fecha a lista
function escolherSugestaoDoResponsavel(idDoCampo, nome) {
  document.getElementById(idDoCampo).value = decodeURIComponent(nome);
  fecharSugestoesDoColaborador(idDoCampo);
}

// Campo de TST/responsável com sugestões ao digitar
function campoDoResponsavelDaSeguranca(classeDoCampo, idDoCampo, rotulo, textoDeExemplo) {
  return '<label class="' + classeDoCampo + ' campo-do-colaborador">' + rotulo +
    '<input id="' + idDoCampo + '" autocomplete="off" placeholder="' + textoDeExemplo + '"' +
    ' oninput="mostrarSugestoesDoResponsavel(\'' + idDoCampo + '\')"' +
    ' onblur="fecharSugestoesDoColaborador(\'' + idDoCampo + '\')">' +
    '<div id="' + idDoCampo + '-sugestoes" class="lista-de-sugestoes escondido"></div></label>';
}

// Locais já usados nos DDS registrados, sem repetir
function locaisConhecidosDoDialogo() {
  var locais = [];
  carregarRegistrosDaSeguranca("dialogosDeSeguranca").forEach(function (dialogo) {
    var local = String(dialogo.local || "").trim();
    if (local && !locais.some(function (existente) {
      return normalizarTextoDoColaborador(existente) ==
        normalizarTextoDoColaborador(local);
    })) locais.push(local);
  });
  return locais;
}

// Sugestões de local que começam com o texto digitado
function mostrarSugestoesDoLocalDoDialogo(idDoCampo) {
  var campo = document.getElementById(idDoCampo);
  var lista = document.getElementById(idDoCampo + "-sugestoes");
  if (!campo || !lista) return;
  var texto = normalizarTextoDoColaborador(campo.value);
  var sugestoes = texto ? locaisConhecidosDoDialogo().filter(function (local) {
    return normalizarTextoDoColaborador(local).startsWith(texto);
  }).slice(0, 10) : [];
  if (sugestoes.length == 0) {
    lista.innerHTML = "";
    lista.classList.add("escondido");
    return;
  }
  lista.innerHTML = sugestoes.map(function (local) {
    return '<button type="button" onmousedown="event.preventDefault(); ' +
      "escolherSugestaoDoLocalDoDialogo('" + idDoCampo + "', '" +
      encodeURIComponent(local).replace(/'/g, "%27") + '\')">' +
      escaparTexto(local) + "</button>";
  }).join("");
  lista.classList.remove("escondido");
}

// Clicar na sugestão preenche o local e fecha a lista
function escolherSugestaoDoLocalDoDialogo(idDoCampo, local) {
  document.getElementById(idDoCampo).value = decodeURIComponent(local);
  fecharSugestoesDoColaborador(idDoCampo);
}

// Campo de local do DDS com sugestões ao digitar
function campoDoLocalDoDialogo() {
  return '<label class="campo-de-dois campo-do-colaborador">Local' +
    '<input id="campo-local-do-dialogo" autocomplete="off" placeholder="Ex.: Pátio da subestação"' +
    ' oninput="mostrarSugestoesDoLocalDoDialogo(\'campo-local-do-dialogo\')"' +
    ' onblur="fecharSugestoesDoColaborador(\'campo-local-do-dialogo\')">' +
    '<div id="campo-local-do-dialogo-sugestoes" class="lista-de-sugestoes escondido"></div></label>';
}

// Campo do nome com sugestões ao digitar e PROCX da matrícula
function campoDoNomeDoColaborador(classeDoCampo, idDoNome, idDaMatricula, textoDeExemplo) {
  return '<label class="' + classeDoCampo + ' campo-do-colaborador">Nome do colaborador' +
    '<input id="' + idDoNome + '" autocomplete="off" placeholder="' + textoDeExemplo + '"' +
    ' oninput="mostrarSugestoesDoColaborador(\'' + idDoNome + '\', \'' + idDaMatricula + '\')"' +
    ' onchange="preencherMatriculaPeloNome(\'' + idDoNome + '\', \'' + idDaMatricula + '\')"' +
    ' onblur="fecharSugestoesDoColaborador(\'' + idDoNome + '\')">' +
    '<div id="' + idDoNome + '-sugestoes" class="lista-de-sugestoes escondido"></div></label>';
}

// Campo da matrícula com sugestões e o PROCX inverso, achando o nome
function campoDaMatriculaDoColaborador(idDoNome, idDaMatricula) {
  return '<label class="campo-de-dois campo-do-colaborador">Matrícula<input id="' + idDaMatricula +
    '" autocomplete="off" placeholder="Matrícula do colaborador"' +
    ' oninput="mostrarSugestoesDaMatricula(\'' + idDoNome + '\', \'' + idDaMatricula + '\')"' +
    ' onchange="preencherNomePelaMatricula(\'' + idDoNome + '\', \'' + idDaMatricula + '\')"' +
    ' onblur="fecharSugestoesDoColaborador(\'' + idDaMatricula + '\')">' +
    '<div id="' + idDaMatricula + '-sugestoes" class="lista-de-sugestoes escondido"></div></label>';
}

// ===== Requisição de EPI: o papelzinho do TST =====

function colunasDasRequisicoesDeEpi() {
  return [
    colunaDeTextoDaSeguranca("colaborador", "Nome do colaborador"),
    colunaDeTextoDaSeguranca("matricula", "Matrícula"),
    colunaDeTextoDaSeguranca("descricao", "Descrição do EPI"),
    colunaDeTextoDaSeguranca("codigo", "Código"),
    colunaDeNumeroDaSeguranca("quantidade", "Quantidade"),
    colunaDeTextoDaSeguranca("tst", "Nome do TST"),
    colunaDeDataDaSeguranca("data", "Data"),
    colunaDeSituacaoDaSeguranca({ pendente: "Pendente", entregue: "Entregue" })
  ];
}

// Tela da requisição: TST pede, colaborador busca no almoxarifado
function desenharTelaDeRequisicaoDeEpi() {
  acertarMatriculasEmBrancoNasListas();
  var requisicoes = carregarRegistrosDaSeguranca("requisicoesDeEpi");
  var pendentes = requisicoes.filter(function (requisicao) {
    return requisicao.situacao != "entregue";
  }).length;
  var entreguesNoMes = registrosDoMesDaSeguranca(requisicoes, "dataEntrega")
    .filter(function (requisicao) { return requisicao.situacao == "entregue"; }).length;
  var html = "<h1>Requisição de EPI</h1>" + desenharResumoDaSeguranca([
    { rotulo: "Requisições pendentes", valor: pendentes },
    { rotulo: "Entregues no mês", valor: entreguesNoMes },
    { rotulo: "Total de requisições", valor: requisicoes.length }
  ]);
  if (carregarItens().length == 0) {
    return html + '<div class="estado-vazio">Nenhum EPI no estoque ainda.<br>' +
      "Cadastre pela tela de Entrada primeiro.</div>" + desenharTabelaDeRequisicoesDeEpi();
  }
  html += '<div class="formulario-de-entrada formulario-da-seguranca">' +
    '<label class="campo-descricao">Descrição do EPI' +
    '<select id="campo-epi-da-requisicao" onchange="mostrarCodigoDoEpi(\'campo-epi-da-requisicao\', \'campo-codigo-da-requisicao\', \'\')">' +
    opcoesDeEpiDaSeguranca() + "</select></label>" +
    '<button class="botao-registrar" onclick="registrarRequisicaoDeEpi()">Registrar requisição</button>' +
    campoDoNomeDoColaborador("campo-de-dois", "campo-colaborador-da-requisicao", "campo-matricula-da-requisicao", "Quem vai buscar o EPI") +
    campoDaMatriculaDoColaborador("campo-colaborador-da-requisicao", "campo-matricula-da-requisicao") +
    '<label class="campo-de-dois">Código<input id="campo-codigo-da-requisicao" placeholder="Digite o código" onchange="buscarEpiPeloCodigo(\'campo-epi-da-requisicao\', \'campo-codigo-da-requisicao\', \'\')"></label>' +
    '<label class="campo-de-dois">Quantidade<input id="campo-quantidade-da-requisicao" type="number" min="0" step="any" value="1"></label>' +
    campoDoResponsavelDaSeguranca("campo-de-dois", "campo-tst-da-requisicao", "Nome do TST", "Quem assina a requisição") +
    '<label class="campo-de-dois">Data<input id="campo-data-da-requisicao" type="date" value="' + dataDeHoje() + '"></label>' +
    "</div>" +
    "<p>Selecione as requisições e gere o papelzinho para o colaborador levar ao almoxarifado.</p>" +
    desenharTabelaDeRequisicoesDeEpi();
  setTimeout(function () {
    mostrarCodigoDoEpi("campo-epi-da-requisicao", "campo-codigo-da-requisicao", "");
  }, 0);
  return html;
}

// Registra a requisição como pendente, sem mexer no estoque
function registrarRequisicaoDeEpi() {
  var item = carregarItens()[parseInt(document.getElementById("campo-epi-da-requisicao").value)];
  var colaborador = textoDoCampoDaSeguranca("campo-colaborador-da-requisicao");
  var quantidade = parseFloat(document.getElementById("campo-quantidade-da-requisicao").value) || 0;
  if (!item) { alert("Escolha o EPI da requisição."); return; }
  if (!colaborador) { alert("Informe o nome do colaborador."); return; }
  if (quantidade <= 0) { alert("Informe uma quantidade maior que zero."); return; }
  var requisicoes = carregarRegistrosDaSeguranca("requisicoesDeEpi");
  requisicoes.push({
    colaborador: colaborador,
    matricula: textoDoCampoDaSeguranca("campo-matricula-da-requisicao") ||
      buscarMatriculaPeloNome(colaborador),
    descricao: item.descricao,
    codigo: item.codigo || "",
    quantidade: quantidade,
    tst: textoDoCampoDaSeguranca("campo-tst-da-requisicao"),
    data: document.getElementById("campo-data-da-requisicao").value || dataDeHoje(),
    situacao: "pendente",
    dataEntrega: ""
  });
  salvarRegistrosDaSeguranca("requisicoesDeEpi", requisicoes);
  preencherMatriculasEmBrancoNasListas(colaborador,
    requisicoes[requisicoes.length - 1].matricula);
  desenharTela();
}

// Planilha das requisições, editável e com botão Entregar nas pendentes
function desenharTabelaDeRequisicoesDeEpi() {
  var editar = "editarRequisicaoDeEpi(this)";
  return desenharTabelaDaSeguranca({
    tabela: "requisicoesEpi",
    titulo: "Requisições de EPI",
    registros: carregarRegistrosDaSeguranca("requisicoesDeEpi"),
    colunas: colunasDasRequisicoesDeEpi(),
    classeDeSelecao: "requisicao-selecionada",
    idDoBotaoGerar: "botao-gerar-requisicao",
    rotuloDoBotaoGerar: "Gerar requisição",
    aoGerar: "gerarRequisicaoDasSelecionadas()",
    aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDaRequisicao()",
    aoApagar: "apagarRequisicoesDeEpiSelecionadas()",
    mensagemVazia: "Nenhuma requisição de EPI registrada ainda.",
    celulas: function (requisicao, posicao) {
      var entregue = requisicao.situacao == "entregue";
      return celulaDeTextoDaSeguranca(requisicao, posicao, "colaborador", editar) +
        celulaDeTextoDaSeguranca(requisicao, posicao, "matricula", editar) +
        "<td>" + escaparTexto(requisicao.descricao) + "</td>" +
        "<td>" + escaparTexto(requisicao.codigo || "") + "</td>" +
        celulaDeNumeroDaSeguranca(requisicao, posicao, "quantidade", editar, entregue) +
        celulaDeTextoDaSeguranca(requisicao, posicao, "tst", editar) +
        celulaDeDataDaSeguranca(requisicao, posicao, "data", editar) +
        "<td>" + (entregue ? "Entregue" : "Pendente") + "</td>";
    },
    acoesDaLinha: function (requisicao, posicao) {
      return requisicao.situacao == "entregue" ? ""
        : '<button class="botao-da-linha" onclick="entregarRequisicaoDeEpi(' +
          posicao + ')">Entregar</button>';
    }
  });
}

// Editar a requisição; quantidade de entregue não muda, já baixou do estoque
function editarRequisicaoDeEpi(campoEditado) {
  var requisicoes = carregarRegistrosDaSeguranca("requisicoesDeEpi");
  var requisicao = requisicoes[parseInt(campoEditado.dataset.posicao)];
  if (requisicao && requisicao.situacao == "entregue" &&
      campoEditado.dataset.campo == "quantidade") {
    desenharTela();
    return;
  }
  editarRegistroDaSeguranca(campoEditado, "requisicoesDeEpi");
  var requisicaoEditada =
    carregarRegistrosDaSeguranca("requisicoesDeEpi")[parseInt(campoEditado.dataset.posicao)];
  if (requisicaoEditada && campoEditado.dataset.campo == "matricula") {
    preencherMatriculasEmBrancoNasListas(
      requisicaoEditada.colaborador, requisicaoEditada.matricula);
    desenharTela();
  } else if (requisicaoEditada && campoEditado.dataset.campo == "colaborador") {
    acertarMatriculasEmBrancoNasListas();
    desenharTela();
  }
}

// Entregar baixa do estoque e lança na ficha do colaborador
function entregarRequisicaoDeEpi(posicao) {
  var requisicoes = carregarRegistrosDaSeguranca("requisicoesDeEpi");
  var requisicao = requisicoes[posicao];
  if (!requisicao || requisicao.situacao == "entregue") return;
  var itens = carregarItens();
  var item = itemDaEntrega(itens, requisicao);
  if (!item) {
    alert("EPI não encontrado no estoque: " + requisicao.descricao + ".");
    return;
  }
  if (requisicao.quantidade > saldoDoItem(item)) {
    alert("Quantidade maior que o saldo: só há " + saldoDoItem(item) + " " +
      item.unidade + " de " + item.descricao + ".");
    return;
  }
  item.saida += requisicao.quantidade;
  salvarItens(itens);
  requisicao.situacao = "entregue";
  requisicao.dataEntrega = dataDeHoje();
  salvarRegistrosDaSeguranca("requisicoesDeEpi", requisicoes);
  var linhaDaEntrada = buscarNaTabelaDeEntradas(item.codigo);
  var entregas = carregarRegistrosDaSeguranca("entregasDeEpi");
  var entregaDaRequisicao = {
    descricao: item.descricao,
    codigo: item.codigo || "",
    ca: buscarCaNaTabelaDeEntregas(item.codigo),
    tipoDoMaterial: linhaDaEntrada ? linhaDaEntrada.tipoDoMaterial : item.tipo,
    unidade: linhaDaEntrada ? linhaDaEntrada.unidade : item.unidade,
    colaborador: requisicao.colaborador,
    matricula: requisicao.matricula || buscarMatriculaPeloNome(requisicao.colaborador),
    quantidade: requisicao.quantidade,
    valorUnitario: linhaDaEntrada ? linhaDaEntrada.valorUnitario : item.valorUnitario,
    dataEntrega: dataDeHoje(),
    dataDevolucao: "",
    situacao: "entregue",
    identificadorDoLancamento: novoIdentificadorDoLancamento(),
    origemDoLancamento: "requisicao-de-epi"
  };
  entregas.push(entregaDaRequisicao);
  preencherCaEmBrancoDasEntregas(entregas,
    entregaDaRequisicao.codigo, entregaDaRequisicao.ca);
  salvarRegistrosDaSeguranca("entregasDeEpi", entregas);
  preencherMatriculasEmBrancoNasListas(
    entregaDaRequisicao.colaborador, entregaDaRequisicao.matricula);
  criarSaidaEspelhada(entregaDaRequisicao,
    entregaDaRequisicao.identificadorDoLancamento, "requisicao-de-epi");
  desenharTela();
}

// Apagar requisição entregue desfaz a baixa e tira a linha da ficha
function apagarRequisicoesDeEpiSelecionadas() {
  var selecionadas = Array.from(document.querySelectorAll(".requisicao-selecionada:checked"))
    .map(function (caixa) { return parseInt(caixa.value); });
  if (selecionadas.length == 0) {
    alert("Selecione pelo menos uma linha para apagar.");
    return;
  }
  if (!confirm(selecionadas.length == 1
      ? "Apagar uma requisição?"
      : "Apagar " + selecionadas.length + " requisições?")) return;
  var requisicoes = carregarRegistrosDaSeguranca("requisicoesDeEpi");
  var entregas = carregarRegistrosDaSeguranca("entregasDeEpi");
  var itens = carregarItens();
  selecionadas.forEach(function (posicao) {
    var requisicao = requisicoes[posicao];
    if (!requisicao || requisicao.situacao != "entregue") return;
    for (var posicaoDaEntrega = entregas.length - 1; posicaoDaEntrega >= 0; posicaoDaEntrega--) {
      var entrega = entregas[posicaoDaEntrega];
      var mesmaEntrega = entrega.codigo == requisicao.codigo &&
        (entrega.colaborador || "").toLowerCase() == (requisicao.colaborador || "").toLowerCase() &&
        (entrega.matricula || "") == (requisicao.matricula || "") &&
        entrega.quantidade == requisicao.quantidade &&
        entrega.dataEntrega == requisicao.dataEntrega;
      if (!mesmaEntrega) continue;
      if (entrega.situacao != "devolvida") {
        var item = itemDaEntrega(itens, entrega);
        if (item) item.saida -= entrega.quantidade;
      }
      removerSaidaEspelhada(entrega.identificadorDoLancamento);
      entregas.splice(posicaoDaEntrega, 1);
      break;
    }
  });
  salvarRegistrosDaSeguranca("entregasDeEpi", entregas);
  salvarRegistrosDaSeguranca("requisicoesDeEpi",
    requisicoes.filter(function (requisicao, posicao) {
      return selecionadas.indexOf(posicao) == -1;
    }));
  salvarItens(itens);
  desenharTela();
}

// Janela de impressão dos papeizinhos, vários por folha para recortar
function imprimirPapeizinhosDaRequisicao(papeizinhos) {
  var folhas = "";
  for (var posicao = 0; posicao < papeizinhos.length; posicao += 8) {
    folhas += '<div class="folha-de-papeizinhos">' +
      papeizinhos.slice(posicao, posicao + 8).join("") + "</div>";
  }
  var html = "<html><head><title>Requisição de EPI</title>" +
    '<link rel="stylesheet" href="style.css"></head>' +
    '<body class="impressao-de-papeizinhos">' + folhas + "</body></html>";
  var janela = window.open("", "_blank");
  janela.document.write(html);
  janela.document.close();
  janela.focus();
  setTimeout(function () { janela.print(); }, 300);
}

// Um papeizinho de requisição, com os itens de um colaborador
function papeizinhoDaRequisicao(requisicoes) {
  var primeira = requisicoes[0];
  return '<div class="papeizinho-da-requisicao">' +
    "<h2>Requisição de EPI</h2>" +
    '<p class="linha-do-papeizinho"><b>Colaborador:</b> ' +
      escaparTexto(primeira.colaborador) + "</p>" +
    '<p class="linha-do-papeizinho"><b>Matrícula:</b> ' +
      escaparTexto(primeira.matricula || "") +
      " &nbsp; <b>Data:</b> " + formatarData(primeira.data) + "</p>" +
    '<table class="itens-do-papeizinho"><thead><tr><th>Descrição do EPI</th>' +
    "<th>Qtd</th></tr></thead><tbody>" +
    requisicoes.map(function (requisicao) {
      return "<tr><td>" + escaparTexto(requisicao.descricao) + "</td><td>" +
        escaparTexto(requisicao.quantidade) + "</td></tr>";
    }).join("") + "</tbody></table>" +
    '<div class="assinatura-do-papeizinho"><div class="linha-da-assinatura">' +
      escaparTexto(primeira.tst || "TST") + "</div></div></div>";
}

// Papeizinhos da requisição, um por colaborador, para recortar
function gerarRequisicaoDasSelecionadas() {
  var selecionadas = selecionadosDaSeguranca("requisicao-selecionada", "requisicoesDeEpi");
  if (selecionadas.length == 0) return;
  var grupos = [];
  selecionadas.forEach(function (requisicao) {
    var grupo = grupos.filter(function (grupoAtual) {
      return grupoAtual[0].colaborador.toLowerCase() ==
        requisicao.colaborador.toLowerCase();
    })[0];
    if (grupo) grupo.push(requisicao); else grupos.push([requisicao]);
  });
  var papeizinhos = [];
  grupos.forEach(function (grupo) {
    for (var posicao = 0; posicao < grupo.length; posicao += 4) {
      papeizinhos.push(papeizinhoDaRequisicao(grupo.slice(posicao, posicao + 4)));
    }
  });
  imprimirPapeizinhosDaRequisicao(papeizinhos);
}

// Papeizinhos em branco da requisição, para preencher à mão e recortar
function gerarPlanilhaEmBrancoDaRequisicao() {
  var papeizinhoEmBranco = '<div class="papeizinho-da-requisicao">' +
    "<h2>Requisição de EPI</h2>" +
    '<p class="linha-do-papeizinho"><b>Colaborador:</b> ' +
      '<span class="espaco-para-escrever"></span></p>' +
    '<p class="linha-do-papeizinho"><b>Matrícula:</b> ' +
      '<span class="espaco-curto-para-escrever"></span>' +
      " &nbsp; <b>Data:</b> " +
      '<span class="espaco-curto-para-escrever"></span></p>' +
    '<table class="itens-do-papeizinho"><thead><tr><th>Descrição do EPI</th>' +
    "<th>Qtd</th></tr></thead><tbody>" +
    "<tr><td>&nbsp;</td><td></td></tr>".repeat(4) +
    "</tbody></table>" +
    '<div class="assinatura-do-papeizinho">' +
    '<div class="linha-da-assinatura">TST</div></div></div>';
  imprimirPapeizinhosDaRequisicao(Array(8).fill(papeizinhoEmBranco));
}

// ===== Ficha de EPI: entregas por colaborador, com CA e assinatura =====

function colunasDaFichaDeEpi() {
  return [
    colunaDeTextoDaSeguranca("descricao", "Descrição"),
    colunaDeTextoDaSeguranca("codigo", "Código"),
    colunaDeTextoDaSeguranca("ca", "CA"),
    colunaDeTextoDaSeguranca("colaborador", "Nome do colaborador"),
    colunaDeTextoDaSeguranca("matricula", "Matrícula"),
    colunaDeNumeroDaSeguranca("quantidade", "Quantidade"),
    { campo: "valorUnitario", nome: "Valor unitário (" + simboloDaMoeda() + ")",
      valorDoFiltro: function (linha) {
        return formatarDinheiro(valorUnitarioPeloCodigo(linha.registro));
      },
      valorDaOrdenacao: function (linha) {
        return valorUnitarioPeloCodigo(linha.registro);
      } },
    colunaDeDataDaSeguranca("dataEntrega", "Data da entrega"),
    colunaDeDataDaSeguranca("dataDevolucao", "Data de devolução"),
    colunaDeSituacaoDaSeguranca({ entregue: "Entregue", devolvida: "Devolvida" })
  ];
}

// Tela da ficha: entrega direta de EPI, baixando do estoque
function desenharTelaDeFichaDeEpi() {
  acertarCasEmBrancoDasEntregas();
  acertarMatriculasEmBrancoNasListas();
  var entregas = carregarRegistrosDaSeguranca("entregasDeEpi");
  var comColaborador = entregas.filter(function (entrega) {
    return entrega.situacao != "devolvida";
  }).length;
  var colaboradores = [];
  entregas.forEach(function (entrega) {
    var chave = (entrega.colaborador || "").toLowerCase() + "|" + (entrega.matricula || "");
    if (colaboradores.indexOf(chave) == -1) colaboradores.push(chave);
  });
  var html = "<h1>Ficha de EPI</h1>" + desenharResumoDaSeguranca([
    { rotulo: "EPIs entregues no mês",
      valor: registrosDoMesDaSeguranca(entregas, "dataEntrega").length },
    { rotulo: "Ainda com o colaborador", valor: comColaborador },
    { rotulo: "Colaboradores atendidos", valor: colaboradores.length }
  ]);
  if (carregarItens().length == 0) {
    return html + '<div class="estado-vazio">Nenhum EPI no estoque ainda.<br>' +
      "Cadastre pela tela de Entrada primeiro.</div>" + desenharTabelaDaFichaDeEpi();
  }
  html += '<div class="formulario-de-entrada formulario-da-seguranca">' +
    '<label class="campo-descricao">Descrição' +
    '<select id="campo-epi-da-ficha" onchange="mostrarCodigoDoEpi(\'campo-epi-da-ficha\', \'campo-codigo-da-ficha\', \'campo-valor-da-ficha\')">' +
    opcoesDeEpiDaSeguranca() + "</select></label>" +
    '<button class="botao-registrar" onclick="registrarEntregaDeEpi()">Registrar entrega</button>' +
    '<label class="campo-de-dois">Código<input id="campo-codigo-da-ficha" placeholder="Digite o código" onchange="buscarEpiPeloCodigo(\'campo-epi-da-ficha\', \'campo-codigo-da-ficha\', \'campo-valor-da-ficha\')"></label>' +
    '<label class="campo-de-dois">CA<input id="campo-ca-da-ficha" placeholder="Certificado de Aprovação"></label>' +
    campoDoNomeDoColaborador("campo-de-dois", "campo-colaborador-da-ficha", "campo-matricula-da-ficha", "Quem recebe o EPI") +
    campoDaMatriculaDoColaborador("campo-colaborador-da-ficha", "campo-matricula-da-ficha") +
    '<label class="campo-de-dois">Quantidade<input id="campo-quantidade-da-ficha" type="number" min="0" step="any" value="1"></label>' +
    '<label class="campo-de-dois">Valor unitário<input id="campo-valor-da-ficha" readonly></label>' +
    '<label class="campo-de-tres">Data da entrega<input id="campo-data-da-entrega-do-epi" type="date" value="' + dataDeHoje() + '"></label>' +
    '<label class="campo-de-tres">Data de devolução<input id="campo-data-de-devolucao-do-epi" type="date"></label>' +
    "</div>" +
    "<p>A entrega baixa o EPI do estoque até a devolução. Selecione as entregas e gere a ficha para assinar.</p>" +
    desenharTabelaDaFichaDeEpi();
  setTimeout(function () {
    mostrarCodigoDoEpi("campo-epi-da-ficha", "campo-codigo-da-ficha", "campo-valor-da-ficha");
  }, 0);
  return html;
}

// Registra a entrega direta, avisando se passar do saldo
function registrarEntregaDeEpi() {
  var posicaoDoItem = parseInt(document.getElementById("campo-epi-da-ficha").value);
  var colaborador = textoDoCampoDaSeguranca("campo-colaborador-da-ficha");
  var quantidade = parseFloat(document.getElementById("campo-quantidade-da-ficha").value) || 0;
  var dataDevolucao = document.getElementById("campo-data-de-devolucao-do-epi").value;
  if (!colaborador) { alert("Informe o nome do colaborador."); return; }
  if (quantidade <= 0) { alert("Informe uma quantidade maior que zero."); return; }
  var itens = carregarItens();
  var item = itens[posicaoDoItem];
  if (!item) { alert("Escolha o EPI da entrega."); return; }
  if (!dataDevolucao && quantidade > saldoDoItem(item)) {
    alert("Quantidade maior que o saldo: só há " + saldoDoItem(item) + " " +
      item.unidade + " de " + item.descricao + ".");
    return;
  }
  if (!dataDevolucao) item.saida += quantidade;
  salvarItens(itens);
  var linhaDaEntrada = buscarNaTabelaDeEntradas(item.codigo);
  var entregas = carregarRegistrosDaSeguranca("entregasDeEpi");
  var novaEntrega = {
    descricao: item.descricao,
    codigo: item.codigo || "",
    ca: textoDoCampoDaSeguranca("campo-ca-da-ficha"),
    tipoDoMaterial: linhaDaEntrada ? linhaDaEntrada.tipoDoMaterial : item.tipo,
    unidade: linhaDaEntrada ? linhaDaEntrada.unidade : item.unidade,
    colaborador: colaborador,
    matricula: textoDoCampoDaSeguranca("campo-matricula-da-ficha") ||
      buscarMatriculaPeloNome(colaborador),
    quantidade: quantidade,
    valorUnitario: linhaDaEntrada ? linhaDaEntrada.valorUnitario : item.valorUnitario,
    dataEntrega: document.getElementById("campo-data-da-entrega-do-epi").value || dataDeHoje(),
    dataDevolucao: dataDevolucao || "",
    situacao: dataDevolucao ? "devolvida" : "entregue",
    identificadorDoLancamento: novoIdentificadorDoLancamento(),
    origemDoLancamento: "ficha-de-epi"
  };
  entregas.push(novaEntrega);
  preencherCaEmBrancoDasEntregas(entregas, novaEntrega.codigo, novaEntrega.ca);
  salvarRegistrosDaSeguranca("entregasDeEpi", entregas);
  preencherMatriculasEmBrancoNasListas(novaEntrega.colaborador, novaEntrega.matricula);
  if (!dataDevolucao) {
    criarSaidaEspelhada(novaEntrega,
      novaEntrega.identificadorDoLancamento, "ficha-de-epi");
  }
  desenharTela();
}

// Planilha da ficha, editável e com botão Devolver nas entregues
function desenharTabelaDaFichaDeEpi() {
  var editar = "editarEntregaDeEpi(this)";
  return desenharTabelaDaSeguranca({
    tabela: "fichaEpi",
    titulo: "Entregas de EPI",
    registros: carregarRegistrosDaSeguranca("entregasDeEpi"),
    colunas: colunasDaFichaDeEpi(),
    classeDeSelecao: "epi-selecionado",
    idDoBotaoGerar: "botao-gerar-ficha",
    rotuloDoBotaoGerar: "Gerar ficha",
    aoGerar: "gerarFichaDasSelecionadas()",
    aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDaFichaDeEpi()",
    aoApagar: "apagarEntregasDeEpiSelecionadas()",
    mensagemVazia: "Nenhuma entrega de EPI registrada ainda.",
    celulas: function (entrega, posicao) {
      var devolvida = entrega.situacao == "devolvida";
      return "<td>" + escaparTexto(entrega.descricao) + "</td>" +
        "<td>" + escaparTexto(entrega.codigo || "") + "</td>" +
        celulaDeTextoDaSeguranca(entrega, posicao, "ca", editar) +
        celulaDeTextoDaSeguranca(entrega, posicao, "colaborador", editar) +
        celulaDeTextoDaSeguranca(entrega, posicao, "matricula", editar) +
        celulaDeNumeroDaSeguranca(entrega, posicao, "quantidade", editar, devolvida) +
        '<td class="valor-a-esquerda">' + formatarDinheiro(valorUnitarioPeloCodigo(entrega)) + "</td>" +
        celulaDeDataDaSeguranca(entrega, posicao, "dataEntrega", editar) +
        celulaDeDataDaSeguranca(entrega, posicao, "dataDevolucao", editar) +
        "<td>" + (devolvida ? "Devolvida" : "Entregue") + "</td>";
    },
    acoesDaLinha: function (entrega, posicao) {
      return entrega.situacao == "devolvida" ? ""
        : '<button class="botao-da-linha" onclick="devolverEpi(' +
          posicao + ')">Devolver</button>';
    }
  });
}

// Editar a entrega corrige o estoque enquanto estiver com o colaborador
function editarEntregaDeEpi(campoEditado) {
  var entregas = carregarRegistrosDaSeguranca("entregasDeEpi");
  var entrega = entregas[parseInt(campoEditado.dataset.posicao)];
  if (!entrega) return;
  var itens = carregarItens();
  var campo = campoEditado.dataset.campo;
  if (campo == "quantidade") {
    var novaQuantidade = parseFloat(campoEditado.value) || 0;
    if (entrega.situacao != "devolvida") {
      var item = itemDaEntrega(itens, entrega);
      if (item) item.saida += novaQuantidade - entrega.quantidade;
    }
    entrega.quantidade = novaQuantidade;
    atualizarSaidaEspelhada(entrega.identificadorDoLancamento,
      { quantidade: novaQuantidade });
  } else if (campo == "dataDevolucao") {
    var novaData = campoEditado.value;
    var itemDaData = itemDaEntrega(itens, entrega);
    if (novaData && entrega.situacao != "devolvida") {
      if (itemDaData) itemDaData.saida -= entrega.quantidade;
      entrega.situacao = "devolvida";
      removerSaidaEspelhada(entrega.identificadorDoLancamento);
    } else if (!novaData && entrega.situacao == "devolvida") {
      if (itemDaData && entrega.quantidade > saldoDoItem(itemDaData)) {
        alert("Quantidade maior que o saldo: só há " + saldoDoItem(itemDaData) +
          " " + itemDaData.unidade + " de " + itemDaData.descricao + ".");
        desenharTela();
        return;
      }
      if (itemDaData) itemDaData.saida += entrega.quantidade;
      entrega.situacao = "entregue";
      if (!entrega.identificadorDoLancamento) {
        entrega.identificadorDoLancamento = novoIdentificadorDoLancamento();
        entrega.origemDoLancamento = "ficha-de-epi";
      }
      criarSaidaEspelhada(entrega, entrega.identificadorDoLancamento, "ficha-de-epi");
    }
    entrega.dataDevolucao = novaData;
  } else {
    entrega[campo] = campoEditado.value.trim();
    if (campo == "ca") {
      preencherCaEmBrancoDasEntregas(entregas, entrega.codigo, entrega.ca);
    }
    if (campo == "colaborador") {
      atualizarSaidaEspelhada(entrega.identificadorDoLancamento,
        { colaborador: entrega.colaborador });
    }
    if (campo == "dataEntrega" && entrega.dataEntrega) {
      atualizarSaidaEspelhada(entrega.identificadorDoLancamento,
        { dataEHora: entrega.dataEntrega + "T12:00:00" });
    }
  }
  salvarRegistrosDaSeguranca("entregasDeEpi", entregas);
  salvarItens(itens);
  if (campo == "matricula") {
    preencherMatriculasEmBrancoNasListas(entrega.colaborador, entrega.matricula);
  } else if (campo == "colaborador") {
    acertarMatriculasEmBrancoNasListas();
  }
  desenharTela();
}

// Devolver registra a data e a quantidade volta ao estoque
function devolverEpi(posicao) {
  var entregas = carregarRegistrosDaSeguranca("entregasDeEpi");
  var entrega = entregas[posicao];
  if (!entrega || entrega.situacao == "devolvida") return;
  var itens = carregarItens();
  var item = itemDaEntrega(itens, entrega);
  if (item) item.saida -= entrega.quantidade;
  entrega.situacao = "devolvida";
  entrega.dataDevolucao = dataDeHoje();
  removerSaidaEspelhada(entrega.identificadorDoLancamento);
  salvarRegistrosDaSeguranca("entregasDeEpi", entregas);
  salvarItens(itens);
  desenharTela();
}

// Apaga as entregas selecionadas, devolvendo ao estoque as não devolvidas
function apagarEntregasDeEpiSelecionadas() {
  var selecionadas = Array.from(document.querySelectorAll(".epi-selecionado:checked"))
    .map(function (caixa) { return parseInt(caixa.value); });
  if (selecionadas.length == 0) {
    alert("Selecione pelo menos uma linha para apagar.");
    return;
  }
  if (!confirm(selecionadas.length == 1
      ? "Apagar uma entrega?"
      : "Apagar " + selecionadas.length + " entregas?")) return;
  var entregas = carregarRegistrosDaSeguranca("entregasDeEpi");
  var itens = carregarItens();
  selecionadas.forEach(function (posicao) {
    var entrega = entregas[posicao];
    if (entrega && entrega.situacao != "devolvida") {
      var item = itemDaEntrega(itens, entrega);
      if (item) item.saida -= entrega.quantidade;
    }
    if (entrega) removerSaidaEspelhada(entrega.identificadorDoLancamento);
  });
  salvarRegistrosDaSeguranca("entregasDeEpi", entregas.filter(function (entrega, posicao) {
    return selecionadas.indexOf(posicao) == -1;
  }));
  salvarItens(itens);
  desenharTela();
}

// Dados do cabeçalho da ficha, vindos da ordem de serviço do colaborador
function dadosDoCabecalhoDaFicha(colaborador, matricula) {
  var ordens = carregarRegistrosDaSeguranca("ordensDeServico");
  var ordemDoColaborador = null;
  ordens.forEach(function (ordem) {
    var mesmoNome = normalizarTextoDoColaborador(ordem.colaborador) ==
      normalizarTextoDoColaborador(colaborador);
    var mesmaMatricula = matricula && ordem.matricula == matricula;
    if (mesmoNome || mesmaMatricula) ordemDoColaborador = ordem;
  });
  return {
    colaborador: colaborador || "",
    matricula: matricula || "",
    funcao: ordemDoColaborador ? funcaoDaOrdemDeServico(ordemDoColaborador) : "",
    secao: ordemDoColaborador ? ordemDoColaborador.setor || "" : "",
    admissao: ordemDoColaborador ? ordemDoColaborador.admissao || "" : "",
    demissao: "",
    empresa: (ordemDoColaborador && ordemDoColaborador.empresa) ||
      nomeDaEmpresaSalvo()
  };
}

// Página da ficha no modelo de controle e entrega de EPI
function paginaDaFichaDeEpi(dados, entregas, emBranco) {
  var totalDeLinhas = Math.max(20, entregas.length);
  var linhas = "";
  for (var posicao = 0; posicao < totalDeLinhas; posicao++) {
    var entrega = entregas[posicao];
    linhas += "<tr>" +
      "<td>" + (entrega ? formatarData(entrega.dataEntrega) : "") + "</td>" +
      "<td>" + (entrega ? formatarData(entrega.dataDevolucao) : "") + "</td>" +
      "<td>" + (entrega ? escaparTexto(entrega.quantidade) : "") + "</td>" +
      "<td>" + (entrega ? escaparTexto(entrega.unidade || "") : "") + "</td>" +
      '<td class="descricao-do-equipamento">' +
        (entrega ? escaparTexto(entrega.descricao) : "") + "</td>" +
      "<td>" + (entrega ? escaparTexto(entrega.ca || "") : "") + "</td>" +
      "<td></td></tr>";
  }
  return '<div class="documento-da-ficha-de-epi">' +
    '<table class="cabecalho-da-ficha"><tbody><tr>' +
    '<td class="logotipo-da-empresa">' +
      escaparTexto(dados.empresa || "Logotipo da Empresa") + "</td>" +
    '<td class="titulo-da-ficha">FICHA DE CONTROLE E ENTREGA DE EPI</td>' +
    "</tr></tbody></table>" +
    '<table class="dados-da-ficha"><tbody>' +
    "<tr><td><b>NOME:</b> " + escaparTexto(dados.colaborador) + "</td>" +
    "<td><b>Nº DE REGISTRO:</b> " + escaparTexto(dados.matricula) + "</td>" +
    "<td><b>DATA ADMISSÃO:</b> " + formatarData(dados.admissao) + "</td></tr>" +
    "<tr><td><b>FUNÇÃO:</b> " + escaparTexto(dados.funcao) + "</td>" +
    "<td><b>SETOR:</b> " + escaparTexto(dados.secao) + "</td>" +
    "<td><b>DATA DEMISSÃO:</b> " + formatarData(dados.demissao) + "</td></tr>" +
    "</tbody></table>" +
    '<p class="texto-da-ficha">Confirmo que recebi os EPI\'s (Equipamentos ' +
    "de proteção Individual) para meu uso obrigatório, observando as " +
    "recomendações da NR 06. Declaro ciente que terei que devolvê-los caso " +
    "ocorra meu desligamento da empresa.</p>" +
    '<p class="assinatura-da-ficha"><b>DATA:</b> ' +
    (emBranco ? "_____/_____/_________" : formatarData(dataDeHoje())) +
    ' &nbsp;&nbsp; <b>ASSINATURA DO FUNCIONÁRIO</b> ' +
    '<span class="linha-para-assinar"></span></p>' +
    '<table class="tabela-da-ficha"><colgroup>' +
    '<col class="coluna-da-data"><col class="coluna-da-data">' +
    '<col class="coluna-da-quantidade"><col class="coluna-da-unidade">' +
    '<col class="coluna-da-descricao"><col class="coluna-do-ca">' +
    '<col class="coluna-da-assinatura"></colgroup><thead>' +
    '<tr><th colspan="2">DATA</th><th rowspan="2">QUANT.</th>' +
    '<th rowspan="2">UNID.</th>' +
    '<th rowspan="2">DESCRIÇÃO DO EQUIPAMENTO</th>' +
    '<th rowspan="2">Nº DO C.A.</th><th rowspan="2">ASSINATURA</th></tr>' +
    "<tr><th>RETIREI</th><th>DEVOLVI</th></tr></thead>" +
    "<tbody>" + linhas + "</tbody></table></div>";
}

// Ficha impressa das entregas selecionadas, uma folha por colaborador
function gerarFichaDasSelecionadas() {
  var selecionadas = selecionadosDaSeguranca("epi-selecionado", "entregasDeEpi");
  if (selecionadas.length == 0) return;
  var grupos = [];
  selecionadas.forEach(function (entrega) {
    var grupo = grupos.filter(function (grupoAtual) {
      return normalizarTextoDoColaborador(grupoAtual[0].colaborador) ==
        normalizarTextoDoColaborador(entrega.colaborador);
    })[0];
    if (grupo) grupo.push(entrega); else grupos.push([entrega]);
  });
  imprimirFolhasDaSeguranca("Ficha de controle e entrega de EPI",
    grupos.map(function (grupo) {
      var primeira = grupo[0];
      return paginaDaFichaDeEpi(
        dadosDoCabecalhoDaFicha(primeira.colaborador, primeira.matricula),
        grupo, false);
    }));
}

// Ficha em branco no mesmo modelo, para preencher à mão
function gerarPlanilhaEmBrancoDaFichaDeEpi() {
  var dadosEmBranco = { colaborador: "", matricula: "", funcao: "",
    secao: "", admissao: "", demissao: "", empresa: nomeDaEmpresaSalvo() };
  imprimirFolhasDaSeguranca("Ficha de controle e entrega de EPI",
    [paginaDaFichaDeEpi(dadosEmBranco, [], true)]);
}

// ===== Ordem de serviço =====

// Texto padrão da ordem de serviço, conforme a NR-1
var textoPadraoDaOrdemDeServico =
  "Pela presente Ordem de Serviço, objetivamos informar os trabalhadores " +
  "que executam suas atividades laborais nesse setor, conforme estabelece " +
  "a NR-1, item 1.7, sobre as condições de segurança e saúde às quais " +
  "estão expostos, como medida preventiva e, tendo como parâmetro os " +
  "agentes físicos, químicos, e biológicos citados na NR-9 – Programa de " +
  "Prevenção de Riscos Ambientais (Lei nº 6.514 de 22/12/1977, Portaria " +
  "nº 3.214 de 08/06/1978), bem como os procedimentos de aplicação da " +
  "NR-6 – Equipamento de Proteção Individual – EPI, NR-17 – Ergonomia, " +
  "de forma a padronizar comportamentos para prevenir acidentes e/ou " +
  "doenças ocupacionais.";

// Campos da ordem começam em branco, para preencher do zero
var exemploDaOrdemDeServico = {
  funcao: "", atividades: "", riscoFisicos: "", riscoQuimicos: "",
  riscoBiologicos: "", riscoErgonomicos: "", riscoAcidentes: "",
  episNecessarios: "", medidasPreventivas: ""
};

// Função única da ordem; ordens antigas guardavam em cargo ou cbo
function funcaoDaOrdemDeServico(ordem) {
  return ordem.funcao || ordem.cargo || ordem.cbo || "";
}

// Colunas da tabela de ordens, com os campos do modelo impresso
function colunasDasOrdensDeServico() {
  return [
    colunaDeNumeroDaSeguranca("numeroDaOrdem", "Nº da Ordem"),
    colunaDeTextoDaSeguranca("colaborador", "Nome do colaborador"),
    colunaDeTextoDaSeguranca("matricula", "Matrícula"),
    { campo: "funcao", nome: "Função",
      valorDoFiltro: function (linha) {
        return funcaoDaOrdemDeServico(linha.registro);
      },
      valorDaOrdenacao: function (linha) {
        return funcaoDaOrdemDeServico(linha.registro);
      } },
    colunaDeDataDaSeguranca("admissao", "Admissão"),
    colunaDeTextoDaSeguranca("setor", "Setor"),
    colunaDeTextoDaSeguranca("atividades", "Atividades"),
    colunaDeTextoDaSeguranca("riscoFisicos", "Riscos físicos"),
    colunaDeTextoDaSeguranca("riscoQuimicos", "Riscos químicos"),
    colunaDeTextoDaSeguranca("riscoBiologicos", "Riscos biológicos"),
    colunaDeTextoDaSeguranca("riscoErgonomicos", "Riscos ergonômicos"),
    colunaDeTextoDaSeguranca("riscoAcidentes", "Riscos de acidentes"),
    colunaDeTextoDaSeguranca("episNecessarios", "EPIs necessários"),
    { campo: "medidasPreventivas", nome: "Medidas preventivas",
      valorDoFiltro: function (linha) {
        return linha.registro.medidasPreventivas ||
          linha.registro.medidas || "";
      },
      valorDaOrdenacao: function (linha) {
        return linha.registro.medidasPreventivas ||
          linha.registro.medidas || "";
      } },
    colunaDeDataDaSeguranca("data", "Data"),
    colunaDeTextoDaSeguranca("responsavel", "Responsável/TST"),
    colunaDeTextoDaSeguranca("empresa", "Empresa")
  ];
}

// Ordens antigas ganham número, na ordem em que foram registradas
function garantirNumerosDasOrdens(ordens) {
  var maiorNumero = 0;
  ordens.forEach(function (ordem) {
    if (Number(ordem.numeroDaOrdem) > maiorNumero) {
      maiorNumero = Number(ordem.numeroDaOrdem);
    }
  });
  var mudou = false;
  ordens.forEach(function (ordem) {
    // Cargo e função eram o mesmo campo: fica só a função
    if (ordem.cargo || ordem.cbo) {
      if (!ordem.funcao) ordem.funcao = ordem.cargo || ordem.cbo;
      delete ordem.cargo;
      delete ordem.cbo;
      mudou = true;
    }
    if (!Number(ordem.numeroDaOrdem)) {
      maiorNumero++;
      ordem.numeroDaOrdem = maiorNumero;
      mudou = true;
    }
  });
  if (mudou) salvarRegistrosDaSeguranca("ordensDeServico", ordens);
  return ordens;
}

// Próximo número da ordem, seguindo a sequência já registrada
function proximoNumeroDaOrdem(ordens) {
  var maiorNumero = 0;
  ordens.forEach(function (ordem) {
    if (Number(ordem.numeroDaOrdem) > maiorNumero) {
      maiorNumero = Number(ordem.numeroDaOrdem);
    }
  });
  return maiorNumero + 1;
}

// Campo de texto longo do formulário, já com o exemplo preenchido
function campoLongoDaOrdem(classeDoCampo, idDoCampo, rotulo, valor, linhas) {
  return '<label class="' + classeDoCampo + '">' + rotulo +
    '<textarea id="' + idDoCampo + '" rows="' + linhas + '">' +
    escaparTexto(valor) + "</textarea></label>";
}

// Tela da ordem de serviço, no modelo da NR-1
function desenharTelaDeOrdemDeServico() {
  var ordens = garantirNumerosDasOrdens(
    carregarRegistrosDaSeguranca("ordensDeServico"));
  var exemplo = exemploDaOrdemDeServico;
  return "<h1>Ordem de serviço</h1>" + desenharResumoDaSeguranca([
    { rotulo: "Ordens no mês", valor: registrosDoMesDaSeguranca(ordens, "data").length },
    { rotulo: "Total de ordens", valor: ordens.length },
    { rotulo: "Próxima ordem", valor: "Nº " +
      String(proximoNumeroDaOrdem(ordens)).padStart(2, "0") }
  ]) +
  '<div class="formulario-de-entrada formulario-da-seguranca">' +
    '<label class="campo-de-dois">Nome da empresa' +
    '<input id="campo-empresa-da-ordem" placeholder="Empresa que emite a ordem" value="' +
    escaparTexto(nomeDaEmpresaSalvo()).replace(/"/g, "&quot;") + '"></label>' +
    campoDoResponsavelDaSeguranca("campo-de-dois", "campo-responsavel-da-ordem",
      "Responsável/TST", "Quem emite a ordem") +
    '<label class="campo-de-dois">Data<input id="campo-data-da-ordem" ' +
    'type="date" value="' + dataDeHoje() + '"></label>' +
    campoDoNomeDoColaborador("campo-descricao", "campo-colaborador-da-ordem",
      "campo-matricula-da-ordem", "Quem assina a ordem") +
    campoDaMatriculaDoColaborador("campo-colaborador-da-ordem",
      "campo-matricula-da-ordem") +
    '<label class="campo-de-dois">Função<input id="campo-funcao-da-ordem" value="' +
    escaparTexto(exemplo.funcao) + '"></label>' +
    '<label class="campo-de-dois">Admissão' +
    '<input id="campo-admissao-da-ordem" type="date"></label>' +
    '<label class="campo-de-dois">Setor' +
    '<input id="campo-setor-da-ordem" placeholder="Ex.: Subestação"></label>' +
    campoLongoDaOrdem("campo-inteiro", "campo-atividades-da-ordem",
      "Atividades", exemplo.atividades, 4) +
    campoLongoDaOrdem("campo-de-tres", "campo-risco-fisicos-da-ordem",
      "Riscos físicos", exemplo.riscoFisicos, 2) +
    campoLongoDaOrdem("campo-de-tres", "campo-risco-quimicos-da-ordem",
      "Riscos químicos", exemplo.riscoQuimicos, 2) +
    campoLongoDaOrdem("campo-de-tres", "campo-risco-biologicos-da-ordem",
      "Riscos biológicos", exemplo.riscoBiologicos, 2) +
    campoLongoDaOrdem("campo-de-tres", "campo-risco-ergonomicos-da-ordem",
      "Riscos ergonômicos", exemplo.riscoErgonomicos, 2) +
    campoLongoDaOrdem("campo-inteiro", "campo-risco-acidentes-da-ordem",
      "Riscos de acidentes", exemplo.riscoAcidentes, 3) +
    campoLongoDaOrdem("campo-de-tres", "campo-epis-da-ordem",
      "EPIs necessários (um por linha)", exemplo.episNecessarios, 6) +
    campoLongoDaOrdem("campo-de-tres", "campo-medidas-da-ordem",
      "Medidas preventivas (uma por linha)", exemplo.medidasPreventivas, 6) +
    '<button class="botao-registrar botao-registrar-no-fim" onclick="registrarOrdemDeServico()">Registrar ordem</button>' +
  "</div>" +
  desenharTabelaDeOrdensDeServico();
}

// Registra a ordem com o próximo número da sequência
function registrarOrdemDeServico() {
  var colaborador = textoDoCampoDaSeguranca("campo-colaborador-da-ordem");
  var funcao = textoDoCampoDaSeguranca("campo-funcao-da-ordem");
  if (!colaborador) { alert("Informe o nome do colaborador."); return; }
  if (!funcao) { alert("Informe a função do colaborador."); return; }
  var empresa = textoDoCampoDaSeguranca("campo-empresa-da-ordem");
  salvarNomeDaEmpresa(empresa);
  var ordens = garantirNumerosDasOrdens(
    carregarRegistrosDaSeguranca("ordensDeServico"));
  var medidasPreventivas = textoDoCampoDaSeguranca("campo-medidas-da-ordem");
  ordens.push({
    numeroDaOrdem: proximoNumeroDaOrdem(ordens),
    empresa: empresa,
    colaborador: colaborador,
    matricula: textoDoCampoDaSeguranca("campo-matricula-da-ordem") ||
      buscarMatriculaPeloNome(colaborador),
    funcao: funcao,
    admissao: document.getElementById("campo-admissao-da-ordem").value,
    setor: textoDoCampoDaSeguranca("campo-setor-da-ordem"),
    atividades: textoDoCampoDaSeguranca("campo-atividades-da-ordem"),
    riscoFisicos: textoDoCampoDaSeguranca("campo-risco-fisicos-da-ordem"),
    riscoQuimicos: textoDoCampoDaSeguranca("campo-risco-quimicos-da-ordem"),
    riscoBiologicos: textoDoCampoDaSeguranca("campo-risco-biologicos-da-ordem"),
    riscoErgonomicos: textoDoCampoDaSeguranca("campo-risco-ergonomicos-da-ordem"),
    riscoAcidentes: textoDoCampoDaSeguranca("campo-risco-acidentes-da-ordem"),
    episNecessarios: textoDoCampoDaSeguranca("campo-epis-da-ordem"),
    medidasPreventivas: medidasPreventivas,
    medidas: medidasPreventivas,
    data: document.getElementById("campo-data-da-ordem").value || dataDeHoje(),
    responsavel: textoDoCampoDaSeguranca("campo-responsavel-da-ordem")
  });
  salvarRegistrosDaSeguranca("ordensDeServico", ordens);
  desenharTela();
}

// Célula de texto longo editável, sem perder as quebras de linha
function celulaLongaDaOrdem(ordem, posicao, campo, valor) {
  return '<td><textarea rows="2" data-posicao="' + posicao +
    '" data-campo="' + campo +
    '" onchange="editarRegistroDaSeguranca(this, \'ordensDeServico\')">' +
    escaparTexto(valor || "") + "</textarea></td>";
}

// Tabela de ordens registradas, editável e com filtros
function desenharTabelaDeOrdensDeServico() {
  var editar = "editarRegistroDaSeguranca(this, 'ordensDeServico')";
  return desenharTabelaDaSeguranca({
    tabela: "ordensServico",
    titulo: "Ordens de serviço registradas",
    registros: garantirNumerosDasOrdens(
      carregarRegistrosDaSeguranca("ordensDeServico")),
    colunas: colunasDasOrdensDeServico(),
    classeDeSelecao: "ordem-selecionada",
    idDoBotaoGerar: "botao-gerar-ordem",
    rotuloDoBotaoGerar: "Gerar ordem",
    aoGerar: "gerarOrdensSelecionadas()",
    aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDaOrdem()",
    aoApagar: "apagarRegistrosDaSeguranca('ordem-selecionada', " +
      "'ordensDeServico', 'uma ordem', 'ordens')",
    mensagemVazia: "Nenhuma ordem de serviço registrada ainda.",
    celulas: function (ordem, posicao) {
      return celulaDeNumeroDaSeguranca(ordem, posicao, "numeroDaOrdem", editar) +
        celulaDeTextoDaSeguranca(ordem, posicao, "colaborador", editar) +
        celulaDeTextoDaSeguranca(ordem, posicao, "matricula", editar) +
        celulaDeTextoDaSeguranca(
          { funcao: funcaoDaOrdemDeServico(ordem) }, posicao, "funcao", editar) +
        celulaDeDataDaSeguranca(ordem, posicao, "admissao", editar) +
        celulaDeTextoDaSeguranca(ordem, posicao, "setor", editar) +
        celulaLongaDaOrdem(ordem, posicao, "atividades", ordem.atividades) +
        celulaLongaDaOrdem(ordem, posicao, "riscoFisicos", ordem.riscoFisicos) +
        celulaLongaDaOrdem(ordem, posicao, "riscoQuimicos", ordem.riscoQuimicos) +
        celulaLongaDaOrdem(ordem, posicao, "riscoBiologicos", ordem.riscoBiologicos) +
        celulaLongaDaOrdem(ordem, posicao, "riscoErgonomicos", ordem.riscoErgonomicos) +
        celulaLongaDaOrdem(ordem, posicao, "riscoAcidentes",
          ordem.riscoAcidentes || ordem.riscos) +
        celulaLongaDaOrdem(ordem, posicao, "episNecessarios", ordem.episNecessarios) +
        celulaLongaDaOrdem(ordem, posicao, "medidasPreventivas",
          ordem.medidasPreventivas || ordem.medidas) +
        celulaDeDataDaSeguranca(ordem, posicao, "data", editar) +
        celulaDeTextoDaSeguranca(ordem, posicao, "responsavel", editar) +
        celulaDeTextoDaSeguranca(ordem, posicao, "empresa", editar);
    }
  });
}

// Linhas pautadas para escrever à mão na ordem em branco
function linhasPautadasDaOrdem(quantidadeDeLinhas) {
  var linhas = "";
  for (var posicao = 0; posicao < quantidadeDeLinhas; posicao++) {
    linhas += '<div class="linha-pautada-da-ordem"></div>';
  }
  return '<div class="linhas-pautadas-da-ordem">' + linhas + "</div>";
}

// Grade de checkbox para marcar à mão na ordem em branco
function gradeDeCheckboxDaOrdem(itens) {
  var celulas = itens.map(function (item) {
    return '<div class="item-de-checkbox-da-ordem">' +
      '<span class="caixinha-da-ordem">☐</span> ' + item + "</div>";
  });
  celulas.push('<div class="item-de-checkbox-da-ordem outros-da-ordem">' +
    '<span class="caixinha-da-ordem">☐</span> Outros:' +
    '<span class="linha-de-outros-da-ordem"></span></div>');
  return '<div class="grade-de-checkbox-da-ordem">' +
    celulas.join("") + "</div>";
}

// Principais riscos de obra, para marcar na ordem em branco
var riscosDeObraDaOrdem = [
  "Agentes biológicos", "Armazenamento inadequado",
  "Arranjo físico inadequado", "Calor",
  "Choque elétrico", "Cimento/cal (álcalis cáusticos)",
  "Cortes", "Esforço físico/levantamento de peso",
  "Iluminação deficiente", "Improvisação de ferramentas",
  "Máquinas sem proteção", "Perfurações",
  "Poeira", "Posturas inadequadas",
  "Projeção de partículas", "Queda de altura",
  "Queda de objetos", "Ruído",
  "Soterramento", "Trabalho em espaço confinado",
  "Umidade", "Vibração"
];

// EPIs usados em obra, para marcar na ordem em branco
var episDeObraDaOrdem = [
  "Avental", "Botina com biqueira",
  "Calçado de segurança", "Capacete",
  "Cinto de segurança com trava-quedas", "Colete refletivo",
  "Luva de látex", "Luva de raspa",
  "Luva nitrílica", "Máscara/respirador",
  "Óculos de segurança", "Perneira",
  "Protetor auditivo", "Protetor facial"
];

// Faixa azul de título de seção da ordem impressa
function faixaDaOrdemDeServico(titulo) {
  return '<div class="faixa-da-ordem">' + titulo + "</div>";
}

// Página da ordem de serviço no modelo com faixas azuis
function paginaDaOrdemDeServico(ordem, emBranco) {
  var empresa = ordem.empresa || nomeDaEmpresaSalvo();
  var numero = emBranco ? "________________"
    : String(Number(ordem.numeroDaOrdem) || 0).padStart(2, "0");
  var riscos = [
    ["Físicos", ordem.riscoFisicos],
    ["Químicos", ordem.riscoQuimicos],
    ["Biológicos", ordem.riscoBiologicos],
    ["Ergonômicos", ordem.riscoErgonomicos],
    ["Acidentes", ordem.riscoAcidentes]
  ];
  var temRiscosSeparados = riscos.some(function (risco) { return risco[1]; });
  var corpoDosRiscos;
  if (temRiscosSeparados) {
    corpoDosRiscos = "<ul>" + riscos.map(function (risco) {
      return "<li><b>" + risco[0] + ":</b> " +
        textoImpressoComQuebras(risco[1] || "") + "</li>";
    }).join("") + "</ul>";
  } else if (ordem.riscos) {
    corpoDosRiscos = "<p>" + textoImpressoComQuebras(ordem.riscos) + "</p>";
  } else {
    corpoDosRiscos = '<div class="espaco-em-branco espaco-alto"></div>';
  }
  return '<div class="documento-da-ordem-de-servico' +
    (emBranco ? " ordem-em-branco" : "") + '">' +
    (emBranco
      ? '<p class="empresa-da-ordem linha-da-empresa-da-ordem">' +
        "<b>Empresa:</b>" +
        '<span class="linha-para-escrever-da-ordem"></span></p>'
      : '<p class="empresa-da-ordem">' + escaparTexto(empresa) + "</p>") +
    '<div class="titulo-da-ordem"><h1>ORDEM DE SERVIÇO – O.S.</h1>' +
    '<div class="numero-e-data-da-ordem">' +
    '<b class="numero-da-ordem">Nº da Ordem: ' + numero + "</b>" +
    '<b class="data-do-topo-da-ordem">Data: ' +
    (emBranco ? "_____/_____/_________" : formatarData(ordem.data)) +
    "</b></div></div>" +
    '<div class="quadro-da-ordem">' +
    '<table class="dados-da-ordem"><tbody>' +
    "<tr><td><b>Nome:</b> " + escaparTexto(ordem.colaborador || "") + "</td>" +
    "<td><b>Admissão:</b> " + formatarData(ordem.admissao) + "</td></tr>" +
    "<tr><td><b>Função:</b> " +
      escaparTexto(funcaoDaOrdemDeServico(ordem)) + "</td>" +
    "<td><b>Matrícula:</b> " + escaparTexto(ordem.matricula || "") +
    "</td></tr>" +
    "</tbody></table>" +
    '<p class="texto-da-ordem">' + textoPadraoDaOrdemDeServico + "</p>" +
    faixaDaOrdemDeServico("ATIVIDADES") +
    '<div class="conteudo-da-ordem">' + (emBranco
      ? linhasPautadasDaOrdem(4)
      : ordem.atividades
        ? "<p>" + textoImpressoComQuebras(ordem.atividades) + "</p>"
        : '<div class="espaco-em-branco espaco-alto"></div>') + "</div>" +
    faixaDaOrdemDeServico("RISCO E AVALIAÇÃO") +
    '<div class="conteudo-da-ordem">' + (emBranco
      ? gradeDeCheckboxDaOrdem(riscosDeObraDaOrdem)
      : corpoDosRiscos) + "</div>" +
    faixaDaOrdemDeServico(
      "EQUIPAMENTOS DE PROTEÇÃO INDIVIDUAL (EPI) NECESSÁRIOS E/OU UTILIZADOS") +
    '<div class="conteudo-da-ordem">' + (emBranco
      ? gradeDeCheckboxDaOrdem(episDeObraDaOrdem)
      : listaImpressaDaSeguranca(ordem.episNecessarios)) + "</div>" +
    faixaDaOrdemDeServico("MEDIDAS PREVENTIVAS PARA OS RISCOS DE AMBIENTAIS") +
    '<div class="conteudo-da-ordem">' + (emBranco
      ? linhasPautadasDaOrdem(3)
      : listaImpressaDaSeguranca(ordem.medidasPreventivas || ordem.medidas)) +
    "</div></div>" +
    '<div class="assinaturas-da-ordem">' +
    '<div class="assinatura-da-ordem"><div class="linha-da-assinatura-da-ordem">' +
    escaparTexto(ordem.colaborador || "") +
    "</div><small>Colaborador</small></div>" +
    '<div class="assinatura-da-ordem"><div class="linha-da-assinatura-da-ordem">' +
    escaparTexto(ordem.responsavel || "") +
    "</div><small>Responsável/TST</small></div></div>" +
    "</div>";
}

// Imprime as ordens selecionadas, uma folha para cada uma
function gerarOrdensSelecionadas() {
  var selecionadas = selecionadosDaSeguranca("ordem-selecionada",
    "ordensDeServico");
  if (selecionadas.length == 0) return;
  garantirNumerosDasOrdens(carregarRegistrosDaSeguranca("ordensDeServico"));
  imprimirFolhasDaSeguranca("Ordem de serviço",
    selecionadas.map(function (ordem) {
      return paginaDaOrdemDeServico(ordem, false);
    }));
}

// Ordem em branco no mesmo modelo, para preencher à mão
function gerarPlanilhaEmBrancoDaOrdem() {
  imprimirFolhasDaSeguranca("Ordem de serviço",
    [paginaDaOrdemDeServico({ empresa: nomeDaEmpresaSalvo() }, true)]);
}

// ===== Análise Preliminar de Risco (APR) =====

// Listas da APR, como nos modelos, em ordem alfabética
var perguntasDaAnalisePessoalDaApr = [
  "As ferramentas/equipamentos da equipe estão ok",
  "As pessoas sabem onde a equipe está",
  "Existe rota de fuga",
  "Os equipamentos e máquinas estarão desligados",
  "Todos conhecem a atividade a ser executada",
  "Todos estão habilitados e autorizados a executá-la",
  "Todos se sentem bem para executar a atividade"
];
var acessosRestritosDaApr = [
  "Carregamento de produtos ou carga perigosas",
  "Média e alta tensão NR-10",
  "Sala elétrica, casa de comando, subestações",
  "Torres de controle"
];
var atividadesComPtDaApr = [
  "Espaço confinado", "Explosivos (detonações)",
  "Içamento", "Trabalho em altura"
];
var riscosPotenciaisDaApr = [
  "Choque elétrico", "Concentração de vapores orgânicos, incêndio, explosão",
  "Contato com ferramentas e peças com cantos vivos, rebarbas",
  "Contato de produto químico com a pele", "Detonações",
  "Escavação/desmoronamento", "Escoriações/ferimentos",
  "Explosão", "Expor terceiros em perigo", "Exposição a fumos metálicos",
  "Exposição a gases e vapores", "Exposição a poeiras", "Exposição ao sol",
  "Fatores ergonômicos", "Levantamento/transporte de peso",
  "Manuseio de equipamentos de guindar",
  "Manuseio de produtos inflamáveis (fogo, explosões)",
  "Movimentação de máquinas", "Piso escorregadio", "Produtos inflamáveis",
  "Projeção de partículas", "Queda de andaime", "Queda de diferença de nível",
  "Queda de escada", "Queda de objetos em geral", "Ruído excessivo",
  "Torção/fraturas", "Trabalho a quente",
  "Trabalho a quente ou projeção de faíscas com risco de explosão",
  "Trabalho em espaço confinado", "Trabalho sobre telhado",
  "Uso de veículo/atropelamento"
];
var episNecessariosDaApr = [
  "Avental de PVC/raspa", "Botina com bico de aço",
  "Botina com bico PVC (eletricista)", "Capacete com jugular",
  "Cinto tipo paraquedista", "Coberturas isolantes", "Cones de sinalização",
  "Conjunto de ferramentas", "Escoramento", "Extintores",
  "Fita de sinalização", "Guarda-corpo", "Isolamento da área",
  "Linha de vida móvel", "Luva de malha", "Luva de PVC", "Luva de raspa",
  "Luva de vaqueta", "Luva isolante (eletricista)", "Luva nitrílica",
  "Luva PFF1", "Mangote de raspa", "Máscara com filtro", "Máscara PFF2",
  "Máscara soldador", "Óculos de proteção incolor",
  "Óculos de proteção lente escura", "Óculos tipo maçarico", "Perneira",
  "Perneira de raspa", "Placas de sinalização", "Protetor auricular tipo concha",
  "Protetor auricular tipo plug", "Protetor facial", "Talabarte Y ou 2 talabartes",
  "Tapume para solda", "Uniforme (calça e camisa)", "Uniforme para eletricista"
];
var medidasPreventivasDaApr = [
  "Acender somente com acendedor de maçarico",
  "Afastar as mãos da zona de ação de equipamentos e ferramentas",
  "Analisar o ambiente antes do início da tarefa",
  "Armazenar inflamável em local adequado",
  "Armazenar materiais e equipamentos adequadamente",
  "Colaborador capacitado e treinado",
  "Colaborador treinado e habilitado para trabalho em altura",
  "Condições climáticas favoráveis",
  "Condutor habilitado na categoria do veículo",
  "Cuidados com parte elétrica, cabos e extensões",
  "Desenergizar as redes", "Dirigir em velocidade às condições da via obedecendo sinalização",
  "Embalar/amarrar peças para o transporte",
  "Equipamento de solda com válvula ante-chama",
  "Informar os envolvidos da área",
  "Manter áreas sinalizadas e/ou isoladas",
  "Manter cilindros de gás na vertical, amarrados em local seguro",
  "Manter ferramentas e equipamentos em boas condições",
  "Manter fogo e faísca afastados de inflamáveis",
  "Manter seguro o transporte de ferramentas e materiais em altura",
  "Não ficar ou passar embaixo de cargas suspensas",
  "Prender escada extensível",
  "Proteger líquidos inflamáveis e materiais combustíveis",
  "Sinalizar equipamentos elétricos (cartões/cadeados/chaves)",
  "Travar cintos/talabartes", "Usar escadas com pé de borracha/antiderrapante",
  "Usar escadas de madeira e fibra em bom estado", "Uso do guarda-corpo",
  "Utilizar iluminação", "Utilizar linha de vida"
];

// Itens da APR em ordem alfabética, ignorando acentos
function ordenarItensDaApr(itens) {
  return itens.slice().sort(function (primeiro, segundo) {
    var a = normalizarTextoDoColaborador(primeiro);
    var b = normalizarTextoDoColaborador(segundo);
    return a < b ? -1 : a > b ? 1 : 0;
  });
}

// Grade de checkbox clicáveis do formulário da APR
function gradeDeCheckboxDoFormularioDaApr(classeDosItens, itens, idDosOutros) {
  return '<div class="grade-de-checkbox-da-apr">' + ordenarItensDaApr(itens).map(function (item) {
    return '<label class="item-de-checkbox-da-apr"><input type="checkbox" class="' +
      classeDosItens + '" value="' + escaparTexto(item).replace(/"/g, "&quot;") +
      '"> ' + escaparTexto(item) + "</label>";
  }).join("") +
    '<label class="item-de-checkbox-da-apr outros-da-apr">Outros:' +
    '<input id="' + idDosOutros + '" placeholder="Escreva aqui"></label></div>';
}

// Perguntas SIM/NÃO da análise pessoal, uma por linha
function perguntasSimNaoDaApr() {
  return '<div class="grade-de-checkbox-da-apr grade-de-perguntas-do-formulario-da-apr">' +
    ordenarItensDaApr(perguntasDaAnalisePessoalDaApr).map(function (pergunta) {
      var posicao = perguntasDaAnalisePessoalDaApr.indexOf(pergunta);
      return '<label class="item-de-checkbox-da-apr pergunta-da-analise-pessoal-da-apr">' +
        '<span>' + escaparTexto(pergunta) + "</span>" +
        '<select id="campo-analise-pessoal-' + posicao + '">' +
        '<option value="">—</option><option>SIM</option><option>NÃO</option>' +
        "</select></label>";
    }).join("") +
    '<label class="item-de-checkbox-da-apr outros-da-apr">Outros:' +
    '<input id="campo-outros-analise-pessoal-da-apr" placeholder="Outra observação da análise pessoal"></label>' +
    "</div>";
}

// Itens marcados numa grade de checkbox da APR, mais os outros escritos
function itensMarcadosDaApr(classeDosItens, idDosOutros) {
  var marcados = Array.from(document.querySelectorAll("." + classeDosItens + ":checked"))
    .map(function (caixinha) { return caixinha.value; });
  var outros = textoDoCampoDaSeguranca(idDosOutros);
  if (outros) marcados.push("Outros: " + outros);
  return marcados.join("\n");
}

// Próximo número da APR, seguindo a sequência das registradas
function proximoNumeroDaApr(analises) {
  return analises.reduce(function (maior, analise) {
    return Math.max(maior, Number(analise.numeroDaApr) || 0);
  }, 0) + 1;
}

// APRs antigas sem número ganham número ao abrir a tela
function garantirNumerosDasAprs(analises) {
  var mudou = false;
  analises.forEach(function (analise) {
    if (!Number(analise.numeroDaApr)) {
      analise.numeroDaApr = proximoNumeroDaApr(analises);
      mudou = true;
    }
  });
  if (mudou) salvarRegistrosDaSeguranca("analisesDeRisco", analises);
  return analises;
}

function colunasDasAnalisesDeRisco() {
  return [
    colunaDeNumeroDaSeguranca("numeroDaApr", "APR nº"),
    colunaDeTextoDaSeguranca("atividade", "Atividade"),
    colunaDeTextoDaSeguranca("local", "Setor/local"),
    colunaDeTextoDaSeguranca("numeroDaPt", "PT nº"),
    colunaDeDataDaSeguranca("data", "Data"),
    colunaDeTextoDaSeguranca("riscos", "Riscos potenciais"),
    colunaDeTextoDaSeguranca("epis", "EPIs/EPCs necessários"),
    colunaDeTextoDaSeguranca("medidas", "Medidas preventivas"),
    colunaDeTextoDaSeguranca("equipe", "Pessoas liberadas"),
    colunaDeTextoDaSeguranca("responsavel", "Responsável/elaborador")
  ];
}

// Máscara leve da hora digitada à mão, no formato HH:MM
function formatarHoraDigitada(campo) {
  var digitos = campo.value.replace(/\D/g, "").slice(0, 4);
  campo.value = digitos.length > 2
    ? digitos.slice(0, 2) + ":" + digitos.slice(2) : digitos;
}

// Campo de data com hora manual simples, para digitar HH:MM
function campoDeDataEHora(idDaData, rotulo) {
  return '<div class="campo-de-dois campo-de-data-e-hora"><span>' + rotulo + "</span>" +
    '<div class="linha-de-data-e-hora">' +
    '<input id="' + idDaData + '" type="date" value="' + dataDeHoje() + '">' +
    '<input id="' + idDaData + '-hora" class="campo-da-hora" type="text" ' +
    'inputmode="numeric" maxlength="5" placeholder="00:00" aria-label="Hora" ' +
    'oninput="formatarHoraDigitada(this)"></div></div>';
}

// Junta data e hora digitada no formato gravado de antes
function montarDataEHora(idDaData) {
  var data = document.getElementById(idDaData).value;
  if (!data) return "";
  var partes = document.getElementById(idDaData + "-hora").value.split(":");
  var hora = Math.min(23, parseInt(partes[0]) || 0);
  var minuto = Math.min(59, parseInt(partes[1]) || 0);
  return data + "T" + String(hora).padStart(2, "0") + ":" +
    String(minuto).padStart(2, "0");
}

function desenharTelaDeAnaliseDeRisco() {
  var analises = garantirNumerosDasAprs(carregarRegistrosDaSeguranca("analisesDeRisco"));
  return "<h1>Análise Preliminar de Risco (APR)</h1>" + desenharResumoDaSeguranca([
    { rotulo: "APRs no mês", valor: registrosDoMesDaSeguranca(analises, "data").length },
    { rotulo: "Total de APRs", valor: analises.length },
    { rotulo: "Próxima APR", valor: proximoNumeroDaApr(analises) }
  ]) +
  '<div class="formulario-de-entrada formulario-da-seguranca">' +
    '<label class="campo-descricao">Atividade/descrição resumida da tarefa' +
    '<input id="campo-atividade-da-apr" placeholder="Ex.: Troca de isoladores"></label>' +
    '<label class="campo-de-dois">Empresa executante<input id="campo-empresa-da-apr" placeholder="Empresa que executa o serviço"></label>' +
    '<label class="campo-de-dois">Setor/local<input id="campo-local-da-apr" placeholder="Ex.: SE Morangueira, vão 3"></label>' +
    '<label class="campo-de-dois">PT nº<input id="campo-pt-da-apr" placeholder="Permissão de trabalho"></label>' +
    campoDeDataEHora("campo-data-de-inicio-da-apr", "Data de início") +
    campoDeDataEHora("campo-data-de-fim-da-apr", "Data de fim") +
    campoDoResponsavelDaSeguranca("campo-de-dois", "campo-responsavel-da-apr", "Responsável/elaborador", "Quem elaborou a APR") +
    '<label class="campo-de-dois">Nº de emergência/ramal<input id="campo-emergencia-da-apr" placeholder="Telefone ou ramal"></label>' +
    '<div class="campo-inteiro secao-do-formulario-da-apr"><h3>Análise pessoal (individual e/ou equipe)</h3>' +
    perguntasSimNaoDaApr() + "</div>" +
    '<div class="campo-inteiro secao-do-formulario-da-apr"><h3>Acessos a áreas restritas</h3>' +
    '<label>Acesso a área restrita? <select id="campo-area-restrita-da-apr">' +
    '<option value="">—</option><option>SIM</option><option>NÃO</option></select></label>' +
    gradeDeCheckboxDoFormularioDaApr("acesso-da-apr", acessosRestritosDaApr, "campo-outros-acessos-da-apr") + "</div>" +
    '<div class="campo-inteiro secao-do-formulario-da-apr"><h3>Atividades que requerem PT (permissão de trabalho)</h3>' +
    gradeDeCheckboxDoFormularioDaApr("atividade-com-pt-da-apr", atividadesComPtDaApr, "campo-outras-atividades-com-pt-da-apr") + "</div>" +
    '<div class="campo-inteiro secao-do-formulario-da-apr"><h3>Riscos potenciais</h3>' +
    gradeDeCheckboxDoFormularioDaApr("risco-da-apr", riscosPotenciaisDaApr, "campo-outros-riscos-da-apr") + "</div>" +
    '<div class="campo-inteiro secao-do-formulario-da-apr"><h3>EPIs/EPCs necessários</h3>' +
    gradeDeCheckboxDoFormularioDaApr("epi-da-apr", episNecessariosDaApr, "campo-outros-epis-da-apr") + "</div>" +
    '<div class="campo-inteiro secao-do-formulario-da-apr"><h3>Medidas preventivas estabelecidas na APR</h3>' +
    gradeDeCheckboxDoFormularioDaApr("medida-da-apr", medidasPreventivasDaApr, "campo-outras-medidas-da-apr") + "</div>" +
    '<label class="campo-de-dois">Dever de recusa<select id="campo-dever-de-recusa-da-apr">' +
    '<option value="">—</option><option>SIM</option><option>NÃO</option></select></label>' +
    '<label class="campo-descricao">Pessoas liberadas para trabalhar' +
    '<textarea id="campo-equipe-da-apr" rows="3" placeholder="Um nome por linha"></textarea></label>' +
    '<label class="campo-de-dois">Líder da tarefa<input id="campo-lider-da-apr" placeholder="Nome do líder"></label>' +
    '<label class="campo-de-dois">Técnico de Segurança<input id="campo-supervisor-da-apr" placeholder="Nome do técnico de segurança"></label>' +
    '<label class="campo-de-dois">Engenheiro Responsável<input id="campo-responsavel-do-setor-da-apr" placeholder="Nome do engenheiro responsável"></label>' +
    '<button class="botao-registrar botao-registrar-no-fim" onclick="registrarAnaliseDeRisco()">Registrar APR</button>' +
  "</div>" +
  "<p>Selecione as APRs e gere o documento para a equipe assinar.</p>" +
  desenharTabelaDeAnalisesDeRisco();
}

function registrarAnaliseDeRisco() {
  var atividade = textoDoCampoDaSeguranca("campo-atividade-da-apr");
  var local = textoDoCampoDaSeguranca("campo-local-da-apr");
  if (!atividade) { alert("Informe a atividade da APR."); return; }
  if (!local) { alert("Informe o setor/local da atividade."); return; }
  var dataEHoraDeInicio = montarDataEHora("campo-data-de-inicio-da-apr");
  var dataEHoraDeFim = montarDataEHora("campo-data-de-fim-da-apr");
  if (dataEHoraDeInicio && dataEHoraDeFim && dataEHoraDeFim < dataEHoraDeInicio) {
    alert("A data de fim da APR não pode ser antes da data de início.");
    return;
  }
  var analises = garantirNumerosDasAprs(carregarRegistrosDaSeguranca("analisesDeRisco"));
  var empresa = textoDoCampoDaSeguranca("campo-empresa-da-apr");
  salvarNomeDaEmpresa(empresa);
  analises.push({
    numeroDaApr: proximoNumeroDaApr(analises),
    atividade: atividade,
    empresa: empresa,
    local: local,
    numeroDaPt: textoDoCampoDaSeguranca("campo-pt-da-apr"),
    data: (document.getElementById("campo-data-de-inicio-da-apr").value || dataDeHoje()).slice(0, 10),
    dataDeInicio: dataEHoraDeInicio,
    dataDeFim: dataEHoraDeFim,
    responsavel: textoDoCampoDaSeguranca("campo-responsavel-da-apr"),
    emergencia: textoDoCampoDaSeguranca("campo-emergencia-da-apr"),
    analisePessoal: perguntasDaAnalisePessoalDaApr.map(function (pergunta, posicao) {
      var resposta = document.getElementById("campo-analise-pessoal-" + posicao).value;
      return resposta ? pergunta + ": " + resposta : "";
    }).filter(function (linha) { return linha; }).join("\n"),
    outrosAnalisePessoal: textoDoCampoDaSeguranca("campo-outros-analise-pessoal-da-apr"),
    areaRestrita: document.getElementById("campo-area-restrita-da-apr").value,
    acessosRestritos: itensMarcadosDaApr("acesso-da-apr", "campo-outros-acessos-da-apr"),
    atividadesComPt: itensMarcadosDaApr("atividade-com-pt-da-apr", "campo-outras-atividades-com-pt-da-apr"),
    riscos: itensMarcadosDaApr("risco-da-apr", "campo-outros-riscos-da-apr"),
    epis: itensMarcadosDaApr("epi-da-apr", "campo-outros-epis-da-apr"),
    medidas: itensMarcadosDaApr("medida-da-apr", "campo-outras-medidas-da-apr"),
    deverDeRecusa: document.getElementById("campo-dever-de-recusa-da-apr").value,
    equipe: textoDoCampoDaSeguranca("campo-equipe-da-apr"),
    lider: textoDoCampoDaSeguranca("campo-lider-da-apr"),
    supervisor: textoDoCampoDaSeguranca("campo-supervisor-da-apr"),
    responsavelDoSetor: textoDoCampoDaSeguranca("campo-responsavel-do-setor-da-apr")
  });
  salvarRegistrosDaSeguranca("analisesDeRisco", analises);
  desenharTela();
}

function desenharTabelaDeAnalisesDeRisco() {
  var editar = "editarRegistroDaSeguranca(this, 'analisesDeRisco')";
  return desenharTabelaDaSeguranca({
    tabela: "analisesRisco",
    titulo: "APRs registradas",
    registros: carregarRegistrosDaSeguranca("analisesDeRisco"),
    colunas: colunasDasAnalisesDeRisco(),
    classeDeSelecao: "apr-selecionada",
    idDoBotaoGerar: "botao-gerar-apr",
    rotuloDoBotaoGerar: "Gerar APR",
    aoGerar: "gerarAnalisesSelecionadas()",
    aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDaApr()",
    aoApagar: "apagarRegistrosDaSeguranca('apr-selecionada', 'analisesDeRisco', 'uma APR', 'APRs')",
    mensagemVazia: "Nenhuma APR registrada ainda.",
    celulas: function (analise, posicao) {
      return celulaDeNumeroDaSeguranca(analise, posicao, "numeroDaApr", editar, true) +
        celulaDeTextoDaSeguranca(analise, posicao, "atividade", editar) +
        celulaDeTextoDaSeguranca(analise, posicao, "local", editar) +
        celulaDeTextoDaSeguranca(analise, posicao, "numeroDaPt", editar) +
        celulaDeDataDaSeguranca(analise, posicao, "data", editar) +
        celulaDeTextoDaSeguranca(analise, posicao, "riscos", editar) +
        celulaDeTextoDaSeguranca(analise, posicao, "epis", editar) +
        celulaDeTextoDaSeguranca(analise, posicao, "medidas", editar) +
        celulaDeTextoDaSeguranca(analise, posicao, "equipe", editar) +
        celulaDeTextoDaSeguranca(analise, posicao, "responsavel", editar);
    }
  });
}

// Grade impressa de checkbox, marcados com ☑ e livres com ☐
function gradeImpressaDaApr(itens, marcadosEmTexto) {
  var marcados = String(marcadosEmTexto || "").split("\n")
    .map(function (item) { return item.trim(); }).filter(function (item) { return item; });
  var outros = marcados.filter(function (item) { return itens.indexOf(item) == -1; });
  return '<div class="grade-impressa-da-apr">' + ordenarItensDaApr(itens).map(function (item) {
    return '<div class="item-impresso-da-apr">' +
      (marcados.indexOf(item) != -1 ? "☑ " : "☐ ") + escaparTexto(item) + "</div>";
  }).join("") +
    '<div class="item-impresso-da-apr outros-impressos-da-apr">' +
    (outros.length ? "☑ Outros: " + escaparTexto(outros.join("; ").replace(/^Outros: /, ""))
      : "☐ Outros: <span class=\"linha-de-outros-da-ordem\"></span>") +
    "</div></div>";
}

// Faixa de título de seção da APR impressa
function faixaDaApr(titulo) {
  return '<div class="faixa-da-apr">' + titulo + "</div>";
}

// Análise pessoal impressa, com SIM/NÃO de cada pergunta
function analisePessoalImpressaDaApr(analise, emBranco) {
  var respostas = {};
  String(analise.analisePessoal || "").split("\n").forEach(function (linha) {
    var posicao = linha.lastIndexOf(": ");
    if (posicao != -1) respostas[linha.slice(0, posicao)] = linha.slice(posicao + 2);
  });
  return '<div class="grade-impressa-da-apr grade-de-perguntas-da-apr">' +
    ordenarItensDaApr(perguntasDaAnalisePessoalDaApr).map(function (pergunta) {
      var resposta = emBranco ? "" : respostas[pergunta] || "";
      return '<div class="item-impresso-da-apr">' + escaparTexto(pergunta) + "? " +
        (resposta == "SIM" ? "☑ SIM ☐ NÃO" : resposta == "NÃO" ? "☐ SIM ☑ NÃO" : "☐ SIM ☐ NÃO") +
        "</div>";
    }).join("") +
    '<div class="item-impresso-da-apr outros-impressos-da-apr">Outros: ' +
    (emBranco || !analise.outrosAnalisePessoal
      ? '<span class="linha-de-outros-da-ordem"></span>'
      : escaparTexto(analise.outrosAnalisePessoal)) +
    "</div></div>";
}

// Data e hora da APR, aceitando registros antigos com data e hora separadas
function dataEHoraDaApr(analise, campoNovo, campoAntigoDaHora) {
  if (analise[campoNovo]) {
    var partes = String(analise[campoNovo]).split("T");
    return formatarData(partes[0]) + (partes[1] ? " às " + partes[1].slice(0, 5) : "");
  }
  if (analise.data) {
    return formatarData(analise.data) +
      (analise[campoAntigoDaHora] ? " às " + analise[campoAntigoDaHora] : "");
  }
  return "";
}

// Páginas da APR no modelo, frente e verso
function paginasDaApr(analise, emBranco) {
  var empresa = analise.empresa || "";
  var nomesDaEquipe = String(analise.equipe || "").split("\n")
    .map(function (nome) { return nome.trim(); }).filter(function (nome) { return nome; });
  while (nomesDaEquipe.length < 6) nomesDaEquipe.push("");
  var cabecalho = '<div class="documento-da-apr">' +
    '<div class="titulo-da-apr"><h1>ANÁLISE PRELIMINAR DE RISCO (APR)</h1>' +
    '<div class="numeros-da-apr"><b>APR nº:</b> ' +
    (emBranco ? "________" : analise.numeroDaApr || "") +
    "</div></div>" +
    '<table class="dados-da-apr"><colgroup><col class="coluna-da-apr">' +
    '<col class="coluna-da-apr"></colgroup><tbody>' +
    '<tr><td colspan="2"><b>Empresa executante:</b> ' + escaparTexto(empresa) + "</td></tr>" +
    "<tr><td><b>Data de início:</b> " +
    (emBranco ? "____/____/________ às ____:____"
      : escaparTexto(dataEHoraDaApr(analise, "dataDeInicio", "horaInicial"))) +
    "</td><td><b>Data de fim:</b> " +
    (emBranco ? "____/____/________ às ____:____"
      : escaparTexto(dataEHoraDaApr(analise, "dataDeFim", "horaFinal"))) + "</td></tr>" +
    '<tr><td colspan="2" class="atividade-da-apr">' +
    "<b>Atividade/descrição resumida da tarefa:</b> " + escaparTexto(analise.atividade || "") +
    "</td></tr>" +
    "<tr><td><b>Setor/local:</b> " + escaparTexto(analise.local || "") +
    "</td><td><b>Elaborador/responsável:</b> " + escaparTexto(analise.responsavel || "") +
    "</td></tr></tbody></table>";
  var paginaDaFrente = cabecalho +
    faixaDaApr("Análise pessoal (individual e/ou equipe)") +
    analisePessoalImpressaDaApr(analise, emBranco) +
    '<p class="linha-da-apr"><b>Nº de emergência/ramal:</b> ' +
    escaparTexto(analise.emergencia || "") + "</p>" +
    faixaDaApr("Acessos a áreas restritas") +
    '<p class="linha-da-apr">Acesso a área restrita? ' +
    (analise.areaRestrita == "SIM" ? "☑ SIM ☐ NÃO" :
      analise.areaRestrita == "NÃO" ? "☐ SIM ☑ NÃO" : "☐ SIM ☐ NÃO") + "</p>" +
    gradeImpressaDaApr(acessosRestritosDaApr, emBranco ? "" : analise.acessosRestritos) +
    faixaDaApr("Atividades que requerem PT (permissão de trabalho)") +
    gradeImpressaDaApr(atividadesComPtDaApr, emBranco ? "" : analise.atividadesComPt) +
    faixaDaApr("Riscos potenciais") +
    gradeImpressaDaApr(riscosPotenciaisDaApr, emBranco ? "" : analise.riscos) +
    "</div>";
  var paginaDoVerso = '<div class="documento-da-apr">' +
    faixaDaApr("EPIs/EPCs necessários") +
    gradeImpressaDaApr(episNecessariosDaApr, emBranco ? "" : analise.epis) +
    faixaDaApr("Medidas preventivas estabelecidas na APR") +
    gradeImpressaDaApr(medidasPreventivasDaApr, emBranco ? "" : analise.medidas) +
    '<p class="linha-da-apr"><b>Dever de recusa:</b> ' +
    (analise.deverDeRecusa == "SIM" ? "☑ SIM ☐ NÃO" :
      analise.deverDeRecusa == "NÃO" ? "☐ SIM ☑ NÃO" : "☐ SIM ☐ NÃO") +
    " (se sim, preencher formulário)</p>" +
    faixaDaApr("Pessoas liberadas para trabalhar") +
    '<table class="tabela-da-apr"><thead><tr><th>Nome</th><th>Assinatura</th>' +
    "<th>Observações</th></tr></thead><tbody>" +
    nomesDaEquipe.map(function (nome) {
      return "<tr><td>" + escaparTexto(nome) + "</td><td></td><td></td></tr>";
    }).join("") + "</tbody></table>" +
    '<div class="assinaturas-da-apr">' +
    '<div class="assinatura-da-apr"><div class="linha-da-assinatura-da-ordem">' +
    escaparTexto(analise.lider || "") + "</div><small>Líder da tarefa</small></div>" +
    '<div class="assinatura-da-apr"><div class="linha-da-assinatura-da-ordem">' +
    escaparTexto(analise.supervisor || "") + "</div><small>Técnico de Segurança</small></div>" +
    '<div class="assinatura-da-apr"><div class="linha-da-assinatura-da-ordem">' +
    escaparTexto(analise.responsavelDoSetor || "") +
    "</div><small>Engenheiro Responsável</small></div></div></div>";
  return [paginaDaFrente, paginaDoVerso];
}

function gerarAnalisesSelecionadas() {
  var selecionadas = selecionadosDaSeguranca("apr-selecionada", "analisesDeRisco");
  if (selecionadas.length == 0) return;
  garantirNumerosDasAprs(carregarRegistrosDaSeguranca("analisesDeRisco"));
  var paginas = [];
  selecionadas.forEach(function (analise) {
    paginasDaApr(analise, false).forEach(function (pagina) { paginas.push(pagina); });
  });
  imprimirFolhasDaSeguranca("Análise Preliminar de Risco", paginas);
}

// APR em branco no mesmo modelo, para preencher à mão
function gerarPlanilhaEmBrancoDaApr() {
  imprimirFolhasDaSeguranca("Análise Preliminar de Risco",
    paginasDaApr({}, true));
}

// ===== Permissão de trabalho (PT) =====

function colunasDasPermissoesDeTrabalho() {
  return [
    colunaDeTextoDaSeguranca("atividade", "Atividade"),
    colunaDeTextoDaSeguranca("local", "Local/Obra"),
    colunaDeTextoDaSeguranca("riscos", "Riscos"),
    colunaDeTextoDaSeguranca("medidas", "Medidas de controle"),
    colunaDeTextoDaSeguranca("equipe", "Equipe de trabalho"),
    colunaDeDataDaSeguranca("inicio", "Início da validade"),
    colunaDeDataDaSeguranca("fim", "Fim da validade"),
    colunaDeTextoDaSeguranca("responsavel", "Responsável técnico"),
    colunaDeTextoDaSeguranca("solicitante", "Solicitante")
  ];
}

function desenharTelaDePermissaoDeTrabalho() {
  var permissoes = carregarRegistrosDaSeguranca("permissoesDeTrabalho");
  var vigentes = permissoes.filter(function (permissao) {
    return situacaoDaValidade(permissao.fim).rotulo != "Vencido";
  }).length;
  return "<h1>Permissão de trabalho</h1>" + desenharResumoDaSeguranca([
    { rotulo: "Permissões vigentes", valor: vigentes },
    { rotulo: "Permissões no mês", valor: registrosDoMesDaSeguranca(permissoes, "inicio").length },
    { rotulo: "Total de permissões", valor: permissoes.length }
  ]) +
  '<div class="formulario-de-entrada formulario-da-seguranca">' +
    '<label class="campo-de-tres">Atividade<input id="campo-atividade-da-permissao" placeholder="Serviço a ser executado"></label>' +
    '<label class="campo-de-tres">Local/Obra<input id="campo-local-da-permissao" placeholder="Ex.: SE Morangueira"></label>' +
    campoDoResponsavelDaSeguranca("campo-de-tres", "campo-responsavel-da-permissao", "Responsável técnico", "Quem autoriza") +
    '<label class="campo-de-tres">Solicitante<input id="campo-solicitante-da-permissao" placeholder="Quem pediu a atividade"></label>' +
    '<label class="campo-inteiro">Riscos<textarea id="campo-riscos-da-permissao" rows="3" placeholder="Riscos da atividade"></textarea></label>' +
    '<label class="campo-inteiro">Medidas de controle<textarea id="campo-medidas-da-permissao" rows="3" placeholder="Medidas obrigatórias antes e durante"></textarea></label>' +
    '<label class="campo-inteiro">Equipe de trabalho<textarea id="campo-equipe-da-permissao" rows="3" placeholder="Um nome por linha"></textarea></label>' +
    '<label class="campo-de-tres">Início da validade<input id="campo-inicio-da-permissao" type="date" value="' + dataDeHoje() + '"></label>' +
    '<label class="campo-de-tres">Fim da validade<input id="campo-fim-da-permissao" type="date" value="' + dataDeHoje() + '"></label>' +
    '<button class="botao-registrar botao-registrar-no-fim" onclick="registrarPermissaoDeTrabalho()">Registrar permissão</button>' +
  "</div>" +
  "<p>Selecione as permissões e gere o documento para assinar.</p>" +
  desenharTabelaDePermissoesDeTrabalho();
}

function registrarPermissaoDeTrabalho() {
  var atividade = textoDoCampoDaSeguranca("campo-atividade-da-permissao");
  var local = textoDoCampoDaSeguranca("campo-local-da-permissao");
  var inicio = document.getElementById("campo-inicio-da-permissao").value || dataDeHoje();
  var fim = document.getElementById("campo-fim-da-permissao").value || inicio;
  if (!atividade) { alert("Informe a atividade da permissão."); return; }
  if (!local) { alert("Informe o local da atividade."); return; }
  if (fim < inicio) { alert("O fim da validade não pode ser antes do início."); return; }
  var permissoes = carregarRegistrosDaSeguranca("permissoesDeTrabalho");
  permissoes.push({
    atividade: atividade,
    local: local,
    riscos: textoDoCampoDaSeguranca("campo-riscos-da-permissao"),
    medidas: textoDoCampoDaSeguranca("campo-medidas-da-permissao"),
    equipe: textoDoCampoDaSeguranca("campo-equipe-da-permissao"),
    inicio: inicio,
    fim: fim,
    responsavel: textoDoCampoDaSeguranca("campo-responsavel-da-permissao"),
    solicitante: textoDoCampoDaSeguranca("campo-solicitante-da-permissao")
  });
  salvarRegistrosDaSeguranca("permissoesDeTrabalho", permissoes);
  desenharTela();
}

function desenharTabelaDePermissoesDeTrabalho() {
  var editar = "editarRegistroDaSeguranca(this, 'permissoesDeTrabalho')";
  return desenharTabelaDaSeguranca({
    tabela: "permissoesTrabalho",
    titulo: "Permissões registradas",
    registros: carregarRegistrosDaSeguranca("permissoesDeTrabalho"),
    colunas: colunasDasPermissoesDeTrabalho(),
    classeDeSelecao: "permissao-selecionada",
    idDoBotaoGerar: "botao-gerar-permissao",
    rotuloDoBotaoGerar: "Gerar permissão",
    aoGerar: "gerarPermissoesSelecionadas()",
    aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDaPermissao()",
    aoApagar: "apagarRegistrosDaSeguranca('permissao-selecionada', 'permissoesDeTrabalho', 'uma permissão', 'permissões')",
    mensagemVazia: "Nenhuma permissão de trabalho registrada ainda.",
    celulas: function (permissao, posicao) {
      return celulaDeTextoDaSeguranca(permissao, posicao, "atividade", editar) +
        celulaDeTextoDaSeguranca(permissao, posicao, "local", editar) +
        celulaDeTextoDaSeguranca(permissao, posicao, "riscos", editar) +
        celulaDeTextoDaSeguranca(permissao, posicao, "medidas", editar) +
        celulaDeTextoDaSeguranca(permissao, posicao, "equipe", editar) +
        celulaDeDataDaSeguranca(permissao, posicao, "inicio", editar) +
        celulaDeDataDaSeguranca(permissao, posicao, "fim", editar, true) +
        celulaDeTextoDaSeguranca(permissao, posicao, "responsavel", editar) +
        celulaDeTextoDaSeguranca(permissao, posicao, "solicitante", editar);
    }
  });
}

function gerarPermissoesSelecionadas() {
  gerarDocumentosSelecionadosDaSeguranca("permissao-selecionada", "permissoesDeTrabalho",
    "Permissão de trabalho", function (permissao) {
      var nomesDaEquipe = String(permissao.equipe || "").split("\n")
        .map(function (nome) { return nome.trim(); })
        .filter(function (nome) { return nome; });
      return "<h1>Permissão de trabalho</h1>" +
        camposImpressosDaSeguranca([
          ["Atividade", permissao.atividade],
          ["Local/Obra", permissao.local],
          ["Responsável técnico", permissao.responsavel || ""],
          ["Solicitante", permissao.solicitante || ""],
          ["Riscos", permissao.riscos || ""],
          ["Medidas de controle", permissao.medidas || ""],
          ["Validade", formatarData(permissao.inicio) + " a " + formatarData(permissao.fim)]
        ]) +
        "<h2>Equipe de trabalho</h2>" +
        tabelaImpressaDaSeguranca(["Nº", "Nome", "Assinatura"],
          nomesDaEquipe.map(function (nome, indice) {
            return [indice + 1, nome, ""];
          })) +
        assinaturasDaSeguranca([
          permissao.responsavel || "Responsável técnico",
          permissao.solicitante || "Solicitante"
        ]);
    });
}

function gerarPlanilhaEmBrancoDaPermissao() {
  gerarPlanilhaEmBrancoDaSeguranca("Permissão de trabalho",
    ["Atividade", "Local/Obra", "Riscos", "Medidas de controle",
      "Equipe de trabalho", "Início", "Fim", "Responsável", "Assinatura"],
    [20, 16, 24, 24, 22, 11, 11, 16, 18]);
}

// ===== DDS: Diálogo Diário de Segurança =====

function nomesDosPresentesDoDialogo(dialogo) {
  return String(dialogo.presentes || "").split(/[\n;]/)
    .map(function (nome) { return nome.trim(); })
    .filter(function (nome) { return nome; });
}

function colunasDosDialogosDeSeguranca() {
  return [
    colunaDeDataDaSeguranca("data", "Data"),
    colunaDeTextoDaSeguranca("tema", "Tema"),
    colunaDeTextoDaSeguranca("responsavel", "Responsável"),
    colunaDeTextoDaSeguranca("local", "Local"),
    { campo: "presentes", nome: "Lista de presença",
      valorDoFiltro: function (linha) {
        return nomesDosPresentesDoDialogo(linha.registro).join("; ");
      },
      valorDaOrdenacao: function (linha) {
        return nomesDosPresentesDoDialogo(linha.registro).join("; ");
      } },
    { campo: "totalDePresentes", nome: "Presentes",
      valorDoFiltro: function (linha) {
        return String(nomesDosPresentesDoDialogo(linha.registro).length);
      },
      valorDaOrdenacao: function (linha) {
        return nomesDosPresentesDoDialogo(linha.registro).length;
      } }
  ];
}

function desenharTelaDeDialogoDeSeguranca() {
  var dialogos = carregarRegistrosDaSeguranca("dialogosDeSeguranca");
  var presentesNoMes = registrosDoMesDaSeguranca(dialogos, "data")
    .reduce(function (total, dialogo) {
      return total + nomesDosPresentesDoDialogo(dialogo).length;
    }, 0);
  return "<h1>DDS — Diálogo Diário de Segurança</h1>" + desenharResumoDaSeguranca([
    { rotulo: "DDS no mês", valor: registrosDoMesDaSeguranca(dialogos, "data").length },
    { rotulo: "Presenças no mês", valor: presentesNoMes },
    { rotulo: "Total de DDS", valor: dialogos.length }
  ]) +
  '<div class="formulario-de-entrada formulario-da-seguranca">' +
    '<label class="campo-descricao">Tema<input id="campo-tema-do-dialogo" placeholder="Ex.: Trabalho em altura"></label>' +
    '<button class="botao-registrar" onclick="registrarDialogoDeSeguranca()">Registrar DDS</button>' +
    '<label class="campo-de-dois">Data<input id="campo-data-do-dialogo" type="date" value="' + dataDeHoje() + '"></label>' +
    campoDoResponsavelDaSeguranca("campo-de-dois", "campo-responsavel-do-dialogo", "Responsável", "Quem conduziu a conversa") +
    campoDoLocalDoDialogo() +
    '<label class="campo-inteiro">Lista de presença<textarea id="campo-presentes-do-dialogo" rows="5" placeholder="Um nome por linha"></textarea></label>' +
  "</div>" +
  "<p>Selecione os DDS e gere a lista de presença para a equipe assinar.</p>" +
  desenharTabelaDeDialogosDeSeguranca();
}

function registrarDialogoDeSeguranca() {
  var tema = textoDoCampoDaSeguranca("campo-tema-do-dialogo");
  if (!tema) { alert("Informe o tema do DDS."); return; }
  var dialogos = carregarRegistrosDaSeguranca("dialogosDeSeguranca");
  dialogos.push({
    data: document.getElementById("campo-data-do-dialogo").value || dataDeHoje(),
    tema: tema,
    responsavel: textoDoCampoDaSeguranca("campo-responsavel-do-dialogo"),
    local: textoDoCampoDaSeguranca("campo-local-do-dialogo"),
    presentes: textoDoCampoDaSeguranca("campo-presentes-do-dialogo")
  });
  salvarRegistrosDaSeguranca("dialogosDeSeguranca", dialogos);
  desenharTela();
}

function desenharTabelaDeDialogosDeSeguranca() {
  var editar = "editarRegistroDaSeguranca(this, 'dialogosDeSeguranca')";
  return desenharTabelaDaSeguranca({
    tabela: "dialogosSeguranca",
    titulo: "DDS registrados",
    registros: carregarRegistrosDaSeguranca("dialogosDeSeguranca"),
    colunas: colunasDosDialogosDeSeguranca(),
    classeDeSelecao: "dialogo-selecionado",
    idDoBotaoGerar: "botao-gerar-dialogo",
    rotuloDoBotaoGerar: "Gerar lista de presença",
    aoGerar: "gerarDialogosSelecionados()",
    aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDoDialogo()",
    aoApagar: "apagarRegistrosDaSeguranca('dialogo-selecionado', 'dialogosDeSeguranca', 'um DDS', 'DDS')",
    mensagemVazia: "Nenhum DDS registrado ainda.",
    celulas: function (dialogo, posicao) {
      return celulaDeDataDaSeguranca(dialogo, posicao, "data", editar) +
        celulaDeTextoDaSeguranca(dialogo, posicao, "tema", editar) +
        celulaDeTextoDaSeguranca(dialogo, posicao, "responsavel", editar) +
        celulaDeTextoDaSeguranca(dialogo, posicao, "local", editar) +
        '<td><input value="' +
          escaparTexto(nomesDosPresentesDoDialogo(dialogo).join("; ")).replace(/"/g, "&quot;") +
          '" data-posicao="' + posicao + '" data-campo="presentes" onchange="' + editar + '"></td>' +
        "<td>" + nomesDosPresentesDoDialogo(dialogo).length + "</td>";
    }
  });
}

function gerarDialogosSelecionados() {
  gerarDocumentosSelecionadosDaSeguranca("dialogo-selecionado", "dialogosDeSeguranca",
    "DDS — Lista de presença", function (dialogo) {
      var nomes = nomesDosPresentesDoDialogo(dialogo);
      var linhas = nomes.map(function (nome, indice) {
        return [indice + 1, nome, ""];
      });
      for (var extra = 0; extra < 5; extra++) {
        linhas.push([nomes.length + extra + 1, "", ""]);
      }
      return "<h1>DDS — Diálogo Diário de Segurança</h1>" +
        camposImpressosDaSeguranca([
          ["Tema", dialogo.tema],
          ["Data", formatarData(dialogo.data)],
          ["Responsável", dialogo.responsavel || ""],
          ["Local", dialogo.local || ""]
        ]) +
        "<h2>Lista de presença</h2>" +
        tabelaImpressaDaSeguranca(["Nº", "Nome", "Assinatura"], linhas) +
        assinaturasDaSeguranca([dialogo.responsavel || "Responsável"]);
    });
}

// DDS em branco semanal, de segunda a domingo, para preencher à mão
function gerarPlanilhaEmBrancoDoDialogo() {
  var diasDaSemana = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"];
  var cabecalhoDosDias = diasDaSemana.map(function (diaDaSemana, posicao) {
    var classe = posicao >= 5
      ? ' class="fim-de-semana-do-dialogo"' : "";
    return "<th" + classe + ">" + diaDaSemana + "</th>";
  }).join("");
  var linhasDaTabela = "";
  for (var linha = 0; linha < 20; linha++) {
    var celulasDosDias = diasDaSemana.map(function (diaDaSemana, posicao) {
      var classe = posicao >= 5
        ? ' class="fim-de-semana-do-dialogo"' : "";
      return "<td" + classe + "></td>";
    }).join("");
    linhasDaTabela += '<tr><td class="nome-do-funcionario-do-dialogo"></td>' +
      '<td class="funcao-do-dialogo"></td>' + celulasDosDias + "</tr>";
  }
  var pagina = '<div class="documento-do-dialogo-em-branco">' +
    "<h1>DDS — Diálogo Diário de Segurança</h1>" +
    '<div class="cabecalho-do-dialogo-em-branco">' +
    '<p class="tema-do-dialogo"><b>Tema:</b><span></span></p>' +
    '<p class="responsavel-do-dialogo"><b>Responsável:</b><span></span></p>' +
    '<p class="local-do-dialogo"><b>Local:</b><span></span></p></div>' +
    '<table class="grade-do-dialogo-em-branco"><colgroup>' +
    '<col class="coluna-do-nome-do-dialogo">' +
    '<col class="coluna-da-funcao-do-dialogo">' +
    diasDaSemana.map(function () {
      return '<col class="coluna-do-dia-do-dialogo">';
    }).join("") +
    "</colgroup><thead><tr>" +
    "<th>Nome do funcionário</th><th>Função</th>" + cabecalhoDosDias +
    "</tr></thead><tbody>" + linhasDaTabela +
    "</tbody></table>" +
    '<p class="observacao-do-dialogo">Assine ou rubrique no dia em que ' +
    "participar do DDS.</p></div>";
  imprimirFolhasDaSeguranca("DDS — Lista de presença semanal", [pagina]);
}

// ===== ASO: exames ocupacionais e vencimentos =====

function colunasDosAsos() {
  return [
    colunaDeTextoDaSeguranca("colaborador", "Nome do colaborador"),
    colunaDeTextoDaSeguranca("matricula", "Matrícula"),
    colunaDeTextoDaSeguranca("tipo", "Tipo"),
    colunaDeTextoDaSeguranca("funcao", "Função"),
    colunaDeDataDaSeguranca("dataDoExame", "Data do exame"),
    colunaDeDataDaSeguranca("validade", "Validade"),
    colunaDeTextoDaSeguranca("resultado", "Resultado"),
    colunaDaSituacaoDaValidade("validade")
  ];
}

function desenharTelaDeAso() {
  var asos = carregarRegistrosDaSeguranca("asos");
  return "<h1>ASO — Atestado de Saúde Ocupacional</h1>" +
    desenharResumoDaSeguranca(cartoesDeVencimentoDaSeguranca(asos, "validade", "Total de ASOs")) +
  '<div class="formulario-de-entrada formulario-da-seguranca">' +
    campoDoNomeDoColaborador("campo-descricao", "campo-colaborador-do-aso", "campo-matricula-do-aso", "Quem fez o exame") +
    '<button class="botao-registrar" onclick="registrarAso()">Registrar ASO</button>' +
    campoDaMatriculaDoColaborador("campo-colaborador-do-aso", "campo-matricula-do-aso") +
    '<label class="campo-de-dois">Tipo<select id="campo-tipo-do-aso">' +
      "<option>Admissional</option><option>Periódico</option><option>Retorno ao trabalho</option>" +
      "<option>Mudança de função</option><option>Demissional</option></select></label>" +
    '<label class="campo-de-dois">Função<input id="campo-funcao-do-aso" placeholder="Ex.: Eletricista"></label>' +
    '<label class="campo-de-dois">Data do exame<input id="campo-data-do-exame" type="date" value="' + dataDeHoje() + '"></label>' +
    '<label class="campo-de-dois">Validade<input id="campo-validade-do-aso" type="date"></label>' +
    '<label class="campo-de-dois">Resultado<select id="campo-resultado-do-aso">' +
      "<option>Apto</option><option>Inapto</option></select></label>" +
  "</div>" +
  "<p>Controle de exames e vencimentos; o ASO oficial continua sendo o da clínica.</p>" +
  desenharTabelaDeAsos();
}

function registrarAso() {
  var colaborador = textoDoCampoDaSeguranca("campo-colaborador-do-aso");
  if (!colaborador) { alert("Informe o nome do colaborador."); return; }
  var asos = carregarRegistrosDaSeguranca("asos");
  asos.push({
    colaborador: colaborador,
    matricula: textoDoCampoDaSeguranca("campo-matricula-do-aso"),
    tipo: document.getElementById("campo-tipo-do-aso").value,
    funcao: textoDoCampoDaSeguranca("campo-funcao-do-aso"),
    dataDoExame: document.getElementById("campo-data-do-exame").value || dataDeHoje(),
    validade: document.getElementById("campo-validade-do-aso").value,
    resultado: document.getElementById("campo-resultado-do-aso").value
  });
  salvarRegistrosDaSeguranca("asos", asos);
  desenharTela();
}

function desenharTabelaDeAsos() {
  var editar = "editarRegistroDaSeguranca(this, 'asos')";
  return desenharTabelaDaSeguranca({
    tabela: "asos",
    titulo: "ASOs registrados",
    registros: carregarRegistrosDaSeguranca("asos"),
    colunas: colunasDosAsos(),
    classeDeSelecao: "aso-selecionado",
    idDoBotaoGerar: "botao-gerar-aso",
    aoApagar: "apagarRegistrosDaSeguranca('aso-selecionado', 'asos', 'um ASO', 'ASOs')",
    mensagemVazia: "Nenhum ASO registrado ainda.",
    celulas: function (aso, posicao) {
      var situacao = situacaoDaValidade(aso.validade);
      return celulaDeTextoDaSeguranca(aso, posicao, "colaborador", editar) +
        celulaDeTextoDaSeguranca(aso, posicao, "matricula", editar) +
        celulaDeSelecaoDaSeguranca(aso, posicao, "tipo",
          ["Admissional", "Periódico", "Retorno ao trabalho", "Mudança de função", "Demissional"], editar) +
        celulaDeTextoDaSeguranca(aso, posicao, "funcao", editar) +
        celulaDeDataDaSeguranca(aso, posicao, "dataDoExame", editar) +
        celulaDeDataDaSeguranca(aso, posicao, "validade", editar, true) +
        celulaDeSelecaoDaSeguranca(aso, posicao, "resultado", ["Apto", "Inapto"], editar) +
        '<td class="' + situacao.classe + '">' + situacao.rotulo + "</td>";
    }
  });
}

// Treinamentos já registrados, com a carga horária conhecida
function treinamentosConhecidos() {
  var conhecidos = [];
  carregarRegistrosDaSeguranca("treinamentos").forEach(function (registro) {
    var nome = String(registro.treinamento || "").trim();
    if (!nome) return;
    var existente = conhecidos.find(function (conhecido) {
      return normalizarTextoDoColaborador(conhecido.nome) ==
        normalizarTextoDoColaborador(nome);
    });
    if (existente) {
      existente.nome = nome;
      if (Number(registro.cargaHoraria) > 0) {
        existente.cargaHoraria = Number(registro.cargaHoraria);
      }
    } else {
      conhecidos.push({ nome: nome,
        cargaHoraria: Number(registro.cargaHoraria) || 0 });
    }
  });
  return conhecidos;
}

// Treinamento conhecido preenche a carga, se ela estiver vazia
function preencherCargaDoTreinamentoConhecido() {
  var campoDaCarga = document.getElementById("campo-carga-do-treinamento");
  var nome = document.getElementById("campo-treinamento").value;
  if (!campoDaCarga || campoDaCarga.value) return;
  var conhecido = treinamentosConhecidos().find(function (item) {
    return normalizarTextoDoColaborador(item.nome) ==
      normalizarTextoDoColaborador(nome);
  });
  if (conhecido && conhecido.cargaHoraria > 0) {
    campoDaCarga.value = conhecido.cargaHoraria;
  }
}

// Sugestões de treinamento que começam com o texto digitado
function mostrarSugestoesDoTreinamento() {
  var campo = document.getElementById("campo-treinamento");
  var lista = document.getElementById("campo-treinamento-sugestoes");
  if (!campo || !lista) return;
  var texto = normalizarTextoDoColaborador(campo.value);
  var sugestoes = texto ? treinamentosConhecidos().filter(function (conhecido) {
    return normalizarTextoDoColaborador(conhecido.nome).startsWith(texto);
  }).slice(0, 10) : [];
  if (sugestoes.length == 0) {
    lista.innerHTML = "";
    lista.classList.add("escondido");
    return;
  }
  lista.innerHTML = sugestoes.map(function (conhecido) {
    return '<button type="button" onmousedown="event.preventDefault(); ' +
      "escolherSugestaoDoTreinamento('" +
      encodeURIComponent(conhecido.nome).replace(/'/g, "%27") + '\')">' +
      escaparTexto(conhecido.nome) +
      (conhecido.cargaHoraria > 0
        ? "<small>" + conhecido.cargaHoraria + "h</small>" : "") +
      "</button>";
  }).join("");
  lista.classList.remove("escondido");
}

// Clicar na sugestão preenche treinamento e carga conhecida
function escolherSugestaoDoTreinamento(nome) {
  document.getElementById("campo-treinamento").value = decodeURIComponent(nome);
  preencherCargaDoTreinamentoConhecido();
  fecharSugestoesDoColaborador("campo-treinamento");
}

// Campo de treinamento com sugestões da tabela abaixo
function campoDoTreinamento() {
  return '<label class="campo-de-dois campo-do-colaborador">Treinamento' +
    '<input id="campo-treinamento" autocomplete="off" placeholder="Ex.: NR-10"' +
    ' oninput="mostrarSugestoesDoTreinamento()"' +
    ' onchange="preencherCargaDoTreinamentoConhecido()"' +
    ' onblur="fecharSugestoesDoColaborador(\'campo-treinamento\')">' +
    '<div id="campo-treinamento-sugestoes" class="lista-de-sugestoes escondido"></div></label>';
}

// ===== Treinamentos =====

function colunasDosTreinamentos() {
  return [
    colunaDeTextoDaSeguranca("colaborador", "Nome do colaborador"),
    colunaDeTextoDaSeguranca("matricula", "Matrícula"),
    colunaDeTextoDaSeguranca("treinamento", "Treinamento"),
    colunaDeDataDaSeguranca("data", "Data"),
    colunaDeDataDaSeguranca("validade", "Validade/Reciclagem"),
    colunaDeTextoDaSeguranca("certificado", "Certificado"),
    colunaDeNumeroDaSeguranca("cargaHoraria", "Carga horária (h)"),
    colunaDaSituacaoDaValidade("validade")
  ];
}

function desenharTelaDeTreinamentos() {
  var treinamentos = carregarRegistrosDaSeguranca("treinamentos");
  return "<h1>Treinamentos</h1>" +
    desenharResumoDaSeguranca(
      cartoesDeVencimentoDaSeguranca(treinamentos, "validade", "Total de treinamentos")) +
  '<div class="formulario-de-entrada formulario-da-seguranca">' +
    campoDoNomeDoColaborador("campo-descricao", "campo-colaborador-do-treinamento", "campo-matricula-do-treinamento", "Quem fez o treinamento") +
    '<button class="botao-registrar" onclick="registrarTreinamento()">Registrar treinamento</button>' +
    campoDaMatriculaDoColaborador("campo-colaborador-do-treinamento", "campo-matricula-do-treinamento") +
    campoDoTreinamento() +
    '<label class="campo-de-dois">Data<input id="campo-data-do-treinamento" type="date" value="' + dataDeHoje() + '"></label>' +
    '<label class="campo-de-dois">Validade/Reciclagem<input id="campo-validade-do-treinamento" type="date"></label>' +
    '<label class="campo-de-dois">Certificado<input id="campo-certificado-do-treinamento" placeholder="Número ou arquivo do certificado"></label>' +
    '<label class="campo-de-dois">Carga horária (h)<input id="campo-carga-do-treinamento" type="number" min="0" step="any" placeholder="Ex.: 40"></label>' +
  "</div>" +
  "<p>Controle de validade e reciclagem; o certificado oficial continua sendo o da instituição.</p>" +
  desenharTabelaDeTreinamentos();
}

function registrarTreinamento() {
  var colaborador = textoDoCampoDaSeguranca("campo-colaborador-do-treinamento");
  var treinamento = textoDoCampoDaSeguranca("campo-treinamento");
  if (!colaborador) { alert("Informe o nome do colaborador."); return; }
  if (!treinamento) { alert("Informe o treinamento, como NR-10, NR-33 ou NR-35."); return; }
  var treinamentos = carregarRegistrosDaSeguranca("treinamentos");
  treinamentos.push({
    colaborador: colaborador,
    matricula: textoDoCampoDaSeguranca("campo-matricula-do-treinamento"),
    treinamento: treinamento,
    data: document.getElementById("campo-data-do-treinamento").value || dataDeHoje(),
    validade: document.getElementById("campo-validade-do-treinamento").value,
    certificado: textoDoCampoDaSeguranca("campo-certificado-do-treinamento"),
    cargaHoraria: parseFloat(document.getElementById("campo-carga-do-treinamento").value) || 0
  });
  salvarRegistrosDaSeguranca("treinamentos", treinamentos);
  desenharTela();
}

function desenharTabelaDeTreinamentos() {
  var editar = "editarRegistroDaSeguranca(this, 'treinamentos')";
  return desenharTabelaDaSeguranca({
    tabela: "treinamentos",
    titulo: "Treinamentos registrados",
    registros: carregarRegistrosDaSeguranca("treinamentos"),
    colunas: colunasDosTreinamentos(),
    classeDeSelecao: "treinamento-selecionado",
    idDoBotaoGerar: "botao-gerar-treinamento",
    aoApagar: "apagarRegistrosDaSeguranca('treinamento-selecionado', 'treinamentos', 'um treinamento', 'treinamentos')",
    mensagemVazia: "Nenhum treinamento registrado ainda.",
    celulas: function (treinamento, posicao) {
      var situacao = situacaoDaValidade(treinamento.validade);
      return celulaDeTextoDaSeguranca(treinamento, posicao, "colaborador", editar) +
        celulaDeTextoDaSeguranca(treinamento, posicao, "matricula", editar) +
        celulaDeSelecaoDaSeguranca(treinamento, posicao, "treinamento",
          ["NR-10", "NR-10 SEP", "NR-33", "NR-35"], editar) +
        celulaDeDataDaSeguranca(treinamento, posicao, "data", editar) +
        celulaDeDataDaSeguranca(treinamento, posicao, "validade", editar, true) +
        celulaDeTextoDaSeguranca(treinamento, posicao, "certificado", editar) +
        celulaDeNumeroDaSeguranca(treinamento, posicao, "cargaHoraria", editar) +
        '<td class="' + situacao.classe + '">' + situacao.rotulo + "</td>";
    }
  });
}

// ===== CAT: comunicação de acidente de trabalho =====

function colunasDasComunicacoesDeAcidente() {
  return [
    colunaDeTextoDaSeguranca("colaborador", "Nome do colaborador"),
    colunaDeTextoDaSeguranca("matricula", "Matrícula"),
    colunaDeDataDaSeguranca("dataDoAcidente", "Data do acidente"),
    colunaDeTextoDaSeguranca("descricao", "Descrição"),
    colunaDeNumeroDaSeguranca("diasDeAfastamento", "Dias de afastamento"),
    colunaDeTextoDaSeguranca("situacao", "Situação"),
    colunaDeTextoDaSeguranca("responsavel", "Responsável")
  ];
}

// Soma um valor das CATs agrupando por um campo
function somarCatsPor(comunicacoes, campo, valorDaComunicacao) {
  var somas = {};
  comunicacoes.forEach(function (comunicacao) {
    var nome = String(comunicacao[campo] || "").trim();
    if (!nome) return;
    somas[nome] = (somas[nome] || 0) + valorDaComunicacao(comunicacao);
  });
  return Object.keys(somas).map(function (nome) {
    return { nome: nome, valor: somas[nome] };
  }).sort(function (a, b) { return b.valor - a.valor; });
}

// CATs em cada situação, sempre as três na mesma ordem
function catsPorSituacao(comunicacoes) {
  return ["Aberta", "Em análise", "Encerrada"].map(function (situacao) {
    return {
      nome: situacao,
      valor: comunicacoes.filter(function (comunicacao) {
        return (comunicacao.situacao || "Aberta") == situacao;
      }).length
    };
  });
}

// Quando o acidente aconteceu, com a hora do registro quando houver
function quandoFoiOAcidente(comunicacao) {
  var dataDoAcidente = String(comunicacao.dataDoAcidente || "").slice(0, 10);
  if (comunicacao.dataEHora &&
      String(comunicacao.dataEHora).slice(0, 10) == dataDoAcidente) {
    return new Date(comunicacao.dataEHora);
  }
  return new Date(dataDoAcidente + "T12:00:00");
}

// Agrupa acidentes e dias de afastamento no período escolhido
function gruposDoGraficoDaCat(comunicacoes) {
  var periodos = [
    { chave: "dia", nome: "Dia", dias: 1, agruparPor: "hora" },
    { chave: "semana", nome: "Semana", dias: 7, agruparPor: "dia" },
    { chave: "quinzena", nome: "Quinzena", dias: 15, agruparPor: "dia" },
    { chave: "mes", nome: "Mês", dias: 31, agruparPor: "dia" },
    { chave: "semestre", nome: "Semestre", dias: 182, agruparPor: "mes" },
    { chave: "ano", nome: "Ano", dias: 365, agruparPor: "mes" }
  ];
  var periodo = periodos.filter(function (item) {
    return item.chave == estado.periodoDoGraficoDaCat;
  })[0] || periodos[1];
  var hoje = new Date();
  hoje.setHours(23, 59, 59, 999);
  var inicio = new Date(hoje);
  if (periodo.chave == "dia") {
    // Dia é hoje, hora a hora, da 0h às 23h
    inicio.setHours(0, 0, 0, 0);
  } else if (periodo.chave == "mes") {
    inicio = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    hoje = new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0, 23, 59, 59, 999);
  } else if (periodo.chave == "semestre") {
    var primeiroMesDoSemestre = hoje.getMonth() < 6 ? 0 : 6;
    inicio = new Date(hoje.getFullYear(), primeiroMesDoSemestre, 1);
    hoje = new Date(hoje.getFullYear(), primeiroMesDoSemestre + 6, 0, 23, 59, 59, 999);
  } else if (periodo.chave == "ano") {
    inicio = new Date(hoje.getFullYear(), 0, 1);
    hoje = new Date(hoje.getFullYear(), 12, 0, 23, 59, 59, 999);
  } else {
    inicio.setDate(inicio.getDate() - periodo.dias + 1);
    inicio.setHours(0, 0, 0, 0);
  }
  var grupos = [];
  var cursor = new Date(inicio);
  if (periodo.agruparPor == "mes") cursor.setDate(1);
  while (cursor <= hoje) {
    var rotulo, proximo = new Date(cursor);
    if (periodo.agruparPor == "hora") {
      // Rótulo de 3 em 3 horas, para não poluir o eixo
      rotulo = cursor.getHours() % 3 == 0 ? cursor.getHours() + "h" : "";
      proximo.setHours(proximo.getHours() + 1);
    } else if (periodo.agruparPor == "dia") {
      rotulo = periodo.chave == "mes"
        ? String(cursor.getDate())
        : cursor.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
      proximo.setDate(proximo.getDate() + 1);
    } else {
      rotulo = cursor.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
      proximo.setMonth(proximo.getMonth() + 1);
      proximo.setDate(1);
    }
    grupos.push({ rotulo: rotulo, inicio: new Date(cursor), fim: proximo,
      acidentes: 0, diasDeAfastamento: 0 });
    cursor = proximo;
  }
  comunicacoes.forEach(function (comunicacao) {
    var quando = quandoFoiOAcidente(comunicacao);
    if (isNaN(quando) || quando < inicio || quando > hoje) return;
    var grupo = grupos.filter(function (item) {
      return quando >= item.inicio && quando < item.fim;
    })[0];
    if (!grupo) return;
    grupo.acidentes += 1;
    grupo.diasDeAfastamento += Number(comunicacao.diasDeAfastamento) || 0;
  });
  var maiorValor = 1;
  grupos.forEach(function (grupo) {
    maiorValor = Math.max(maiorValor, grupo.acidentes, grupo.diasDeAfastamento);
  });
  return { periodos: periodos, periodo: periodo, grupos: grupos, maiorValor: maiorValor };
}

// Todos os dados do dashboard da CAT
function dadosDoPainelDaCat() {
  var comunicacoes = carregarRegistrosDaSeguranca("comunicacoesDeAcidente");
  return {
    comunicacoes: comunicacoes,
    porSituacao: catsPorSituacao(comunicacoes),
    diasPorColaborador: somarCatsPor(comunicacoes, "colaborador",
      function (comunicacao) { return Number(comunicacao.diasDeAfastamento) || 0; })
      .filter(function (item) { return item.valor > 0; }),
    porResponsavel: somarCatsPor(comunicacoes, "responsavel",
      function () { return 1; }),
    graficoPorPeriodo: gruposDoGraficoDaCat(comunicacoes)
  };
}

// Um cartão de barras do dashboard da CAT
function cartaoDeBarrasDaCat(titulo, itens, classeDaBarra, mensagemVazia) {
  var html = '<div class="cartao-do-painel"><h2>' + titulo + "</h2>";
  if (!itens.length) return html + "<p>" + mensagemVazia + "</p></div>";
  var maiorValor = Math.max.apply(null, itens.map(function (item) {
    return item.valor;
  }).concat([1]));
  itens.slice(0, 8).forEach(function (item) {
    html += linhaDoGrafico(escaparTexto(item.nome), item.valor, maiorValor,
      classeDaBarra, item.valor);
  });
  return html + "</div>";
}

// Gráfico de acidentes por período, com os botões de período
function desenharGraficoDaCatPorPeriodo(dadosDoGrafico) {
  var html = '<div class="cartao-do-painel cartao-do-grafico">' +
    "<h2>Acidentes e dias de afastamento por período</h2>" +
    '<div class="botoes-de-periodo">' +
    dadosDoGrafico.periodos.map(function (item) {
      return '<button class="' +
        (item.chave == estado.periodoDoGraficoDaCat ? "ativo" : "") +
        '" onclick="trocarPeriodoDoGraficoDaCat(\'' + item.chave + '\')">' +
        item.nome + "</button>";
    }).join("") + '</div><div class="grafico-de-colunas">';
  dadosDoGrafico.grupos.forEach(function (grupo) {
    var hora = dadosDoGrafico.periodo.chave == "dia"
      ? grupo.inicio.getHours() + "h · " : "";
    html += '<div class="grupo-de-colunas"><div class="par-de-colunas">' +
      '<div class="coluna-de-acidente" title="' + hora + "Acidentes: " +
      grupo.acidentes + '" style="height:' +
      Math.round(grupo.acidentes / dadosDoGrafico.maiorValor * 100) + '%"></div>' +
      '<div class="coluna-de-afastamento" title="' + hora +
      "Dias de afastamento: " + grupo.diasDeAfastamento + '" style="height:' +
      Math.round(grupo.diasDeAfastamento / dadosDoGrafico.maiorValor * 100) +
      '%"></div></div><span class="rotulo-da-coluna">' +
      escaparTexto(grupo.rotulo) + "</span></div>";
  });
  return html + '</div><div class="legenda-do-grafico">' +
    '<span><span class="quadradinho cor-acidente"></span>Acidentes</span>' +
    '<span><span class="quadradinho cor-afastamento"></span>Dias de afastamento</span>' +
    "</div></div>";
}

// Dashboard da CAT: gráficos de situação, afastamento e período
function desenharPainelDaCat() {
  var dados = dadosDoPainelDaCat();
  if (!dados.comunicacoes.length) {
    return '<div class="estado-vazio">Nenhuma CAT registrada ainda.</div>';
  }
  var classesDasSituacoes = ["barra-de-saida", "barra-neutra", "barra-de-entrada"];
  var maiorSituacao = Math.max.apply(null, dados.porSituacao.map(function (item) {
    return item.valor;
  }).concat([1]));
  var html = '<div class="grade-do-painel">' +
    '<div class="cartao-do-painel"><h2>CATs por situação</h2>' +
    dados.porSituacao.map(function (item, posicao) {
      return linhaDoGrafico(escaparTexto(item.nome), item.valor, maiorSituacao,
        classesDasSituacoes[posicao], item.valor);
    }).join("") + "</div>" +
    cartaoDeBarrasDaCat("Dias de afastamento por colaborador",
      dados.diasPorColaborador, "barra-de-consumo",
      "Nenhum dia de afastamento registrado ainda.");
  if (dados.porResponsavel.length) {
    html += cartaoDeBarrasDaCat("CATs por responsável",
      dados.porResponsavel, "barra-neutra", "Nenhum responsável registrado ainda.");
  }
  return html + desenharGraficoDaCatPorPeriodo(dados.graficoPorPeriodo) + "</div>";
}

// Redesenha só o dashboard, sem apagar o formulário preenchido
function atualizarPainelDaCat() {
  var painel = document.getElementById("painel-da-cat");
  if (painel) painel.innerHTML = desenharPainelDaCat();
}

function trocarPeriodoDoGraficoDaCat(periodo) {
  estado.periodoDoGraficoDaCat = periodo;
  atualizarPainelDaCat();
}

// Dashboard da CAT em PDF, colorido como na tela
function gerarDashboardDaCatEmPdf() {
  var dados = dadosDoPainelDaCat();
  var comunicacoes = dados.comunicacoes;
  var abertas = comunicacoes.filter(function (comunicacao) {
    return comunicacao.situacao != "Encerrada";
  }).length;
  var dias = comunicacoes.reduce(function (total, comunicacao) {
    return total + (Number(comunicacao.diasDeAfastamento) || 0);
  }, 0);

  // Uma barra horizontal do dashboard impresso
  function barra(nome, valor, maiorValor, cor) {
    var largura = Math.round(valor / Math.max(maiorValor, 1) * 100);
    return '<div class="linha"><span class="nome">' + escaparTexto(nome) + "</span>" +
      '<div class="trilho"><div class="preenchimento" style="width:' + largura +
      "%;background:" + cor + '"></div></div><b>' + valor + "</b></div>";
  }

  // Um painel de barras do dashboard impresso
  function painel(titulo, itens, cor) {
    if (!itens.length) return "";
    var maiorValor = Math.max.apply(null, itens.map(function (item) {
      return item.valor;
    }).concat([1]));
    return '<div class="painel"><h2>' + titulo + "</h2>" +
      itens.slice(0, 8).map(function (item) {
        return barra(item.nome, item.valor, maiorValor, cor);
      }).join("") + "</div>";
  }

  var cartoes = [
    ["CATs em aberto", abertas],
    ["Dias de afastamento", dias],
    ["Total de CATs", comunicacoes.length]
  ].map(function (cartao) {
    return '<div class="cartao"><small>' + escaparTexto(cartao[0]) + "</small><b>" +
      cartao[1] + "</b></div>";
  }).join("");

  var coresDasSituacoes = ["#d9552c", "#2f7df6", "#2f9e6e"];
  var maiorSituacao = Math.max.apply(null, dados.porSituacao.map(function (item) {
    return item.valor;
  }).concat([1]));
  var painelDaSituacao = '<div class="painel"><h2>CATs por situação</h2>' +
    dados.porSituacao.map(function (item, posicao) {
      return barra(item.nome, item.valor, maiorSituacao, coresDasSituacoes[posicao]);
    }).join("") + "</div>";

  var dadosDoGrafico = dados.graficoPorPeriodo;
  var colunasDoPeriodo = dadosDoGrafico.grupos.map(function (grupo) {
    function coluna(valor, cor, rotulo) {
      var altura = Math.round(valor / dadosDoGrafico.maiorValor * 100);
      return '<div class="coluna" title="' + rotulo + ": " + valor +
        '" style="height:' + altura + "%;background:" + cor + '"></div>';
    }
    return '<div class="grupo"><div class="par">' +
      coluna(grupo.acidentes, "#d9552c", "Acidentes") +
      coluna(grupo.diasDeAfastamento, "#8b5cf6", "Dias de afastamento") +
      '</div><span class="rotulo">' + escaparTexto(grupo.rotulo) + "</span>" +
      '<span class="valores">' +
      (dadosDoGrafico.periodo.chave == "dia" &&
        !grupo.acidentes && !grupo.diasDeAfastamento
        ? "" : grupo.acidentes + "<br>" + grupo.diasDeAfastamento) +
      "</span></div>";
  }).join("");

  var linhasDasCats = comunicacoes.map(function (comunicacao) {
    return "<tr><td>" + escaparTexto(formatarData(comunicacao.dataDoAcidente)) +
      "</td><td>" + escaparTexto(comunicacao.colaborador || "") + "</td><td>" +
      escaparTexto(comunicacao.matricula || "") + "</td><td>" +
      escaparTexto(comunicacao.descricao || "") + "</td><td>" +
      (Number(comunicacao.diasDeAfastamento) || 0) + "</td><td>" +
      escaparTexto(comunicacao.situacao || "") + "</td><td>" +
      escaparTexto(comunicacao.responsavel || "") + "</td></tr>";
  }).join("") ||
    '<tr><td colspan="7">Nenhuma CAT registrada ainda.</td></tr>';

  var html = "<html><head><title>Dashboard da CAT</title><style>" +
    "@page{size:landscape;margin:8mm}" +
    "*{-webkit-print-color-adjust:exact;print-color-adjust:exact}" +
    "body{font-family:Arial,sans-serif;margin:0;color:#111}" +
    "h1{font-size:20px;margin:0 0 4px}h2{font-size:14px;margin:0 0 8px}" +
    ".cabecalho{color:#444;font-size:12px;margin-bottom:12px}" +
    ".cartoes{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}" +
    ".cartao{flex:1 1 120px;border:1px solid #999;border-radius:10px;padding:7px 10px}" +
    ".cartao small{display:block;color:#555;text-align:center}" +
    ".cartao b{display:block;text-align:center;font-size:17px;white-space:nowrap}" +
    ".grade{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}" +
    ".painel{flex:1 1 300px;border:1px solid #999;border-radius:10px;padding:9px}" +
    ".painel-largo{flex-basis:100%}" +
    ".linha{display:grid;grid-template-columns:minmax(80px,150px) 1fr auto;" +
    "gap:8px;align-items:center;margin:6px 0;font-size:12px}" +
    ".trilho{background:#eee;border-radius:6px;height:14px;overflow:hidden}" +
    ".preenchimento{height:100%;border-radius:6px}" +
    ".grafico{display:flex;gap:4px;align-items:end;height:110px}" +
    ".grupo{flex:1;display:flex;flex-direction:column;align-items:center;min-width:0}" +
    ".par{display:flex;gap:2px;align-items:end;height:64px;width:100%}" +
    ".coluna{flex:1;min-height:1px;border-radius:3px 3px 0 0}" +
    ".rotulo{font-size:10px;color:#444;margin-top:4px}" +
    ".valores{font-size:8px;color:#666;text-align:center;line-height:1.5}" +
    ".legenda{font-size:11px;color:#444;margin-top:8px}" +
    ".quadradinho{display:inline-block;width:10px;height:10px;border-radius:3px;" +
    "margin:0 4px 0 12px}" +
    "table{width:100%;border-collapse:collapse;font-size:11px;table-layout:fixed}" +
    "th,td{border:1px solid #999;padding:4px 7px;text-align:center;vertical-align:middle;overflow-wrap:anywhere}" +
    "th{background:#eee;text-align:center}" +
    ".painel,.cartao,tr{page-break-inside:avoid}" +
    "</style></head><body>" +
    "<h1>Dashboard da CAT — Sistema de Gestão de Obra</h1>" +
    '<div class="cabecalho">Gerado em ' +
    new Date().toLocaleString("pt-BR") + " · Período do gráfico: " +
    escaparTexto(dadosDoGrafico.periodo.nome) + "</div>" +
    '<div class="cartoes">' + cartoes + "</div>" +
    '<div class="grade">' + painelDaSituacao +
    painel("Dias de afastamento por colaborador", dados.diasPorColaborador, "#8b5cf6") +
    painel("CATs por responsável", dados.porResponsavel, "#2f7df6") +
    '<div class="painel painel-largo"><h2>Acidentes e dias de afastamento — ' +
    escaparTexto(dadosDoGrafico.periodo.nome) + '</h2><div class="grafico">' +
    colunasDoPeriodo + '</div><div class="legenda">' +
    '<span class="quadradinho" style="background:#d9552c"></span>Acidentes' +
    '<span class="quadradinho" style="background:#8b5cf6"></span>Dias de afastamento' +
    "</div></div></div>" +
    "<h2>CATs registradas</h2><table><thead><tr>" +
    "<th>Data do acidente</th><th>Nome do colaborador</th><th>Matrícula</th>" +
    "<th>Descrição</th><th>Dias de afastamento</th><th>Situação</th>" +
    "<th>Responsável</th></tr></thead><tbody>" + linhasDasCats +
    "</tbody></table></body></html>";
  var janela = window.open("", "_blank");
  janela.document.write(html);
  janela.document.close();
  janela.print();
}

function desenharTelaDeCat() {
  var comunicacoes = carregarRegistrosDaSeguranca("comunicacoesDeAcidente");
  var abertas = comunicacoes.filter(function (comunicacao) {
    return comunicacao.situacao != "Encerrada";
  }).length;
  var dias = comunicacoes.reduce(function (total, comunicacao) {
    return total + (Number(comunicacao.diasDeAfastamento) || 0);
  }, 0);
  return '<div class="cabecalho-da-tela"><h1>CAT — Comunicação de Acidente de Trabalho</h1>' +
    '<div class="acoes-do-estoque">' +
    '<button class="botao-exportar" onclick="gerarDashboardDaCatEmPdf()">Dashboard em PDF</button>' +
    "</div></div>" +
    desenharResumoDaSeguranca([
      { rotulo: "CATs em aberto", valor: abertas },
      { rotulo: "Dias de afastamento", valor: dias },
      { rotulo: "Total de CATs", valor: comunicacoes.length }
    ]) +
  '<div id="painel-da-cat">' + desenharPainelDaCat() + "</div>" +
  '<div class="formulario-de-entrada formulario-da-seguranca">' +
    campoDoNomeDoColaborador("campo-descricao", "campo-colaborador-da-cat", "campo-matricula-da-cat", "Quem sofreu o acidente") +
    '<button class="botao-registrar" onclick="registrarCat()">Registrar CAT</button>' +
    campoDaMatriculaDoColaborador("campo-colaborador-da-cat", "campo-matricula-da-cat") +
    '<label class="campo-de-dois">Data do acidente<input id="campo-data-da-cat" type="date" value="' + dataDeHoje() + '"></label>' +
    '<label class="campo-de-dois">Dias de afastamento<input id="campo-dias-da-cat" type="number" min="0" step="1" value="0"></label>' +
    '<label class="campo-inteiro">Descrição<textarea id="campo-descricao-da-cat" rows="3" placeholder="Como aconteceu o acidente"></textarea></label>' +
    '<label class="campo-de-tres">Situação<select id="campo-situacao-da-cat">' +
      "<option>Aberta</option><option>Em análise</option><option>Encerrada</option></select></label>" +
    campoDoResponsavelDaSeguranca("campo-de-tres", "campo-responsavel-da-cat", "Responsável", "Quem acompanha o caso") +
  "</div>" +
  "<p>Registro e acompanhamento dos casos; a CAT oficial continua sendo emitida no sistema do governo.</p>" +
  desenharTabelaDeComunicacoesDeAcidente();
}

function registrarCat() {
  var colaborador = textoDoCampoDaSeguranca("campo-colaborador-da-cat");
  if (!colaborador) { alert("Informe o nome do colaborador."); return; }
  var comunicacoes = carregarRegistrosDaSeguranca("comunicacoesDeAcidente");
  comunicacoes.push({
    colaborador: colaborador,
    matricula: textoDoCampoDaSeguranca("campo-matricula-da-cat"),
    dataDoAcidente: document.getElementById("campo-data-da-cat").value || dataDeHoje(),
    descricao: textoDoCampoDaSeguranca("campo-descricao-da-cat"),
    diasDeAfastamento: parseFloat(document.getElementById("campo-dias-da-cat").value) || 0,
    situacao: document.getElementById("campo-situacao-da-cat").value,
    responsavel: textoDoCampoDaSeguranca("campo-responsavel-da-cat"),
    dataEHora: new Date().toISOString()
  });
  salvarRegistrosDaSeguranca("comunicacoesDeAcidente", comunicacoes);
  desenharTela();
}

function desenharTabelaDeComunicacoesDeAcidente() {
  var editar = "editarRegistroDaSeguranca(this, 'comunicacoesDeAcidente')";
  return desenharTabelaDaSeguranca({
    tabela: "comunicacoesAcidente",
    titulo: "CATs registradas",
    registros: carregarRegistrosDaSeguranca("comunicacoesDeAcidente"),
    colunas: colunasDasComunicacoesDeAcidente(),
    classeDeSelecao: "cat-selecionada",
    idDoBotaoGerar: "botao-gerar-cat",
    aoApagar: "apagarRegistrosDaSeguranca('cat-selecionada', 'comunicacoesDeAcidente', 'uma CAT', 'CATs')",
    mensagemVazia: "Nenhuma CAT registrada ainda.",
    celulas: function (comunicacao, posicao) {
      return celulaDeTextoDaSeguranca(comunicacao, posicao, "colaborador", editar) +
        celulaDeTextoDaSeguranca(comunicacao, posicao, "matricula", editar) +
        celulaDeDataDaSeguranca(comunicacao, posicao, "dataDoAcidente", editar) +
        celulaDeTextoDaSeguranca(comunicacao, posicao, "descricao", editar) +
        celulaDeNumeroDaSeguranca(comunicacao, posicao, "diasDeAfastamento", editar) +
        celulaDeSelecaoDaSeguranca(comunicacao, posicao, "situacao",
          ["Aberta", "Em análise", "Encerrada"], editar) +
        celulaDeTextoDaSeguranca(comunicacao, posicao, "responsavel", editar);
    }
  });
}

// ===== Documentos da empresa: PGR, PCMSO, LTCAT e PPP =====

function colunasDosDocumentosDaEmpresa() {
  return [
    colunaDeTextoDaSeguranca("nome", "Documento"),
    colunaDeTextoDaSeguranca("responsavel", "Responsável"),
    colunaDeDataDaSeguranca("data", "Data"),
    colunaDeDataDaSeguranca("validade", "Validade"),
    colunaDeTextoDaSeguranca("observacao", "Observação"),
    colunaDaSituacaoDaValidade("validade")
  ];
}

function desenharTelaDeDocumentosDaEmpresa() {
  var documentos = carregarRegistrosDaSeguranca("documentosDaEmpresa");
  return "<h1>Documentos da empresa</h1>" +
    desenharResumoDaSeguranca(
      cartoesDeVencimentoDaSeguranca(documentos, "validade", "Total de documentos")) +
  '<div class="formulario-de-entrada formulario-da-seguranca">' +
    '<label class="campo-descricao">Documento<input id="campo-nome-do-documento" list="documentos-conhecidos" placeholder="Ex.: PGR">' +
      '<datalist id="documentos-conhecidos"><option value="PGR"><option value="PCMSO">' +
      '<option value="LTCAT"><option value="PPP"></datalist></label>' +
    '<button class="botao-registrar" onclick="registrarDocumentoDaEmpresa()">Registrar documento</button>' +
    campoDoResponsavelDaSeguranca("campo-de-dois", "campo-responsavel-do-documento", "Responsável", "Quem cuida do documento") +
    '<label class="campo-de-dois">Data<input id="campo-data-do-documento" type="date" value="' + dataDeHoje() + '"></label>' +
    '<label class="campo-de-dois">Validade<input id="campo-validade-do-documento" type="date"></label>' +
    '<label class="campo-inteiro">Observação<textarea id="campo-observacao-do-documento" rows="3" placeholder="Onde está guardado, revisão, observações"></textarea></label>' +
  "</div>" +
  "<p>Controle dos documentos-mãe da empresa e dos seus vencimentos, sem gerar o documento oficial.</p>" +
  desenharTabelaDeDocumentosDaEmpresa();
}

function registrarDocumentoDaEmpresa() {
  var nome = textoDoCampoDaSeguranca("campo-nome-do-documento");
  if (!nome) { alert("Informe o nome do documento, como PGR ou PCMSO."); return; }
  var documentos = carregarRegistrosDaSeguranca("documentosDaEmpresa");
  documentos.push({
    nome: nome,
    responsavel: textoDoCampoDaSeguranca("campo-responsavel-do-documento"),
    data: document.getElementById("campo-data-do-documento").value || dataDeHoje(),
    validade: document.getElementById("campo-validade-do-documento").value,
    observacao: textoDoCampoDaSeguranca("campo-observacao-do-documento")
  });
  salvarRegistrosDaSeguranca("documentosDaEmpresa", documentos);
  desenharTela();
}

function desenharTabelaDeDocumentosDaEmpresa() {
  var editar = "editarRegistroDaSeguranca(this, 'documentosDaEmpresa')";
  return desenharTabelaDaSeguranca({
    tabela: "documentosEmpresa",
    titulo: "Documentos registrados",
    registros: carregarRegistrosDaSeguranca("documentosDaEmpresa"),
    colunas: colunasDosDocumentosDaEmpresa(),
    classeDeSelecao: "documento-selecionado",
    idDoBotaoGerar: "botao-gerar-documento",
    aoApagar: "apagarRegistrosDaSeguranca('documento-selecionado', 'documentosDaEmpresa', 'um documento', 'documentos')",
    mensagemVazia: "Nenhum documento da empresa registrado ainda.",
    celulas: function (documento, posicao) {
      var situacao = situacaoDaValidade(documento.validade);
      return celulaDeTextoDaSeguranca(documento, posicao, "nome", editar) +
        celulaDeTextoDaSeguranca(documento, posicao, "responsavel", editar) +
        celulaDeDataDaSeguranca(documento, posicao, "data", editar) +
        celulaDeDataDaSeguranca(documento, posicao, "validade", editar, true) +
        celulaDeTextoDaSeguranca(documento, posicao, "observacao", editar) +
        '<td class="' + situacao.classe + '">' + situacao.rotulo + "</td>";
    }
  });
}

// ===== 4. Administração: base comum dos temas =====

// Registros de um módulo da Administração, guardados no aparelho
function carregarRegistrosDaAdministracao(chave) {
  return carregarRegistrosDaSeguranca(chave);
}

function salvarRegistrosDaAdministracao(chave, registros) {
  salvarRegistrosDaSeguranca(chave, registros);
}

// Número de um campo do formulário, aceitando vírgula decimal
function numeroDoCampoDaAdministracao(idDoCampo) {
  var campo = document.getElementById(idDoCampo);
  if (!campo) return 0;
  var texto = String(campo.value);
  if (texto.indexOf(",") != -1) texto = texto.replace(/\./g, "").replace(",", ".");
  return parseFloat(texto) || 0;
}

// Coluna de dinheiro: mostra na moeda do sistema, ordena pelo número
function colunaDeDinheiroDaAdministracao(campo, nome, valorDoRegistro) {
  function valorDaLinha(linha) {
    return valorDoRegistro ? valorDoRegistro(linha.registro)
      : Number(linha.registro[campo]) || 0;
  }
  return { campo: campo, nome: nome + " (" + simboloDaMoeda() + ")",
    valorDoFiltro: function (linha) { return formatarDinheiro(valorDaLinha(linha)); },
    valorDaOrdenacao: valorDaLinha };
}

// Célula de dinheiro editável, alinhada à esquerda como os valores
function celulaDeDinheiroDaAdministracao(registro, posicao, campo, funcaoDeEditar) {
  return '<td><input type="number" min="0" step="any" value="' +
    (Number(registro[campo]) || 0) + '" data-posicao="' + posicao +
    '" data-campo="' + campo + '" onchange="' + funcaoDeEditar + '"></td>';
}

// Célula de dinheiro calculada, sem edição direta
function celulaCalculadaDaAdministracao(valor) {
  return '<td class="celula-de-valor-calculado">' + formatarDinheiro(valor) + "</td>";
}

// Valores já usados numa fonte, sem repetir, para as sugestões
function valoresConhecidosDaAdministracao(fonte) {
  var valores = [];
  function juntar(valor) {
    var texto = String(valor || "").trim();
    if (texto && !valores.some(function (existente) {
      return normalizarTextoDoColaborador(existente) ==
        normalizarTextoDoColaborador(texto);
    })) valores.push(texto);
  }
  if (fonte == "descricoesDoCaixa") {
    carregarRegistrosDaAdministracao("lancamentosDoCaixa").forEach(function (lancamento) {
      juntar(lancamento.descricao);
    });
    carregarRegistrosDaAdministracao("itensDoOrcamento").forEach(function (item) {
      juntar(item.descricao);
    });
  } else if (fonte == "etapasDoOrcamento") {
    carregarRegistrosDaAdministracao("itensDoOrcamento").forEach(function (item) {
      juntar(item.etapa);
    });
  } else if (fonte == "unidadesDeMedida") {
    carregarUnidades().forEach(juntar);
  } else if (fonte == "recebedores" || fonte == "nomesDaLimpeza") {
    carregarRegistrosDaAdministracao("limpezasRegistradas").forEach(function (limpeza) {
      juntar(limpeza.nome);
    });
    carregarRegistrosDaAdministracao("recibosEmitidos").forEach(function (recibo) {
      juntar(recibo.recebedor);
    });
    colaboradoresConhecidosDaSeguranca().forEach(function (conhecido) {
      juntar(conhecido.colaborador);
    });
  } else if (fonte == "locaisDaLimpeza") {
    juntar("ALOJAMENTO ADMINISTRATIVO");
    juntar("ALOJAMENTO OPERACIONAL");
    carregarRegistrosDaAdministracao("limpezasRegistradas").forEach(function (limpeza) {
      juntar(limpeza.local);
    });
    carregarRegistrosDaAdministracao("recibosEmitidos").forEach(function (recibo) {
      juntar(recibo.local);
    });
  } else if (fonte == "documentosDasPessoas") {
    carregarRegistrosDaAdministracao("limpezasRegistradas").forEach(function (limpeza) {
      juntar(limpeza.documento);
    });
    carregarRegistrosDaAdministracao("recibosEmitidos").forEach(function (recibo) {
      juntar(recibo.documento);
    });
  } else if (fonte == "cidadesDoRecibo") {
    carregarRegistrosDaAdministracao("limpezasRegistradas").forEach(function (limpeza) {
      juntar(limpeza.cidade);
    });
    carregarRegistrosDaAdministracao("recibosEmitidos").forEach(function (recibo) {
      juntar(recibo.cidade);
    });
  } else if (fonte == "clientesDaMedicao") {
    carregarRegistrosDaAdministracao("medicoesDaObra").forEach(function (medicao) {
      juntar(medicao.cliente);
    });
  } else if (fonte == "atividadesDaMedicao") {
    carregarRegistrosDaAdministracao("medicoesDaObra").forEach(function (medicao) {
      juntar(medicao.descricao);
    });
  } else if (fonte == "tiposDeRecibo") {
    carregarTiposDeRecibo().forEach(juntar);
  } else if (fonte == "disciplinasDoCronograma") {
    ["Civil", "Montagem", "Elétrica"].forEach(juntar);
    carregarRegistrosDaAdministracao("etapasDoCronograma").forEach(function (etapa) {
      juntar(etapa.disciplina);
    });
  } else if (fonte == "etapasDoCronograma") {
    carregarRegistrosDaAdministracao("etapasDoCronograma").forEach(function (etapa) {
      juntar(etapa.etapa);
    });
  } else if (fonte == "responsaveisDaEngenharia") {
    ["etapasDoCronograma", "solicitacoesDeCompra"].forEach(function (chave) {
      carregarRegistrosDaAdministracao(chave).forEach(function (registro) {
        juntar(registro.responsavel);
      });
    });
  } else if (fonte == "locaisDaConcretagem") {
    carregarRegistrosDaAdministracao("concretagensRegistradas").forEach(function (concretagem) {
      juntar(concretagem.local);
    });
  } else if (fonte == "indicesDaConcretagem") {
    carregarRegistrosDaAdministracao("concretagensRegistradas").forEach(function (concretagem) {
      juntar(concretagem.indice);
    });
  } else if (fonte == "betoneirasDaConcretagem") {
    carregarRegistrosDaAdministracao("concretagensRegistradas").forEach(function (concretagem) {
      juntar(concretagem.betoneira);
    });
  } else if (fonte == "setoresDaConcretagem") {
    carregarRegistrosDaAdministracao("concretagensRegistradas").forEach(function (concretagem) {
      juntar(concretagem.setor);
    });
  } else if (fonte == "descricoesDasSolicitacoes") {
    descricoesPadraoDasSolicitacoes().forEach(juntar);
    carregarRegistrosDaAdministracao("solicitacoesDeCompra").forEach(function (solicitacao) {
      juntar(solicitacao.descricao);
    });
  } else if (fonte == "materiaisDasSolicitacoes") {
    carregarItens().forEach(function (item) { juntar(item.descricao); });
    carregarRegistrosDaAdministracao("solicitacoesDeCompra").forEach(function (solicitacao) {
      juntar(solicitacao.material);
    });
  } else if (fonte == "clientesDoRdo" || fonte == "locaisDoRdo" ||
      fonte == "obrasDoRdo" || fonte == "contratosDoRdo") {
    var campoDoCabecalho = { clientesDoRdo: "cliente", locaisDoRdo: "local",
      obrasDoRdo: "obra", contratosDoRdo: "contrato" }[fonte];
    relatoriosDiariosDaObra().forEach(function (r) {
      juntar(r[campoDoCabecalho]);
    });
    if (fonte == "obrasDoRdo") {
      (lerJSONSeguro(localStorage.getItem("obrasCadastradas"), [], "obrasCadastradas"))
        .forEach(juntar);
    }
  } else if (fonte == "representantesDoRdo") {
    relatoriosDiariosDaObra().forEach(function (r) {
      [r.gestorContratual, r.engenheiroResidente, r.gestorCliente,
        r.representantesCliente, r.responsavelContratada,
        r.responsavelCliente, r.conferidoPor].forEach(juntar);
    });
  } else if (fonte == "equipesDoRdo") {
    carregarEquipesDoRdo().forEach(juntar);
  } else if (fonte == "servicosDoRdo") {
    carregarRegistrosDaAdministracao("etapasDoCronograma")
      .forEach(function (etapa) { juntar(etapa.etapa); });
    relatoriosDiariosDaObra().forEach(function (r) {
      atividadesDoRdo(r).forEach(function (a) { juntar(a.servico); });
    });
  } else if (fonte == "conferentesDoRdo") {
    relatoriosDiariosDaObra().forEach(function (r) { juntar(r.conferidoPor); });
    colaboradoresConhecidosDaSeguranca().forEach(function (conhecido) {
      juntar(conhecido.colaborador);
    });
  } else if (fonte == "estruturasDoConcreto") {
    carregarRegistrosDaAdministracao("concretagensRegistradas")
      .forEach(function (c) { juntar(c.estrutura || c.local); });
  } else if (fonte == "fornecedoresDoConcreto") {
    carregarRegistrosDaAdministracao("concretagensRegistradas")
      .forEach(function (c) { juntar(c.fornecedor); });
  } else if (fonte == "locaisDosCorposDeProva") {
    carregarRegistrosDaAdministracao("concretagensRegistradas")
      .forEach(function (c) { juntar(c.ondeEstaoCorposDeProva); });
  } else if (fonte == "funcoesDosColaboradores") {
    carregarRegistrosDaAdministracao("colaboradoresDasRefeicoes").forEach(function (colaborador) {
      juntar(colaborador.funcao);
    });
    carregarRegistrosDaSeguranca("ordensDeServico").forEach(function (ordem) {
      juntar(funcaoDaOrdemDeServico(ordem));
    });
  }
  return valores;
}

// Sugestões da Administração: digitando, só o que começa com o texto;
// ao focar ou clicar na seta, a lista completa para escolher
function mostrarSugestoesDaAdministracao(idDoCampo, fonte, mostrarTodas) {
  var campo = document.getElementById(idDoCampo);
  var lista = document.getElementById(idDoCampo + "-sugestoes");
  if (!campo || !lista) return;
  var texto = normalizarTextoDoColaborador(campo.value);
  var sugestoes = mostrarTodas ? valoresConhecidosDaAdministracao(fonte)
    : texto ? valoresConhecidosDaAdministracao(fonte)
    .filter(function (valor) {
      return normalizarTextoDoColaborador(valor).startsWith(texto);
    }).slice(0, 10) : [];
  if (sugestoes.length == 0) {
    lista.innerHTML = "";
    lista.classList.add("escondido");
    return;
  }
  lista.innerHTML = sugestoes.map(function (valor) {
    return '<button type="button" onmousedown="event.preventDefault(); ' +
      "escolherSugestaoDaAdministracao('" + idDoCampo + "', '" +
      encodeURIComponent(valor).replace(/'/g, "%27") + '\')">' +
      escaparTexto(valor) + "</button>";
  }).join("");
  lista.classList.remove("escondido");
}

// Clicar na sugestão preenche o campo e fecha a lista
function escolherSugestaoDaAdministracao(idDoCampo, valor) {
  document.getElementById(idDoCampo).value = decodeURIComponent(valor);
  fecharSugestoesDoColaborador(idDoCampo);
  // Nome ou CPF escolhido acerta o outro campo pelo PROCX
  var paresDeNomeEDocumento = {
    "campo-nome-da-limpeza": ["campo-nome-da-limpeza", "campo-documento-da-limpeza"],
    "campo-documento-da-limpeza": ["campo-nome-da-limpeza", "campo-documento-da-limpeza"],
    "campo-recebedor-do-recibo": ["campo-recebedor-do-recibo", "campo-documento-do-recibo"],
    "campo-documento-do-recibo": ["campo-recebedor-do-recibo", "campo-documento-do-recibo"]
  };
  if (idDoCampo == "campo-tipo-do-recibo") alternarCamposDoReciboDeLimpeza();
  if (idDoCampo == "campo-obra-do-rdo") preencherCabecalhoDoRdoPelaObra();
  if (idDoCampo == "campo-cidade-do-recibo") {
    preencherObraPelaCidade(idDoCampo, "campo-obra-do-recibo", true);
  }
  var par = paresDeNomeEDocumento[idDoCampo];
  if (par && idDoCampo.indexOf("documento") != -1) {
    preencherNomePeloDocumento(par[0], par[1]);
  } else if (par) {
    preencherDocumentoPeloNome(par[0], par[1]);
  }
}

// Seta lateral: abre a lista completa; clicar de novo fecha
function alternarListaDeSugestoesDaAdministracao(idDoCampo, fonte) {
  var campo = document.getElementById(idDoCampo);
  var lista = document.getElementById(idDoCampo + "-sugestoes");
  if (!campo || !lista) return;
  if (!lista.classList.contains("escondido")) {
    fecharSugestoesDoColaborador(idDoCampo);
    return;
  }
  campo.focus();
  mostrarSugestoesDaAdministracao(idDoCampo, fonte, true);
}

// Campo com sugestões ao digitar, no padrão do sistema; com seta
// lateral, focar ou clicar na seta abre a lista completa
function campoComSugestoesDaAdministracao(classeDoCampo, idDoCampo, rotulo, textoDeExemplo, fonte, funcaoAoMudar, valorInicial, comSetaLateral) {
  return '<label class="' + classeDoCampo + ' campo-do-colaborador' +
    (comSetaLateral ? " campo-com-seta-lateral" : "") + '">' + rotulo +
    '<input id="' + idDoCampo + '" autocomplete="off" placeholder="' + textoDeExemplo + '"' +
    ' value="' + escaparTexto(valorInicial || "").replace(/"/g, "&quot;") + '"' +
    (comSetaLateral ? ' onfocus="mostrarSugestoesDaAdministracao(\'' + idDoCampo +
      "', '" + fonte + '\', true)"' : "") +
    ' oninput="mostrarSugestoesDaAdministracao(\'' + idDoCampo + "', '" + fonte + '\')"' +
    (funcaoAoMudar ? ' onchange="' + funcaoAoMudar + '"' : "") +
    ' onblur="fecharSugestoesDoColaborador(\'' + idDoCampo + '\')">' +
    (comSetaLateral ? '<button type="button" class="seta-lateral-do-campo"' +
      ' title="Escolher da lista" aria-label="Escolher da lista"' +
      ' onmousedown="event.preventDefault()"' +
      ' onclick="event.preventDefault(); alternarListaDeSugestoesDaAdministracao(\'' +
      idDoCampo + "', '" + fonte + '\')">▼</button>' : "") +
    '<div id="' + idDoCampo + '-sugestoes" class="lista-de-sugestoes escondido"></div></label>';
}

// Soma registros agrupando por um campo, do maior para o menor
function somarRegistrosDaAdministracao(registros, campo, valorDoRegistro) {
  var somas = {};
  registros.forEach(function (registro) {
    var nome = String(registro[campo] || "").trim();
    if (!nome) return;
    somas[nome] = (somas[nome] || 0) + valorDoRegistro(registro);
  });
  return Object.keys(somas).map(function (nome) {
    return { nome: nome, valor: somas[nome] };
  }).filter(function (item) { return item.valor != 0; })
    .sort(function (a, b) { return b.valor - a.valor; });
}

// Cartão de barras da Administração, com valores em dinheiro ou número
function cartaoDeBarrasDaAdministracao(titulo, itens, classeDaBarra, mensagemVazia, ehDinheiro) {
  var html = '<div class="cartao-do-painel"><h2>' + titulo + "</h2>";
  if (!itens.length) return html + "<p>" + mensagemVazia + "</p></div>";
  var maiorValor = Math.max.apply(null, itens.map(function (item) {
    return Math.abs(item.valor);
  }).concat([1]));
  itens.slice(0, 8).forEach(function (item) {
    html += linhaDoGrafico(escaparTexto(item.nome), Math.abs(item.valor),
      maiorValor, classeDaBarra,
      ehDinheiro ? formatarDinheiro(item.valor) : item.valor);
  });
  return html + "</div>";
}

// Agrupa valores no período escolhido, uma série por cor do gráfico
function gruposPorPeriodoDaAdministracao(registros, campoDaData, chaveDoPeriodo, series) {
  var periodos = [
    { chave: "dia", nome: "Dia", dias: 1, agruparPor: "hora" },
    { chave: "semana", nome: "Semana", dias: 7, agruparPor: "dia" },
    { chave: "quinzena", nome: "Quinzena", dias: 15, agruparPor: "dia" },
    { chave: "mes", nome: "Mês", dias: 31, agruparPor: "dia" },
    { chave: "semestre", nome: "Semestre", dias: 182, agruparPor: "mes" },
    { chave: "ano", nome: "Ano", dias: 365, agruparPor: "mes" }
  ];
  var periodo = periodos.filter(function (item) {
    return item.chave == estado[chaveDoPeriodo];
  })[0] || periodos[3];
  var hoje = new Date();
  hoje.setHours(23, 59, 59, 999);
  var inicio = new Date(hoje);
  if (periodo.chave == "dia") {
    inicio.setHours(0, 0, 0, 0);
  } else if (periodo.chave == "mes") {
    inicio = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    hoje = new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0, 23, 59, 59, 999);
  } else if (periodo.chave == "semestre") {
    var primeiroMesDoSemestre = hoje.getMonth() < 6 ? 0 : 6;
    inicio = new Date(hoje.getFullYear(), primeiroMesDoSemestre, 1);
    hoje = new Date(hoje.getFullYear(), primeiroMesDoSemestre + 6, 0, 23, 59, 59, 999);
  } else if (periodo.chave == "ano") {
    inicio = new Date(hoje.getFullYear(), 0, 1);
    hoje = new Date(hoje.getFullYear(), 12, 0, 23, 59, 59, 999);
  } else {
    inicio.setDate(inicio.getDate() - periodo.dias + 1);
    inicio.setHours(0, 0, 0, 0);
  }
  var grupos = [];
  var cursor = new Date(inicio);
  if (periodo.agruparPor == "mes") cursor.setDate(1);
  while (cursor <= hoje) {
    var rotulo, proximo = new Date(cursor);
    if (periodo.agruparPor == "hora") {
      rotulo = cursor.getHours() % 3 == 0 ? cursor.getHours() + "h" : "";
      proximo.setHours(proximo.getHours() + 1);
    } else if (periodo.agruparPor == "dia") {
      rotulo = periodo.chave == "mes"
        ? String(cursor.getDate())
        : cursor.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
      proximo.setDate(proximo.getDate() + 1);
    } else {
      rotulo = cursor.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
      proximo.setMonth(proximo.getMonth() + 1);
      proximo.setDate(1);
    }
    grupos.push({ rotulo: rotulo, inicio: new Date(cursor), fim: proximo,
      valores: series.map(function () { return 0; }) });
    cursor = proximo;
  }
  registros.forEach(function (registro) {
    var data = String(registro[campoDaData] || "").slice(0, 10);
    var quando = registro.dataEHora &&
        String(registro.dataEHora).slice(0, 10) == data
      ? new Date(registro.dataEHora)
      : new Date(data + "T12:00:00");
    if (isNaN(quando) || quando < inicio || quando > hoje) return;
    var grupo = grupos.filter(function (item) {
      return quando >= item.inicio && quando < item.fim;
    })[0];
    if (!grupo) return;
    series.forEach(function (serie, posicao) {
      grupo.valores[posicao] += serie.valorDoRegistro(registro);
    });
  });
  var maiorValor = 1;
  grupos.forEach(function (grupo) {
    grupo.valores.forEach(function (valor) {
      maiorValor = Math.max(maiorValor, Math.abs(valor));
    });
  });
  return { periodos: periodos, periodo: periodo, grupos: grupos,
    maiorValor: maiorValor, series: series };
}

// Gráfico de colunas por período, com os botões de período
function desenharGraficoPorPeriodoDaAdministracao(titulo, dadosDoGrafico, chaveDoPeriodo, funcaoDeTrocar, ehDinheiro) {
  var html = '<div class="cartao-do-painel cartao-do-grafico"><h2>' + titulo + "</h2>" +
    '<div class="botoes-de-periodo">' +
    dadosDoGrafico.periodos.map(function (item) {
      return '<button class="' +
        (item.chave == estado[chaveDoPeriodo] ? "ativo" : "") +
        '" onclick="' + funcaoDeTrocar + "('" + item.chave + '\')">' +
        item.nome + "</button>";
    }).join("") + '</div><div class="grafico-de-colunas">';
  dadosDoGrafico.grupos.forEach(function (grupo) {
    html += '<div class="grupo-de-colunas"><div class="par-de-colunas">' +
      dadosDoGrafico.series.map(function (serie, posicao) {
        var valor = grupo.valores[posicao];
        return '<div class="' + serie.classeDaColuna + '" title="' +
          escaparTexto(serie.nome) + ": " +
          (ehDinheiro ? formatarDinheiro(valor) : valor) +
          '" style="height:' +
          Math.round(Math.abs(valor) / dadosDoGrafico.maiorValor * 100) + '%"></div>';
      }).join("") + '</div><span class="rotulo-da-coluna">' +
      escaparTexto(grupo.rotulo) + "</span></div>";
  });
  return html + '</div><div class="legenda-do-grafico">' +
    dadosDoGrafico.series.map(function (serie) {
      return '<span><span class="quadradinho ' + serie.classeDaLegenda +
        '"></span>' + escaparTexto(serie.nome) + "</span>";
    }).join("") + "</div></div>";
}

// Dashboard da Administração em PDF, colorido como na tela
function gerarDashboardDaAdministracaoEmPdf(configuracao) {
  function barra(nome, valor, maiorValor, cor, ehDinheiro) {
    var largura = Math.round(Math.abs(valor) / Math.max(maiorValor, 1) * 100);
    return '<div class="linha"><span class="nome">' + escaparTexto(nome) + "</span>" +
      '<div class="trilho"><div class="preenchimento" style="width:' + largura +
      "%;background:" + cor + '"></div></div><b>' +
      (ehDinheiro ? formatarDinheiro(valor) : valor) + "</b></div>";
  }
  function painel(painelConfigurado) {
    if (!painelConfigurado.itens.length) return "";
    var maiorValor = Math.max.apply(null, painelConfigurado.itens.map(function (item) {
      return Math.abs(item.valor);
    }).concat([1]));
    return '<div class="painel"><h2>' + painelConfigurado.titulo + "</h2>" +
      painelConfigurado.itens.slice(0, 8).map(function (item) {
        return barra(item.nome, item.valor, maiorValor,
          painelConfigurado.cor, configuracao.ehDinheiro);
      }).join("") + "</div>";
  }
  function desenharCartaoDoDashboard(cartao) {
    return '<div class="cartao"><small>' + escaparTexto(cartao.rotulo) +
      "</small><b>" + escaparTexto(cartao.valor) + "</b></div>";
  }
  var cartoes = configuracao.cartoes.map(desenharCartaoDoDashboard).join("");
  var cartoesDosIndices = (configuracao.cartoesDosIndices || [])
    .map(desenharCartaoDoDashboard).join("");
  var grafico = "";
  if (configuracao.grafico) {
    var dadosDoGrafico = configuracao.grafico.dados;
    grafico = '<div class="painel painel-largo"><h2>' + configuracao.grafico.titulo +
      " — " + escaparTexto(dadosDoGrafico.periodo.nome) +
      '</h2><div class="grafico">' +
      dadosDoGrafico.grupos.map(function (grupo) {
        return '<div class="grupo"><div class="par">' +
          dadosDoGrafico.series.map(function (serie, posicao) {
            var valor = grupo.valores[posicao];
            return '<div class="coluna" title="' + escaparTexto(serie.nome) +
              ": " + (configuracao.ehDinheiro ? formatarDinheiro(valor) : valor) +
              '" style="height:' +
              Math.round(Math.abs(valor) / dadosDoGrafico.maiorValor * 100) +
              "%;background:" + serie.cor + '"></div>';
          }).join("") + '</div><span class="rotulo">' +
          escaparTexto(grupo.rotulo) + "</span></div>";
      }).join("") + '</div><div class="legenda">' +
      dadosDoGrafico.series.map(function (serie) {
        return '<span class="quadradinho" style="background:' + serie.cor +
          '"></span>' + escaparTexto(serie.nome);
      }).join("") + "</div></div>";
  }
  var html = "<html><head><title>" + configuracao.titulo + "</title><style>" +
    "@page{size:landscape;margin:8mm}" +
    "*{-webkit-print-color-adjust:exact;print-color-adjust:exact}" +
    "body{font-family:Arial,sans-serif;margin:0;color:#111}" +
    "h1{font-size:20px;margin:0 0 4px}h2{font-size:14px;margin:0 0 8px}" +
    ".cabecalho{color:#444;font-size:12px;margin-bottom:12px}" +
    ".cartoes{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}" +
    ".cartao{flex:1 1 150px;border:1px solid #999;border-radius:10px;padding:7px 10px}" +
    ".cartao small{display:block;color:#555;text-align:center}" +
    ".cartao b{display:block;text-align:center;font-size:16px;white-space:nowrap}" +
    ".grade{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}" +
    ".painel{flex:1 1 300px;border:1px solid #999;border-radius:10px;padding:9px}" +
    ".painel-largo{flex-basis:100%}" +
    ".linha{display:grid;grid-template-columns:minmax(80px,170px) 1fr auto;" +
    "gap:8px;align-items:center;margin:6px 0;font-size:12px}" +
    ".trilho{background:#eee;border-radius:6px;height:14px;overflow:hidden}" +
    ".preenchimento{height:100%;border-radius:6px}" +
    ".grafico{display:flex;gap:4px;align-items:end;height:110px}" +
    ".grupo{flex:1;display:flex;flex-direction:column;align-items:center;min-width:0}" +
    ".par{display:flex;gap:2px;align-items:end;height:80px;width:100%}" +
    ".coluna{flex:1;min-height:1px;border-radius:3px 3px 0 0}" +
    ".rotulo{font-size:10px;color:#444;margin-top:4px}" +
    ".legenda{font-size:11px;color:#444;margin-top:8px}" +
    ".quadradinho{display:inline-block;width:10px;height:10px;border-radius:3px;" +
    "margin:0 4px 0 12px}" +
    "table{width:100%;border-collapse:collapse;font-size:11px;table-layout:fixed}" +
    "th,td{border:1px solid #999;padding:4px 7px;text-align:center;vertical-align:middle;overflow-wrap:anywhere}" +
    "th{background:#eee;text-align:center}" +
    ".tabela-da-grade{font-size:8px;margin-bottom:14px}" +
    ".tabela-da-grade th,.tabela-da-grade td{padding:3px 2px;text-align:center;" +
    "overflow-wrap:normal;word-break:normal;hyphens:none;vertical-align:middle}" +
    ".tabela-da-grade th{background:#e8eef5}" +
    ".tabela-da-grade td.nome{text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".tabela-da-grade td.funcao{text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".tabela-da-grade .fim-de-semana{background:#eee}" +
    ".tabela-da-grade .totais td{font-weight:bold}" +
    ".titulo-da-grade{page-break-after:avoid}" +
    ".bloco-da-grade{page-break-inside:avoid;break-inside:avoid}" +
    ".painel,.cartao,tr{page-break-inside:avoid}" +
    ".linha-do-total-do-caixa td{font-weight:bold;background:#f3f3f3}" +
    ".rotulo-com-seta-grande{display:flex;align-items:center;gap:10px}" +
    ".seta-grande-do-total{flex:1;height:0;border-top:2px solid #333;position:relative}" +
    ".seta-grande-do-total::after{content:'';position:absolute;right:0;top:-6px;border-left:10px solid #333;border-top:5px solid transparent;border-bottom:5px solid transparent}" +
    "</style></head><body>" +
    "<h1>" + configuracao.titulo + " — Sistema de Gestão de Obra</h1>" +
    '<div class="cabecalho">Gerado em ' +
    new Date().toLocaleString("pt-BR") + "</div>" +
    '<div class="cartoes">' + cartoes + "</div>" +
    (cartoesDosIndices
      ? '<div class="cartoes">' + cartoesDosIndices + "</div>" : "") +
    '<div class="grade">' +
    configuracao.paineis.map(painel).join("") + grafico + "</div>" +
    // Conteúdo final próprio, como as grades das refeições, troca a tabela
    (configuracao.conteudoFinal != null ? configuracao.conteudoFinal :
      "<h2>" + configuracao.tituloDaTabela + "</h2><table><thead><tr>" +
      configuracao.cabecalhosDaTabela.map(function (cabecalho) {
        return "<th>" + escaparTexto(cabecalho) + "</th>";
      }).join("") + "</tr></thead><tbody>" +
      (configuracao.linhasDaTabela.join("") ||
        '<tr><td colspan="' + configuracao.cabecalhosDaTabela.length +
        '">Nenhum registro ainda.</td></tr>') +
      "</tbody></table>") +
    "</body></html>";
  var janela = window.open("", "_blank");
  janela.document.write(html);
  janela.document.close();
  janela.print();
}

// ===== Caixa da obra: dinheiro recebido e gastos =====

// Colunas da tabela única de lançamentos do caixa
function colunasDoCaixaDaObra() {
  return [
    colunaDeDataDaSeguranca("data", "Data"),
    colunaDeTextoDaSeguranca("tipo", "Tipo"),
    colunaDeTextoDaSeguranca("descricao", "Origem / Item"),
    colunaDeTextoDaSeguranca("notaFiscal", "Nota Fiscal"),
    colunaDeTextoDaSeguranca("obra", "Obra"),
    colunaDeDinheiroDaAdministracao("valor", "Valor"),
    colunaDeTextoDaSeguranca("responsavel", "Responsável"),
    colunaDeTextoDaSeguranca("origem", "Origem do lançamento")
  ];
}


// Totais do caixa: total de entradas, total de saídas e saldo atual
function totaisDoCaixa(lancamentos) {
  var entradas = 0, saidas = 0;
  lancamentos.forEach(function (lancamento) {
    if (lancamento.tipo == "Entrada") entradas += Number(lancamento.valor) || 0;
    else saidas += Number(lancamento.valor) || 0;
  });
  return { entradas: entradas, saidas: saidas, saldo: entradas - saidas };
}

function dadosDoPainelDoCaixa() {
  var lancamentos = carregarRegistrosDaAdministracao("lancamentosDoCaixa");
  return {
    lancamentos: lancamentos,
    saidasPorDescricao: somarRegistrosDaAdministracao(
      lancamentos.filter(function (lancamento) { return lancamento.tipo != "Entrada"; }),
      "descricao", function (lancamento) { return Number(lancamento.valor) || 0; }),
    entradasPorDescricao: somarRegistrosDaAdministracao(
      lancamentos.filter(function (lancamento) { return lancamento.tipo == "Entrada"; }),
      "descricao", function (lancamento) { return Number(lancamento.valor) || 0; }),
    graficoPorPeriodo: gruposPorPeriodoDaAdministracao(
      lancamentos, "data", "periodoDoGraficoDoCaixa", [
        { nome: "Recebido", classeDaColuna: "coluna-de-entrada",
          classeDaLegenda: "cor-entrada", cor: "#2f9e6e",
          valorDoRegistro: function (lancamento) {
            return lancamento.tipo == "Entrada" ? Number(lancamento.valor) || 0 : 0;
          } },
        { nome: "Gasto", classeDaColuna: "coluna-de-saida",
          classeDaLegenda: "cor-saida", cor: "#d9552c",
          valorDoRegistro: function (lancamento) {
            return lancamento.tipo == "Entrada" ? 0 : Number(lancamento.valor) || 0;
          } }
      ])
  };
}

function desenharPainelDoCaixa() {
  var dados = dadosDoPainelDoCaixa();
  if (!dados.lancamentos.length) {
    return '<div class="estado-vazio">Nenhum lançamento no caixa ainda.</div>';
  }
  return '<div class="grade-do-painel">' +
    cartaoDeBarrasDaAdministracao("Gastos por item",
      dados.saidasPorDescricao, "barra-de-saida",
      "Nenhuma saída registrada ainda.", true) +
    cartaoDeBarrasDaAdministracao("Dinheiro recebido por origem",
      dados.entradasPorDescricao, "barra-de-entrada",
      "Nenhuma entrada registrada ainda.", true) +
    desenharGraficoPorPeriodoDaAdministracao(
      "Recebido x gasto por período", dados.graficoPorPeriodo,
      "periodoDoGraficoDoCaixa", "trocarPeriodoDoGraficoDoCaixa", true) +
    "</div>";
}

function trocarPeriodoDoGraficoDoCaixa(periodo) {
  estado.periodoDoGraficoDoCaixa = periodo;
  var painel = document.getElementById("painel-do-caixa");
  if (painel) painel.innerHTML = desenharPainelDoCaixa();
}

// Linha do PDF: recebido sem nota fiscal, gasto com nota fiscal
function linhaDoLancamentoDoCaixaParaImpressao(lancamento) {
  var nota = lancamento.tipo == "Entrada" ? "" :
    "<td>" + escaparTexto(lancamento.notaFiscal || "") + "</td>";
  return "<tr><td>" + escaparTexto(formatarData(lancamento.data)) + "</td><td>" +
    escaparTexto(lancamento.descricao || "") + "</td>" + nota + "<td>" +
    escaparTexto(lancamento.obra || "") + "</td><td>" +
    formatarDinheiro(Number(lancamento.valor) || 0) + "</td></tr>";
}

// Tabela simples do Dashboard em PDF, com título e total no fim
function tabelaDoCaixaParaImpressao(titulo, cabecalhos, linhas, rotuloDoTotal, total) {
  return "<h2>" + titulo + "</h2><table><thead><tr>" +
    cabecalhos.map(function (cabecalho) {
      return "<th>" + escaparTexto(cabecalho) + "</th>";
    }).join("") + "</tr></thead><tbody>" +
    (linhas.join("") ||
      '<tr><td colspan="' + cabecalhos.length + '">Nenhum registro ainda.</td></tr>') +
    '<tr class="linha-do-total-do-caixa"><td colspan="' + (cabecalhos.length - 1) +
    '"><span class="rotulo-com-seta-grande">' + rotuloDoTotal +
    '<span class="seta-grande-do-total"></span></span></td><td>' + formatarDinheiro(total) +
    "</td></tr></tbody></table>";
}

function gerarDashboardDoCaixaEmPdf() {
  var dados = dadosDoPainelDoCaixa();
  var totais = totaisDoCaixa(dados.lancamentos);
  var doMes = totaisDoCaixa(registrosDoMesDaSeguranca(dados.lancamentos, "data"));
  var entradas = dados.lancamentos.filter(function (lancamento) {
    return lancamento.tipo == "Entrada";
  });
  var saidas = dados.lancamentos.filter(function (lancamento) {
    return lancamento.tipo != "Entrada";
  });
  gerarDashboardDaAdministracaoEmPdf({
    titulo: "Dashboard do Caixa da obra",
    ehDinheiro: true,
    cartoes: [
      { rotulo: "Total recebido", valor: formatarDinheiro(totais.entradas) },
      { rotulo: "Total gasto", valor: formatarDinheiro(totais.saidas) },
      { rotulo: "Saldo atual", valor: formatarDinheiro(totais.saldo) },
      { rotulo: "Recebido no mês", valor: formatarDinheiro(doMes.entradas) },
      { rotulo: "Gasto no mês", valor: formatarDinheiro(doMes.saidas) }
    ],
    paineis: [
      { titulo: "Gastos por item", itens: dados.saidasPorDescricao, cor: "#d9552c" },
      { titulo: "Dinheiro recebido por origem", itens: dados.entradasPorDescricao, cor: "#2f9e6e" }
    ],
    grafico: { titulo: "Recebido x gasto", dados: dados.graficoPorPeriodo },
    // Entradas e saídas separadas, como na planilha de referência
    conteudoFinal:
      tabelaDoCaixaParaImpressao("Entradas — dinheiro recebido",
        ["Data", "Origem do dinheiro", "Obra", "Valor recebido"],
        entradas.map(linhaDoLancamentoDoCaixaParaImpressao),
        "Total de Entradas:", totais.entradas) +
      tabelaDoCaixaParaImpressao("Registro de saídas — gastos da obra",
        ["Data", "Item", "Nota Fiscal", "Obra", "Valor gasto"],
        saidas.map(linhaDoLancamentoDoCaixaParaImpressao),
        "Total de Saídas:", totais.saidas)
  });
}

// Ano mostrado na grade do caixa, começando pelo ano atual
function anoSelecionadoDoCaixa() {
  return estado.anoDoCaixa || new Date().getFullYear();
}

function trocarAnoDoCaixa(ano) {
  estado.anoDoCaixa = parseInt(ano);
  desenharTela();
}

// Seletor de ano próprio, com anos anteriores e futuros
function seletorDeAnoDoCaixa() {
  var anoAtual = new Date().getFullYear();
  var anoEscolhido = anoSelecionadoDoCaixa();
  var opcoes = "";
  for (var ano = anoAtual - 5; ano <= anoAtual + 5; ano++) {
    opcoes += '<option value="' + ano + '"' +
      (ano == anoEscolhido ? " selected" : "") + ">" + ano + "</option>";
  }
  return '<div class="cabecalho-da-grade-do-caixa">' +
    '<label>Ano da grade<select onchange="trocarAnoDoCaixa(this.value)">' +
    opcoes + "</select></label></div>";
}

// Mês no formato da planilha: jan/25, fev/25...
function rotuloDoMesDoCaixa(mes, ano) {
  var nomes = ["jan", "fev", "mar", "abr", "mai", "jun",
    "jul", "ago", "set", "out", "nov", "dez"];
  return nomes[mes] + "/" + String(ano).slice(2);
}

// Valor formatado, ou R$ - quando o mês está vazio
function valorDoMesDoCaixa(valor) {
  return valor ? formatarDinheiro(valor) : simboloDaMoeda() + " -";
}

// Lançamentos de um tipo dentro do ano da grade, em ordem de data
function lancamentosDoAnoDoCaixa(lancamentos, tipo, ano) {
  return lancamentos.filter(function (lancamento) {
    return lancamento.tipo == tipo &&
      parseInt(String(lancamento.data || "").slice(0, 4)) == ano;
  }).sort(function (primeiro, segundo) {
    return String(primeiro.data).localeCompare(String(segundo.data));
  });
}

// Totais de um tipo, mês a mês, dentro do ano da grade
function totaisPorMesDoCaixa(lancamentos, tipo, ano) {
  var totais = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  lancamentosDoAnoDoCaixa(lancamentos, tipo, ano).forEach(function (lancamento) {
    var mes = parseInt(String(lancamento.data).slice(5, 7)) - 1;
    if (mes >= 0 && mes < 12) totais[mes] += Number(lancamento.valor) || 0;
  });
  return totais;
}

// Células dos doze meses de um lançamento da grade
function celulasDosMesesDoCaixa(lancamento) {
  var mesDoLancamento = parseInt(String(lancamento.data).slice(5, 7)) - 1;
  var celulas = "";
  for (var mes = 0; mes < 12; mes++) {
    celulas += '<td class="valor-do-mes-do-caixa">' +
      valorDoMesDoCaixa(mes == mesDoLancamento
        ? Number(lancamento.valor) || 0 : 0) + "</td>";
  }
  return celulas;
}

// Cabeçalho com os meses do ano nas colunas
function cabecalhoDosMesesDoCaixa(ano) {
  var cabecalho = "";
  for (var mes = 0; mes < 12; mes++) {
    cabecalho += '<th class="mes-do-caixa">' +
      rotuloDoMesDoCaixa(mes, ano) + "</th>";
  }
  return cabecalho;
}

// Linha de total ou de saldo, mês a mês
function linhaDeTotaisDoCaixa(rotulo, valores) {
  return '<tr class="linha-de-totais-do-caixa">' +
    '<td class="coluna-fixa-do-item-do-caixa rotulo-do-total-do-caixa" colspan="2">' +
    '<span class="rotulo-com-seta-grande">' + rotulo +
    '<span class="seta-grande-do-total"></span></span></td>' + valores.map(function (valor) {
      return '<td class="valor-do-mes-do-caixa">' +
        valorDoMesDoCaixa(valor) + "</td>";
    }).join("") + "</tr>";
}

// Grade do caixa igual à planilha: entradas, saídas e saldo por mês
function desenharGradeDoCaixa(lancamentos) {
  var ano = anoSelecionadoDoCaixa();
  var entradas = lancamentosDoAnoDoCaixa(lancamentos, "Entrada", ano);
  var saidas = lancamentosDoAnoDoCaixa(lancamentos, "Saída", ano);
  var totaisDasEntradas = totaisPorMesDoCaixa(lancamentos, "Entrada", ano);
  var totaisDasSaidas = totaisPorMesDoCaixa(lancamentos, "Saída", ano);
  var saldos = totaisDasEntradas.map(function (total, mes) {
    return total - totaisDasSaidas[mes];
  });
  var linhasDasEntradas = entradas.map(function (lancamento) {
    return '<tr><td class="coluna-fixa-do-item-do-caixa" colspan="2">' +
      escaparTexto(lancamento.descricao || "") + "</td>" +
      celulasDosMesesDoCaixa(lancamento) + "</tr>";
  }).join("");
  var linhasDasSaidas = saidas.map(function (lancamento) {
    return '<tr><td class="coluna-fixa-do-item-do-caixa">' +
      escaparTexto(lancamento.descricao || "") + "</td>" +
      '<td class="coluna-fixa-da-nota-do-caixa">' +
      escaparTexto(lancamento.notaFiscal || "") + "</td>" +
      celulasDosMesesDoCaixa(lancamento) + "</tr>";
  }).join("");
  return seletorDeAnoDoCaixa() +
    '<div class="caixa-da-grade-do-caixa"><table class="grade-do-caixa">' +
    '<thead><tr><th class="faixa-do-caixa" colspan="14">ENTRADAS — dinheiro que a obra recebeu no mês</th></tr>' +
    '<tr><th class="coluna-fixa-do-item-do-caixa nome-do-sistema-no-caixa" colspan="2">' +
    "Origem do dinheiro</th>" + cabecalhoDosMesesDoCaixa(ano) +
    "</tr></thead><tbody>" + linhasDasEntradas +
    linhaDeTotaisDoCaixa("Total de Entradas:", totaisDasEntradas) +
    '<tr><th class="faixa-do-caixa" colspan="14">REGISTRO DE SAÍDAS — quanto a obra gastou e em que gastou</th></tr>' +
    '<tr><th class="coluna-fixa-do-item-do-caixa">Item</th>' +
    '<th class="coluna-fixa-da-nota-do-caixa">Nota Fiscal</th>' +
    cabecalhoDosMesesDoCaixa(ano) + "</tr>" + linhasDasSaidas +
    linhaDeTotaisDoCaixa("Total de Saídas:", totaisDasSaidas) +
    linhaDeTotaisDoCaixa("Saldo atual:", saldos) +
    "</tbody></table></div>";
}


function desenharTelaDoCaixaDaObra() {
  var lancamentos = carregarRegistrosDaAdministracao("lancamentosDoCaixa");
  var totais = totaisDoCaixa(lancamentos);
  var doMes = totaisDoCaixa(registrosDoMesDaSeguranca(lancamentos, "data"));
  return '<div class="cabecalho-da-tela"><h1>Caixa da obra</h1>' +
    '<div class="acoes-do-estoque">' + desenharSeletorDeMoeda() +
    '<button class="botao-exportar" onclick="gerarDashboardDoCaixaEmPdf()">Dashboard em PDF</button>' +
    "</div></div>" +
    desenharResumoDaSeguranca([
      { rotulo: "Total recebido", valor: formatarDinheiro(totais.entradas) },
      { rotulo: "Total gasto", valor: formatarDinheiro(totais.saidas) },
      { rotulo: "Saldo atual", valor: formatarDinheiro(totais.saldo) },
      { rotulo: "Recebido no mês", valor: formatarDinheiro(doMes.entradas) },
      { rotulo: "Gasto no mês", valor: formatarDinheiro(doMes.saidas) }
    ]) +
  '<div id="painel-do-caixa">' + desenharPainelDoCaixa() + "</div>" +
  "<h2>Dinheiro recebido</h2>" +
  "<p>Entrada é o dinheiro que a obra recebeu no mês, como medição " +
  "paga ou repasse. Não é gasto, por isso não pede item nem nota fiscal.</p>" +
  '<div class="formulario-de-entrada formulario-da-seguranca">' +
    campoComSugestoesDaAdministracao("campo-descricao", "campo-origem-da-entrada-do-caixa",
      "Origem do dinheiro", "De onde veio: medição, repasse, cliente", "descricoesDoCaixa") +
    '<button class="botao-registrar" onclick="registrarEntradaDoCaixa()">Registrar dinheiro recebido</button>' +
    '<label class="campo-de-dois">Valor recebido (' + simboloDaMoeda() + ')<input id="campo-valor-da-entrada-do-caixa" type="number" min="0" step="any" placeholder="Ex.: 250,00"></label>' +
    '<label class="campo-de-dois">Data do recebimento<input id="campo-data-da-entrada-do-caixa" type="date" value="' + dataDeHoje() + '"></label>' +
    campoDaObra("campo-obra-da-entrada-do-caixa", "Obra", "Obra que recebeu") +
    campoDoResponsavelDaSeguranca("campo-inteiro", "campo-responsavel-da-entrada-do-caixa",
      "Responsável", "Quem recebeu ou lançou") +
  "</div>" +
  "<h2>Gasto da obra</h2>" +
  "<p>Saída é quanto a obra gastou e em que gastou, com o item e a " +
  "nota fiscal do gasto. Recibos emitidos lançam aqui automaticamente.</p>" +
  '<div class="formulario-de-entrada formulario-da-seguranca">' +
    campoComSugestoesDaAdministracao("campo-descricao", "campo-item-da-saida-do-caixa",
      "Item", "Em que a obra gastou: fornecedor, material, serviço", "descricoesDoCaixa") +
    '<button class="botao-registrar" onclick="registrarSaidaDoCaixa()">Registrar gasto</button>' +
    '<label class="campo-de-dois">Nota Fiscal<input id="campo-nota-da-saida-do-caixa" placeholder="Número da NF do gasto"></label>' +
    '<label class="campo-de-dois">Valor gasto (' + simboloDaMoeda() + ')<input id="campo-valor-da-saida-do-caixa" type="number" min="0" step="any" placeholder="Ex.: 44,00"></label>' +
    '<label class="campo-de-dois">Data do gasto<input id="campo-data-da-saida-do-caixa" type="date" value="' + dataDeHoje() + '"></label>' +
    campoDaObra("campo-obra-da-saida-do-caixa", "Obra", "Obra que gastou",
      "campo-de-tres") +
    campoDoResponsavelDaSeguranca("campo-de-tres", "campo-responsavel-da-saida-do-caixa",
      "Responsável", "Quem gastou, pagou ou lançou") +
  "</div>" +
  desenharGradeDoCaixa(lancamentos) +
  desenharTabelaDeLancamentosDoCaixa();
}

// Guarda o lançamento e abre a grade já no ano dele
function guardarLancamentoDoCaixa(lancamento) {
  var lancamentos = carregarRegistrosDaAdministracao("lancamentosDoCaixa");
  lancamentos.push(lancamento);
  salvarRegistrosDaAdministracao("lancamentosDoCaixa", lancamentos);
  estado.anoDoCaixa = parseInt(String(lancamento.data).slice(0, 4));
  desenharTela();
}

// Entrada: dinheiro que a obra recebeu, sem item nem nota fiscal
function registrarEntradaDoCaixa() {
  var origemDoDinheiro = textoDoCampoDaSeguranca("campo-origem-da-entrada-do-caixa");
  var valor = numeroDoCampoDaAdministracao("campo-valor-da-entrada-do-caixa");
  if (!origemDoDinheiro) { alert("Informe de onde veio o dinheiro recebido."); return; }
  if (!valor) { alert("Informe o valor recebido."); return; }
  guardarLancamentoDoCaixa({
    tipo: "Entrada",
    descricao: origemDoDinheiro,
    notaFiscal: "",
    valor: valor,
    data: document.getElementById("campo-data-da-entrada-do-caixa").value || dataDeHoje(),
    obra: textoDoCampoDaSeguranca("campo-obra-da-entrada-do-caixa"),
    responsavel: textoDoCampoDaSeguranca("campo-responsavel-da-entrada-do-caixa"),
    origem: "Manual",
    dataEHora: new Date().toISOString()
  });
}

// Saída: gasto da obra, com o item e a nota fiscal
function registrarSaidaDoCaixa() {
  var item = textoDoCampoDaSeguranca("campo-item-da-saida-do-caixa");
  var valor = numeroDoCampoDaAdministracao("campo-valor-da-saida-do-caixa");
  if (!item) { alert("Informe em que a obra gastou."); return; }
  if (!valor) { alert("Informe o valor gasto."); return; }
  guardarLancamentoDoCaixa({
    tipo: "Saída",
    descricao: item,
    notaFiscal: textoDoCampoDaSeguranca("campo-nota-da-saida-do-caixa"),
    valor: valor,
    data: document.getElementById("campo-data-da-saida-do-caixa").value || dataDeHoje(),
    obra: textoDoCampoDaSeguranca("campo-obra-da-saida-do-caixa"),
    responsavel: textoDoCampoDaSeguranca("campo-responsavel-da-saida-do-caixa"),
    origem: "Manual",
    dataEHora: new Date().toISOString()
  });
}

// Células do lançamento: entrada é recebido, saída é gasto com nota
function celulasDoLancamentoDoCaixa(lancamento, posicao) {
  var editar = "editarLancamentoDoCaixa(this)";
  var ehEntrada = lancamento.tipo == "Entrada";
  var opcoesDoTipo = [
    { valor: "Entrada", rotulo: "Entrada — dinheiro recebido" },
    { valor: "Saída", rotulo: "Saída — gasto da obra" }
  ];
  var celulaDoTipo = '<td><select data-posicao="' + posicao +
    '" data-campo="tipo" onchange="' + editar + '">' +
    opcoesDoTipo.map(function (opcao) {
      return '<option value="' + opcao.valor + '"' +
        (opcao.valor == lancamento.tipo ? " selected" : "") + ">" +
        opcao.rotulo + "</option>";
    }).join("") + "</select></td>";
  return celulaDeDataDaSeguranca(lancamento, posicao, "data", editar) +
    celulaDoTipo +
    celulaDeTextoDaSeguranca(lancamento, posicao, "descricao", editar) +
    celulaDeTextoDaSeguranca(lancamento, posicao, "notaFiscal", editar, ehEntrada) +
    celulaDeTextoDaSeguranca(lancamento, posicao, "obra", editar) +
    celulaDeDinheiroDaAdministracao(lancamento, posicao, "valor", editar) +
    celulaDeTextoDaSeguranca(lancamento, posicao, "responsavel", editar) +
    celulaDeTextoDaSeguranca(lancamento, posicao, "origem", editar, true);
}

// Tabela única de lançamentos: entradas e saídas juntas
function desenharTabelaDeLancamentosDoCaixa() {
  var lancamentos = carregarRegistrosDaAdministracao("lancamentosDoCaixa");
  return desenharTabelaDaSeguranca({
    tabela: "caixaObra",
    titulo: "Lançamentos do caixa — entradas e saídas",
    registros: lancamentos,
    colunas: colunasDoCaixaDaObra(),
    classeDeSelecao: "lancamento-do-caixa-selecionado",
    idDoBotaoGerar: "botao-gerar-lancamentos-do-caixa",
    aoApagar: "apagarLancamentosDoCaixaSelecionados()",
    aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDoCaixa()",
    mensagemVazia: "Nenhum lançamento registrado ainda.",
    celulas: celulasDoLancamentoDoCaixa
  });
}

// Planilha em branco do caixa, igual à planilha dele: meses nas colunas
function gerarPlanilhaEmBrancoDoCaixa() {
  var ano = new Date().getFullYear();
  var cabecalhoDosMeses = "";
  for (var mes = 0; mes < 12; mes++) {
    cabecalhoDosMeses += '<th class="mes-do-caixa-em-branco">' +
      rotuloDoMesDoCaixa(mes, ano) + "</th>";
  }
  // Células dos meses em branco, só com o símbolo da moeda
  function celulasDosMesesEmBranco() {
    var celulas = "";
    for (var mes = 0; mes < 12; mes++) {
      celulas += '<td class="valor-do-caixa-em-branco">' +
        simboloDaMoeda() + "</td>";
    }
    return celulas;
  }
  var linhasDasEntradas = "";
  for (var linha = 0; linha < 4; linha++) {
    linhasDasEntradas += '<tr><td class="origem-do-caixa-em-branco" colspan="2"></td>' +
      celulasDosMesesEmBranco() + "</tr>";
  }
  var linhasDasSaidas = "";
  for (var linhaDaSaida = 0; linhaDaSaida < 14; linhaDaSaida++) {
    linhasDasSaidas += '<tr><td class="item-do-caixa-em-branco"></td>' +
      '<td class="nota-do-caixa-em-branco"></td>' +
      celulasDosMesesEmBranco() + "</tr>";
  }
  // Linha de total ou de saldo em branco, mês a mês
  function linhaDeTotalEmBranco(rotulo) {
    return '<tr class="totais-do-caixa-em-branco">' +
      '<td class="rotulo-do-caixa-em-branco" colspan="2">' +
      '<span class="rotulo-com-seta-grande">' + rotulo +
      '<span class="seta-grande-do-total"></span></span></td>' +
      celulasDosMesesEmBranco() + "</tr>";
  }
  imprimirFolhasDaSeguranca("Caixa da obra", [
    '<div class="documento-do-caixa-em-branco">' +
    '<table class="grade-do-caixa-em-branco"><colgroup>' +
    '<col class="coluna-do-item-do-caixa-em-branco">' +
    '<col class="coluna-da-nota-do-caixa-em-branco">' +
    '<col span="12" class="coluna-do-mes-do-caixa-em-branco"></colgroup>' +
    '<thead><tr><th class="faixa-do-caixa-em-branco" colspan="14">ENTRADAS</th></tr>' +
    '<tr><th class="origem-do-caixa-em-branco" colspan="2">Origem do dinheiro</th>' +
    cabecalhoDosMeses + "</tr></thead><tbody>" + linhasDasEntradas +
    linhaDeTotalEmBranco("Total de Entradas:") +
    '<tr><th class="faixa-do-caixa-em-branco" colspan="14">REGISTRO DE SAÍDAS</th></tr>' +
    '<tr><th class="item-do-caixa-em-branco">Item</th>' +
    '<th class="nota-do-caixa-em-branco">Nota Fiscal</th>' +
    cabecalhoDosMeses + "</tr>" + linhasDasSaidas +
    linhaDeTotalEmBranco("Total de Saídas:") +
    linhaDeTotalEmBranco("Saldo atual:") +
    "</tbody></table></div>"
  ]);
}

// ===== Orçamento: custos previstos x realizados da obra =====

// Valor previsto do item: quantidade vezes valor unitário
function valorPrevistoDoItemDoOrcamento(item) {
  return (Number(item.quantidade) || 0) * (Number(item.valorUnitario) || 0);
}

function colunasDoOrcamento() {
  return [
    colunaDeTextoDaSeguranca("descricao", "Descrição"),
    colunaDeTextoDaSeguranca("etapa", "Etapa"),
    colunaDeTextoDaSeguranca("unidade", "Unidade"),
    colunaDeNumeroDaSeguranca("quantidade", "Quantidade"),
    colunaDeDinheiroDaAdministracao("valorUnitario", "Valor unitário"),
    colunaDeDinheiroDaAdministracao("valorPrevisto", "Previsto",
      valorPrevistoDoItemDoOrcamento),
    colunaDeDinheiroDaAdministracao("valorRealizado", "Realizado"),
    colunaDeDinheiroDaAdministracao("diferenca", "Diferença", function (item) {
      return valorPrevistoDoItemDoOrcamento(item) -
        (Number(item.valorRealizado) || 0);
    }),
    colunaDeTextoDaSeguranca("obra", "Obra")
  ];
}

function dadosDoPainelDoOrcamento() {
  var itens = carregarRegistrosDaAdministracao("itensDoOrcamento");
  var etapas = {};
  itens.forEach(function (item) {
    var etapa = String(item.etapa || "Sem etapa").trim() || "Sem etapa";
    if (!etapas[etapa]) etapas[etapa] = { nome: etapa, previsto: 0, realizado: 0 };
    etapas[etapa].previsto += valorPrevistoDoItemDoOrcamento(item);
    etapas[etapa].realizado += Number(item.valorRealizado) || 0;
  });
  return {
    itens: itens,
    porEtapa: Object.keys(etapas).map(function (etapa) { return etapas[etapa]; })
      .sort(function (a, b) { return b.previsto - a.previsto; }),
    maioresItens: somarRegistrosDaAdministracao(itens, "descricao",
      valorPrevistoDoItemDoOrcamento)
  };
}

function desenharPainelDoOrcamento() {
  var dados = dadosDoPainelDoOrcamento();
  if (!dados.itens.length) {
    return '<div class="estado-vazio">Nenhum item de orçamento ainda.</div>';
  }
  var maiorEtapa = Math.max.apply(null, dados.porEtapa.map(function (etapa) {
    return Math.max(etapa.previsto, etapa.realizado);
  }).concat([1]));
  var html = '<div class="grade-do-painel"><div class="cartao-do-painel">' +
    "<h2>Previsto x realizado por etapa</h2>";
  dados.porEtapa.slice(0, 8).forEach(function (etapa) {
    html += linhaDoGrafico(escaparTexto(etapa.nome) + " · previsto",
      etapa.previsto, maiorEtapa, "barra-neutra",
      formatarDinheiro(etapa.previsto)) +
      linhaDoGrafico(escaparTexto(etapa.nome) + " · realizado",
        etapa.realizado, maiorEtapa,
        etapa.realizado > etapa.previsto ? "barra-de-saida" : "barra-de-entrada",
        formatarDinheiro(etapa.realizado));
  });
  return html + "</div>" +
    cartaoDeBarrasDaAdministracao("Itens de maior valor previsto",
      dados.maioresItens, "barra-neutra",
      "Nenhum item de orçamento ainda.", true) + "</div>";
}

function gerarDashboardDoOrcamentoEmPdf() {
  var dados = dadosDoPainelDoOrcamento();
  var previsto = dados.itens.reduce(function (total, item) {
    return total + valorPrevistoDoItemDoOrcamento(item);
  }, 0);
  var realizado = dados.itens.reduce(function (total, item) {
    return total + (Number(item.valorRealizado) || 0);
  }, 0);
  gerarDashboardDaAdministracaoEmPdf({
    titulo: "Dashboard do Orçamento",
    ehDinheiro: true,
    cartoes: [
      { rotulo: "Total previsto", valor: formatarDinheiro(previsto) },
      { rotulo: "Total realizado", valor: formatarDinheiro(realizado) },
      { rotulo: "Diferença", valor: formatarDinheiro(previsto - realizado) },
      { rotulo: "Itens do orçamento", valor: String(dados.itens.length) }
    ],
    paineis: [
      { titulo: "Previsto por etapa", cor: "#2f7df6",
        itens: dados.porEtapa.map(function (etapa) {
          return { nome: etapa.nome, valor: etapa.previsto };
        }) },
      { titulo: "Realizado por etapa", cor: "#2f9e6e",
        itens: dados.porEtapa.map(function (etapa) {
          return { nome: etapa.nome, valor: etapa.realizado };
        }) },
      { titulo: "Itens de maior valor previsto",
        itens: dados.maioresItens, cor: "#8b5cf6" }
    ],
    tituloDaTabela: "Itens do orçamento",
    cabecalhosDaTabela: ["Descrição", "Etapa", "Unidade", "Quantidade",
      "Valor unitário", "Previsto", "Realizado", "Diferença"],
    linhasDaTabela: dados.itens.map(function (item) {
      return "<tr><td>" + escaparTexto(item.descricao || "") + "</td><td>" +
        escaparTexto(item.etapa || "") + "</td><td>" +
        escaparTexto(item.unidade || "") + "</td><td>" +
        (Number(item.quantidade) || 0) + "</td><td>" +
        formatarDinheiro(Number(item.valorUnitario) || 0) + "</td><td>" +
        formatarDinheiro(valorPrevistoDoItemDoOrcamento(item)) + "</td><td>" +
        formatarDinheiro(Number(item.valorRealizado) || 0) + "</td><td>" +
        formatarDinheiro(valorPrevistoDoItemDoOrcamento(item) -
          (Number(item.valorRealizado) || 0)) + "</td></tr>";
    })
  });
}

function desenharTelaDoOrcamento() {
  var itens = carregarRegistrosDaAdministracao("itensDoOrcamento");
  var previsto = itens.reduce(function (total, item) {
    return total + valorPrevistoDoItemDoOrcamento(item);
  }, 0);
  var realizado = itens.reduce(function (total, item) {
    return total + (Number(item.valorRealizado) || 0);
  }, 0);
  var percentual = previsto ? Math.round(realizado / previsto * 100) : 0;
  return '<div class="cabecalho-da-tela"><h1>Orçamento</h1>' +
    '<div class="acoes-do-estoque">' + desenharSeletorDeMoeda() +
    '<button class="botao-exportar" onclick="gerarDashboardDoOrcamentoEmPdf()">Dashboard em PDF</button>' +
    "</div></div>" +
    desenharResumoDaSeguranca([
      { rotulo: "Total previsto", valor: formatarDinheiro(previsto) },
      { rotulo: "Total realizado", valor: formatarDinheiro(realizado) },
      { rotulo: "Diferença", valor: formatarDinheiro(previsto - realizado) },
      { rotulo: "Realizado do previsto", valor: percentual + "%" }
    ]) +
  '<div id="painel-do-orcamento">' + desenharPainelDoOrcamento() + "</div>" +
  '<div class="formulario-de-entrada formulario-da-seguranca">' +
    campoComSugestoesDaAdministracao("campo-descricao", "campo-descricao-do-orcamento",
      "Descrição", "Item ou serviço do orçamento", "descricoesDoCaixa") +
    '<button class="botao-registrar" onclick="registrarItemDoOrcamento()">Registrar item</button>' +
    campoComSugestoesDaAdministracao("campo-de-dois", "campo-etapa-do-orcamento",
      "Etapa", "Ex.: Fundação, Estrutura, Acabamento", "etapasDoOrcamento") +
    campoComSugestoesDaAdministracao("campo-de-dois", "campo-unidade-do-orcamento",
      "Unidade", "Ex.: UN, MT, M2, VB", "unidadesDeMedida") +
    '<label class="campo-de-dois">Quantidade<input id="campo-quantidade-do-orcamento" type="number" min="0" step="any" placeholder="Ex.: 10"></label>' +
    '<label class="campo-de-dois">Valor unitário (' + simboloDaMoeda() + ')<input id="campo-valor-unitario-do-orcamento" type="number" min="0" step="any" placeholder="Ex.: 150,00"></label>' +
    '<label class="campo-de-dois">Valor realizado (' + simboloDaMoeda() + ')<input id="campo-valor-realizado-do-orcamento" type="number" min="0" step="any" placeholder="Quanto já foi gasto"></label>' +
    campoDaObra("campo-obra-do-orcamento", "Obra", "Obra do orçamento") +
  "</div>" +
  "<p>Custos previstos da obra por item e etapa. O previsto é a quantidade " +
  "vezes o valor unitário; o realizado você lança conforme o gasto acontece.</p>" +
  desenharTabelaDoOrcamento();
}

function registrarItemDoOrcamento() {
  var descricao = textoDoCampoDaSeguranca("campo-descricao-do-orcamento");
  if (!descricao) { alert("Informe a descrição do item do orçamento."); return; }
  var itens = carregarRegistrosDaAdministracao("itensDoOrcamento");
  itens.push({
    descricao: descricao,
    etapa: textoDoCampoDaSeguranca("campo-etapa-do-orcamento"),
    unidade: textoDoCampoDaSeguranca("campo-unidade-do-orcamento"),
    quantidade: numeroDoCampoDaAdministracao("campo-quantidade-do-orcamento"),
    valorUnitario: numeroDoCampoDaAdministracao("campo-valor-unitario-do-orcamento"),
    valorRealizado: numeroDoCampoDaAdministracao("campo-valor-realizado-do-orcamento"),
    obra: textoDoCampoDaSeguranca("campo-obra-do-orcamento"),
    data: dataDeHoje(),
    dataEHora: new Date().toISOString()
  });
  salvarRegistrosDaAdministracao("itensDoOrcamento", itens);
  desenharTela();
}

function desenharTabelaDoOrcamento() {
  var editar = "editarRegistroDaSeguranca(this, 'itensDoOrcamento')";
  return desenharTabelaDaSeguranca({
    tabela: "orcamentoObra",
    titulo: "Itens do orçamento",
    registros: carregarRegistrosDaAdministracao("itensDoOrcamento"),
    colunas: colunasDoOrcamento(),
    classeDeSelecao: "item-do-orcamento-selecionado",
    idDoBotaoGerar: "botao-gerar-orcamento",
    aoApagar: "apagarRegistrosDaSeguranca('item-do-orcamento-selecionado', 'itensDoOrcamento', 'um item', 'itens')",
    aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDaSeguranca('Orçamento da obra', ['Descrição', 'Etapa', 'Unidade', 'Quantidade', 'Valor unitário', 'Previsto', 'Realizado'], [3, 1.6, 1, 1.2, 1.4, 1.4, 1.4])",
    mensagemVazia: "Nenhum item de orçamento ainda.",
    celulas: function (item, posicao) {
      return celulaDeTextoDaSeguranca(item, posicao, "descricao", editar) +
        celulaDeTextoDaSeguranca(item, posicao, "etapa", editar) +
        celulaDeTextoDaSeguranca(item, posicao, "unidade", editar) +
        celulaDeNumeroDaSeguranca(item, posicao, "quantidade", editar) +
        celulaDeDinheiroDaAdministracao(item, posicao, "valorUnitario", editar) +
        celulaCalculadaDaAdministracao(valorPrevistoDoItemDoOrcamento(item)) +
        celulaDeDinheiroDaAdministracao(item, posicao, "valorRealizado", editar) +
        celulaCalculadaDaAdministracao(valorPrevistoDoItemDoOrcamento(item) -
          (Number(item.valorRealizado) || 0)) +
        celulaDeTextoDaSeguranca(item, posicao, "obra", editar);
    }
  });
}

// ===== Recibos: emissão para assinar e saída no caixa =====

// Tipos de recibo cadastráveis, salvos no aparelho
var tiposDeReciboPadrao = ["Recibo geral", "Recibo de limpeza"];

function carregarTiposDeRecibo() {
  var guardados = localStorage.getItem("tiposDeRecibo");
  if (!guardados) return tiposDeReciboPadrao.slice();
  try {
    var tipos = JSON.parse(guardados).filter(function (tipo) {
      return String(tipo || "").trim();
    });
    return tipos.length ? tipos : tiposDeReciboPadrao.slice();
  } catch (erro) {
    return tiposDeReciboPadrao.slice();
  }
}

function salvarTiposDeRecibo(tipos) {
  localStorage.setItem("tiposDeRecibo", JSON.stringify(tipos));
}

// Acha o tipo cadastrado pelo nome digitado, sem caixa nem acento
function tipoDeReciboCadastrado(nome) {
  var procurado = normalizarTextoDoColaborador(nome);
  return carregarTiposDeRecibo().filter(function (tipo) {
    return normalizarTextoDoColaborador(tipo) == procurado;
  })[0] || "";
}

// Nome do tipo como aparece na tabela, também nos recibos antigos
function nomeDoTipoDeRecibo(recibo) {
  if (recibo.tipoDoRecibo == "limpeza") return "Recibo de limpeza";
  if (!recibo.tipoDoRecibo || recibo.tipoDoRecibo == "geral") {
    return "Recibo geral";
  }
  return recibo.tipoDoRecibo;
}

// Limpeza guarda o código conhecido; tipo novo guarda o próprio nome
function codigoDoTipoDeRecibo(nome) {
  var normalizado = normalizarTextoDoColaborador(nome);
  if (normalizado == "recibo de limpeza") return "limpeza";
  if (normalizado == "recibo geral") return "geral";
  return nome;
}

// Cadastra o tipo digitado sem redesenhar nem apagar o formulário
function adicionarTipoDeRecibo() {
  var campo = document.getElementById("campo-tipo-do-recibo");
  var nome = (campo.value || "").trim() || prompt("Nome do novo tipo de recibo:");
  if (!nome) return;
  nome = nome.trim();
  if (tipoDeReciboCadastrado(nome)) {
    alert("Esse tipo de recibo já está na lista.");
    return;
  }
  var tipos = carregarTiposDeRecibo();
  tipos.push(nome);
  salvarTiposDeRecibo(tipos);
  campo.value = nome;
  alternarCamposDoReciboDeLimpeza();
  alert(nome + " entrou na lista.");
}

// Apaga o tipo digitado da lista, sem apagar recibos já emitidos
function removerTipoDeRecibo() {
  var campo = document.getElementById("campo-tipo-do-recibo");
  var nome = tipoDeReciboCadastrado((campo.value || "").trim());
  if (!nome) {
    alert("Digite ou escolha um tipo cadastrado para remover.");
    return;
  }
  var tipos = carregarTiposDeRecibo();
  if (tipos.length == 1) {
    alert("Precisa ficar pelo menos um tipo de recibo.");
    return;
  }
  if (!confirm("Remover " + nome + " da lista de tipos de recibo?")) return;
  tipos = tipos.filter(function (tipo) { return tipo != nome; });
  salvarTiposDeRecibo(tipos);
  campo.value = tipos[0];
  alternarCamposDoReciboDeLimpeza();
}

function colunasDosRecibos() {
  return [
    colunaDeNumeroDaSeguranca("numeroDoRecibo", "Nº do recibo"),
    colunaDeDataDaSeguranca("data", "Data"),
    { campo: "tipoDoRecibo", nome: "Tipo",
      valorDoFiltro: function (linha) {
        return nomeDoTipoDeRecibo(linha.registro);
      },
      valorDaOrdenacao: function (linha) {
        return nomeDoTipoDeRecibo(linha.registro);
      } },
    colunaDeTextoDaSeguranca("recebedor", "Recebedor"),
    colunaDeTextoDaSeguranca("documento", "CPF/CNPJ"),
    colunaDeTextoDaSeguranca("referenteA", "Referente a"),
    colunaDeDinheiroDaAdministracao("valor", "Valor"),
    colunaDeTextoDaSeguranca("formaDePagamento", "Forma de pagamento"),
    colunaDeTextoDaSeguranca("pagador", "Pagador"),
    colunaDeTextoDaSeguranca("cidade", "Cidade"),
    colunaDeTextoDaSeguranca("obra", "Obra"),
    colunaDeTextoDaSeguranca("observacao", "Observação")
  ];
}

// Próximo número da sequência de recibos
function proximoNumeroDoRecibo() {
  return carregarRegistrosDaAdministracao("recibosEmitidos").reduce(
    function (maior, recibo) {
      return Math.max(maior, Number(recibo.numeroDoRecibo) || 0);
    }, 0) + 1;
}

// Recibo de limpeza: quem manda no caixa é o controle de limpeza
function lancarReciboNoCaixa(recibo) {
  if (recibo.identificadorDaLimpeza &&
      reconciliarCaixaDaLimpezaPorRecibo(recibo)) return;
  lancarReciboGeralNoCaixa(recibo);
}

// Recibo lançado no caixa como saída, uma vez só por recibo
function lancarReciboGeralNoCaixa(recibo) {
  var lancamentos = carregarRegistrosDaAdministracao("lancamentosDoCaixa");
  var existente = lancamentos.filter(function (lancamento) {
    return lancamento.origem == "Recibo nº " + recibo.numeroDoRecibo;
  })[0];
  var dados = {
    tipo: "Saída",
    descricao: "Recibo nº " + recibo.numeroDoRecibo + " — " + recibo.recebedor,
    notaFiscal: "",
    valor: Number(recibo.valor) || 0,
    data: recibo.data,
    obra: recibo.obra || "",
    responsavel: recibo.pagador || "",
    origem: "Recibo nº " + recibo.numeroDoRecibo,
    dataEHora: recibo.dataEHora || new Date().toISOString()
  };
  if (existente) Object.assign(existente, dados);
  else lancamentos.push(dados);
  salvarRegistrosDaAdministracao("lancamentosDoCaixa", lancamentos);
}

function desenharTelaDeRecibos() {
  var recibos = carregarRegistrosDaAdministracao("recibosEmitidos");
  var doMes = registrosDoMesDaSeguranca(recibos, "data");
  var totalDoMes = doMes.reduce(function (total, recibo) {
    return total + (Number(recibo.valor) || 0);
  }, 0);
  var totalGeral = recibos.reduce(function (total, recibo) {
    return total + (Number(recibo.valor) || 0);
  }, 0);
  var deLimpeza = recibos.filter(function (recibo) {
    return recibo.tipoDoRecibo == "limpeza";
  }).length;
  return '<div class="cabecalho-da-tela"><h1>Recibos</h1>' +
    '<div class="acoes-do-estoque">' + desenharSeletorDeMoeda() + "</div></div>" +
    desenharResumoDaSeguranca([
      { rotulo: "Próximo recibo", valor: "Nº " + proximoNumeroDoRecibo() },
      { rotulo: "Emitidos no mês", valor: doMes.length },
      { rotulo: "Valor do mês", valor: formatarDinheiro(totalDoMes) },
      { rotulo: "Recibos de limpeza", valor: deLimpeza },
      { rotulo: "Valor total emitido", valor: formatarDinheiro(totalGeral) }
    ]) +
  '<div class="formulario-de-entrada formulario-da-seguranca formulario-de-recibos">' +
    campoComSugestoesDaAdministracao("campo-de-dois", "campo-recebedor-do-recibo",
      "Recebedor", "Quem recebe o pagamento", "recebedores",
      "preencherDocumentoPeloNome('campo-recebedor-do-recibo', 'campo-documento-do-recibo')") +
    campoComSugestoesDaAdministracao("campo-de-dois", "campo-tipo-do-recibo",
      "Tipo de recibo", "Digite ou escolha o tipo", "tiposDeRecibo",
      "alternarCamposDoReciboDeLimpeza()", carregarTiposDeRecibo()[0], true)
      .replace('oninput="mostrarSugestoesDaAdministracao',
        'oninput="alternarCamposDoReciboDeLimpeza(); mostrarSugestoesDaAdministracao') +
    '<button class="botao-oval botao-do-tipo-de-recibo" onclick="adicionarTipoDeRecibo()">＋ Adicionar tipo</button>' +
    '<button class="botao-oval botao-do-tipo-de-recibo" onclick="removerTipoDeRecibo()">－ Remover tipo</button>' +
    '<label class="campo-descricao">Referente a<input id="campo-referente-do-recibo" placeholder="Ex.: Pagamento de diária, compra de material"></label>' +
    '<label class="campo-de-dois">Forma de pagamento<select id="campo-forma-do-recibo">' +
      "<option>Dinheiro</option><option>Pix</option><option>Transferência</option>" +
      "<option>Cheque</option><option>Cartão</option></select></label>" +
    campoComSugestoesDaAdministracao("campo-de-dois", "campo-documento-do-recibo",
      "CPF/CNPJ do recebedor", "Documento de quem recebe", "documentosDasPessoas",
      "preencherNomePeloDocumento('campo-recebedor-do-recibo', 'campo-documento-do-recibo')") +
    '<label class="campo-de-dois">Valor (' + simboloDaMoeda() + ')<input id="campo-valor-do-recibo" type="number" min="0" step="any" placeholder="Ex.: 500,00"></label>' +
    '<label class="campo-de-dois">Data<input id="campo-data-do-recibo" type="date" value="' + dataDeHoje() + '"></label>' +
    '<label class="campo-descricao">Pagador<input id="campo-pagador-do-recibo" placeholder="Quem paga" value="' +
      escaparTexto(nomeDaEmpresaSalvo()).replace(/"/g, "&quot;") + '"></label>' +
    campoComSugestoesDaAdministracao("campo-de-dois", "campo-cidade-do-recibo",
      "Cidade", "Cidade da assinatura", "cidadesDoRecibo",
      "preencherObraPelaCidade('campo-cidade-do-recibo', 'campo-obra-do-recibo', true)",
      ultimaCidadeDoRecibo())
      .replace('oninput="mostrarSugestoesDaAdministracao',
        'oninput="aoDigitarCidadeDoRecibo(); mostrarSugestoesDaAdministracao')
      .replace('id="campo-cidade-do-recibo"',
        'id="campo-cidade-do-recibo" data-preenchido-pelo-procx="' +
        escaparTexto(ultimaCidadeDoRecibo()).replace(/"/g, "&quot;") + '"') +
    campoDaObra("campo-obra-do-recibo", "Obra", "Obra do pagamento",
      "campo-inteiro", "campo-cidade-do-recibo") +
    '<label class="campo-inteiro">Observação<input id="campo-observacao-do-recibo" placeholder="Observação do recibo"></label>' +
    '<div id="campos-do-recibo-de-limpeza" class="campos-do-recibo-de-limpeza' +
      (codigoDoTipoDeRecibo(carregarTiposDeRecibo()[0]) == "limpeza" ? "" : " escondido") + '">' +
      campoComSugestoesDaAdministracao("campo-descricao", "campo-local-do-recibo",
        "Correspondente a (local da limpeza)",
        "Ex.: ALOJAMENTO ADMINISTRATIVO", "locaisDaLimpeza") +
      camposDosItensDoServico("do-recibo") +
    "</div>" +
    '<button class="botao-registrar botao-registrar-no-fim" onclick="registrarRecibo()">Registrar recibo</button>' +
  "</div>" +
  "<p>Registrar o recibo já lança a saída no Caixa da obra. Selecione " +
  "recibos na tabela para gerar o documento para assinar.</p>" +
  desenharTabelaDeRecibos();
}

// Digitar a cidade procura a obra dela, sem apagar obra manual
function aoDigitarCidadeDoRecibo() {
  var campo = document.getElementById("campo-cidade-do-recibo");
  if (campo && campo.dataset &&
      campo.dataset.preenchidoPeloProcx != campo.value.trim()) {
    campo.dataset.preenchidoPeloProcx = "";
  }
  preencherObraPelaCidade("campo-cidade-do-recibo", "campo-obra-do-recibo");
}

// Mostra os campos de limpeza só no recibo de limpeza
function alternarCamposDoReciboDeLimpeza() {
  var tipo = document.getElementById("campo-tipo-do-recibo");
  var campos = document.getElementById("campos-do-recibo-de-limpeza");
  if (tipo && campos) {
    campos.classList.toggle("escondido",
      codigoDoTipoDeRecibo(tipo.value.trim()) != "limpeza");
  }
}

function registrarRecibo() {
  var recebedor = textoDoCampoDaSeguranca("campo-recebedor-do-recibo");
  var valor = numeroDoCampoDaAdministracao("campo-valor-do-recibo");
  if (!recebedor) { alert("Informe quem recebe o pagamento."); return; }
  if (!valor) { alert("Informe o valor do recibo."); return; }
  var pagador = textoDoCampoDaSeguranca("campo-pagador-do-recibo");
  salvarNomeDaEmpresa(pagador);
  var nomeDoTipo = document.getElementById("campo-tipo-do-recibo").value.trim();
  if (!nomeDoTipo) { alert("Informe o tipo de recibo."); return; }
  if (!tipoDeReciboCadastrado(nomeDoTipo)) {
    var tipos = carregarTiposDeRecibo();
    tipos.push(nomeDoTipo);
    salvarTiposDeRecibo(tipos);
  }
  var tipoDoRecibo = codigoDoTipoDeRecibo(nomeDoTipo);
  var data = document.getElementById("campo-data-do-recibo").value || dataDeHoje();
  var documento = textoDoCampoDaSeguranca("campo-documento-do-recibo") ||
    buscarDocumentoPeloNome(recebedor);
  if (tipoDoRecibo == "limpeza") {
    var local = textoDoCampoDaSeguranca("campo-local-do-recibo");
    if (!local) { alert("Informe o local da limpeza."); return; }
    var itensDoServico = lerItensDoServicoDoFormulario("do-recibo");
    // Recibo de limpeza nasce junto com o registro no controle
    var limpeza = {
      identificadorDaLimpeza: novoIdentificadorDaLimpeza(),
      data: data, local: local, nome: recebedor, documento: documento,
      valor: valor,
      observacao: textoDoCampoDaSeguranca("campo-observacao-do-recibo"),
      pagador: pagador,
      cidade: textoDoCampoDaSeguranca("campo-cidade-do-recibo"),
      obra: textoDoCampoDaSeguranca("campo-obra-do-recibo"),
      itensDoServico: itensDoServico,
      numeroDoRecibo: "",
      lancarSaidaNoCaixa: true,
      dataEHora: new Date().toISOString()
    };
    var limpezas = carregarRegistrosDaAdministracao("limpezasRegistradas");
    limpezas.push(limpeza);
    salvarRegistrosDaAdministracao("limpezasRegistradas", limpezas);
    garantirReciboDaLimpeza(limpeza);
    preencherDocumentosEmBranco(recebedor, documento);
    mostrarMesDaLimpezaNoFiltro(data);
    desenharTela();
    return;
  }
  var recibo = {
    numeroDoRecibo: proximoNumeroDoRecibo(),
    tipoDoRecibo: tipoDoRecibo,
    recebedor: recebedor,
    documento: documento,
    valor: valor,
    referenteA: textoDoCampoDaSeguranca("campo-referente-do-recibo"),
    local: "",
    itensDoServico: [],
    observacao: textoDoCampoDaSeguranca("campo-observacao-do-recibo"),
    formaDePagamento: document.getElementById("campo-forma-do-recibo").value,
    pagador: pagador,
    cidade: textoDoCampoDaSeguranca("campo-cidade-do-recibo"),
    data: data,
    obra: textoDoCampoDaSeguranca("campo-obra-do-recibo"),
    dataEHora: new Date().toISOString()
  };
  var recibos = carregarRegistrosDaAdministracao("recibosEmitidos");
  recibos.push(recibo);
  salvarRegistrosDaAdministracao("recibosEmitidos", recibos);
  preencherDocumentosEmBranco(recebedor, documento);
  lancarReciboNoCaixa(recibo);
  desenharTela();
}

// Editar recibo acerta também a limpeza e a saída no caixa
function editarRecibo(campoEditado) {
  editarRegistroDaSeguranca(campoEditado, "recibosEmitidos");
  var recibos = carregarRegistrosDaAdministracao("recibosEmitidos");
  var recibo = recibos[parseInt(campoEditado.dataset.posicao)];
  if (!recibo) return;
  if (campoEditado.dataset.campo == "itensDoServicoTexto") {
    recibo.itensDoServico = itensDoServicoAPartirDoTexto(recibo.itensDoServicoTexto);
    delete recibo.itensDoServicoTexto;
    salvarRegistrosDaAdministracao("recibosEmitidos", recibos);
  }
  if (campoEditado.dataset.campo == "recebedor" && !recibo.documento) {
    recibo.documento = buscarDocumentoPeloNome(recibo.recebedor);
    salvarRegistrosDaAdministracao("recibosEmitidos", recibos);
  }
  preencherDocumentosEmBranco(recibo.recebedor, recibo.documento);
  sincronizarLimpezaDoRecibo(recibo);
  lancarReciboNoCaixa(recibo);
  desenharTela();
}

// Apagar recibo remove a saída do caixa; a limpeza fica no controle
function apagarRecibosSelecionados() {
  var selecionados = Array.from(
    document.querySelectorAll(".recibo-selecionado:checked"))
    .map(function (caixa) { return parseInt(caixa.value); });
  if (selecionados.length == 0) {
    alert("Selecione pelo menos uma linha para apagar.");
    return;
  }
  if (!confirm(selecionados.length == 1
      ? "Apagar um recibo? A saída dele sai do caixa também. Se for de limpeza, a limpeza fica no controle, sem recibo e sem lançamento."
      : "Apagar " + selecionados.length +
        " recibos? As saídas deles saem do caixa também. Limpezas deles ficam no controle, sem recibo e sem lançamento.")) return;
  var recibos = carregarRegistrosDaAdministracao("recibosEmitidos");
  var apagados = selecionados.map(function (posicao) {
    return recibos[posicao];
  }).filter(function (recibo) { return recibo; });
  var origens = apagados.map(function (recibo) {
    return "Recibo nº " + recibo.numeroDoRecibo;
  });
  salvarRegistrosDaAdministracao("recibosEmitidos",
    recibos.filter(function (recibo, posicao) {
      return selecionados.indexOf(posicao) == -1;
    }));
  var limpezas = carregarRegistrosDaAdministracao("limpezasRegistradas");
  var mudouLimpeza = false;
  limpezas.forEach(function (limpeza) {
    var eraDesteRecibo = apagados.some(function (recibo) {
      return recibo.identificadorDaLimpeza &&
        recibo.identificadorDaLimpeza == limpeza.identificadorDaLimpeza;
    });
    if (eraDesteRecibo) {
      limpeza.numeroDoRecibo = "";
      limpeza.lancarSaidaNoCaixa = false;
      mudouLimpeza = true;
      origens.push("Limpeza " + limpeza.identificadorDaLimpeza);
    }
  });
  if (mudouLimpeza) {
    salvarRegistrosDaAdministracao("limpezasRegistradas", limpezas);
  }
  salvarRegistrosDaAdministracao("lancamentosDoCaixa",
    carregarRegistrosDaAdministracao("lancamentosDoCaixa")
      .filter(function (lancamento) {
        return origens.indexOf(lancamento.origem) == -1;
      }));
  desenharTela();
}

function desenharTabelaDeRecibos() {
  var editar = "editarRecibo(this)";
  return desenharTabelaDaSeguranca({
    tabela: "recibos",
    titulo: "Recibos emitidos",
    registros: carregarRegistrosDaAdministracao("recibosEmitidos"),
    colunas: colunasDosRecibos(),
    classeDeSelecao: "recibo-selecionado",
    idDoBotaoGerar: "botao-gerar-recibo",
    rotuloDoBotaoGerar: "Gerar recibo",
    aoGerar: "gerarRecibosSelecionados()",
    aoApagar: "apagarRecibosSelecionados()",
    aoGerarPlanilhaEmBranco: "gerarReciboEmBranco()",
    mensagemVazia: "Nenhum recibo emitido ainda.",
    celulas: function (recibo, posicao) {
      return celulaDeNumeroDaSeguranca(recibo, posicao, "numeroDoRecibo", editar, true) +
        celulaDeDataDaSeguranca(recibo, posicao, "data", editar) +
        '<td><input value="' + escaparTexto(nomeDoTipoDeRecibo(recibo)).replace(/"/g, "&quot;") + '" disabled></td>' +
        celulaDeTextoDaSeguranca(recibo, posicao, "recebedor", editar) +
        celulaDeTextoDaSeguranca(recibo, posicao, "documento", editar) +
        celulaDeTextoDaSeguranca(recibo, posicao, "referenteA", editar) +
        celulaDeDinheiroDaAdministracao(recibo, posicao, "valor", editar) +
        celulaDeSelecaoDaSeguranca(recibo, posicao, "formaDePagamento",
          ["Dinheiro", "Pix", "Transferência", "Cheque", "Cartão"], editar) +
        celulaDeTextoDaSeguranca(recibo, posicao, "pagador", editar) +
        celulaDeTextoDaSeguranca(recibo, posicao, "cidade", editar) +
        celulaDeTextoDaSeguranca(recibo, posicao, "obra", editar) +
        celulaDeTextoDaSeguranca(recibo, posicao, "observacao", editar);
    }
  });
}

// Data do recibo por extenso, para a linha da cidade
function dataDoReciboPorExtenso(recibo) {
  var data = new Date(String(recibo.data || dataDeHoje()).slice(0, 10) + "T12:00:00");
  if (isNaN(data)) data = new Date();
  return data.toLocaleDateString("pt-BR",
    { day: "numeric", month: "long", year: "numeric" });
}

// Assinatura do recibo, com nome e CPF/CNPJ embaixo da linha
function assinaturaDoRecibo(recibo) {
  return '<div class="assinatura-do-recibo">' +
    '<div class="linha-da-assinatura-do-recibo">Assinatura</div>' +
    '<p><b>NOME:</b><span class="valor-da-assinatura-do-recibo">' +
    escaparTexto(recibo.recebedor || "") +
    '</span></p><p><b>CPF/CNPJ:</b>' +
    '<span class="valor-da-assinatura-do-recibo">' +
    escaparTexto(recibo.documento || "") +
    "</span></p></div>";
}

// Linha pontilhada para preencher à mão no recibo em branco
function linhaPontilhadaDoRecibo(tamanho) {
  return '<span class="linha-pontilhada-do-recibo linha-pontilhada-' +
    tamanho + '"></span>';
}

// Bloco do texto em branco: só linhas pontilhadas para escrever
function espacosPontilhadosDoRecibo() {
  var linhas = "";
  for (var linha = 0; linha < 4; linha++) {
    linhas += '<p class="linha-pontilhada-inteira-do-recibo"></p>';
  }
  return '<div class="espacos-pontilhados-do-recibo">' + linhas + "</div>";
}

// Cidade e data em branco: uma linha pontilhada inteira
function cidadeEDataPontilhadasDoRecibo() {
  return '<p class="cidade-e-data-do-recibo">' +
    '<span class="linha-pontilhada-inteira-do-recibo"></span></p>';
}

// Valor do recibo: em branco, só o símbolo e espaço para escrever
function valorDoReciboParaImpressao(recibo) {
  if (recibo.emBranco) {
    return escaparTexto(simboloDaMoeda()) + " " +
      linhaPontilhadaDoRecibo("media");
  }
  return formatarDinheiro(Number(recibo.valor) || 0);
}

// Documento do recibo de limpeza, igual ao modelo da planilha
function documentoDoReciboDeLimpeza(recibo) {
  var itens = recibo.emBranco
    ? itensDoServicoPadrao()
    : normalizarItensDoServico(recibo.itensDoServico);
  return '<div class="documento-do-recibo documento-do-recibo-de-limpeza' +
    (recibo.emBranco ? " recibo-em-branco" : "") + '">' +
    '<div class="cabecalho-do-recibo"><h1>RECIBO' +
    (recibo.numeroDoRecibo ? " Nº " + Number(recibo.numeroDoRecibo) : "") +
    '</h1><div class="valor-do-recibo"><small>VALOR</small><b>' +
    valorDoReciboParaImpressao(recibo) + "</b></div></div>" +
    (recibo.emBranco
      ? espacosPontilhadosDoRecibo()
      : '<p class="texto-do-recibo">Recebi(emos) de <b>' +
        escaparTexto(recibo.pagador || "____________________") +
        "</b> a importância de <b>" +
        formatarDinheiro(Number(recibo.valor) || 0) + " (" +
        linhaPontilhadaDoRecibo("longa") + ")</b></p>" +
        '<p class="texto-do-recibo">correspondente a <b>' +
        escaparTexto(recibo.local || recibo.referenteA || "____________________") +
        "</b></p>") +
    (itens.length
      ? '<h2 class="titulo-da-descricao-do-servico">DESCRIÇÃO DO SERVIÇO</h2>' +
        '<ul class="itens-do-servico-impressos">' +
        itens.map(function (item) {
          return "<li>" + (item.marcado ? "☑" : "☐") + " " +
            escaparTexto(item.descricao) + "</li>";
        }).join("") + "</ul>"
      : "") +
    (recibo.observacao
      ? '<p class="texto-do-recibo">Observação: ' +
        escaparTexto(recibo.observacao) + "</p>" : "") +
    (recibo.emBranco
      ? cidadeEDataPontilhadasDoRecibo()
      : '<p class="texto-do-recibo">E para clareza firmo(amos) o presente.</p>' +
        '<p class="cidade-e-data-do-recibo">' +
        escaparTexto(recibo.cidade || "____________________") + ", " +
        escaparTexto(dataDoReciboPorExtenso(recibo)) + ".</p>") +
    assinaturaDoRecibo(recibo) + "</div>";
}

// Documento do recibo para imprimir e assinar
function documentoDoRecibo(recibo) {
  if (recibo.tipoDoRecibo == "limpeza" || recibo.identificadorDaLimpeza) {
    return documentoDoReciboDeLimpeza(recibo);
  }
  return '<div class="documento-do-recibo' +
    (recibo.emBranco ? " recibo-em-branco" : "") + '">' +
    '<div class="cabecalho-do-recibo"><h1>RECIBO Nº ' +
    (Number(recibo.numeroDoRecibo) || "") +
    '</h1><div class="valor-do-recibo"><small>VALOR</small><b>' +
    valorDoReciboParaImpressao(recibo) + "</b></div></div>" +
    (recibo.emBranco
      ? espacosPontilhadosDoRecibo()
      : '<p class="texto-do-recibo">Recebi(emos) de <b>' +
        escaparTexto(recibo.pagador || "____________________") +
        "</b> a importância de <b>" +
        formatarDinheiro(Number(recibo.valor) || 0) + " (" +
        linhaPontilhadaDoRecibo("longa") + ")</b>" +
        (recibo.referenteA
          ? ", correspondente a " + escaparTexto(recibo.referenteA) : "") +
        ", paga em " + escaparTexto((recibo.formaDePagamento || "dinheiro").toLowerCase()) +
        (recibo.obra ? ", na obra " + escaparTexto(recibo.obra) : "") + ".</p>") +
    (recibo.emBranco
      ? cidadeEDataPontilhadasDoRecibo()
      : '<p class="texto-do-recibo">E para clareza firmo(amos) o presente.</p>' +
        '<p class="cidade-e-data-do-recibo">' +
        (recibo.cidade ? escaparTexto(recibo.cidade) + ", " : "") +
        escaparTexto(dataDoReciboPorExtenso(recibo)) + ".</p>") +
    assinaturaDoRecibo(recibo) + "</div>";
}

function gerarRecibosSelecionados() {
  var selecionados = selecionadosDaSeguranca("recibo-selecionado", "recibosEmitidos");
  if (selecionados.length == 0) return;
  imprimirFolhasDaSeguranca("Recibo",
    selecionados.map(documentoDoRecibo), "impressao-de-recibo");
}

// Recibos em branco para preencher à mão: geral e de limpeza
function gerarReciboEmBranco() {
  imprimirFolhasDaSeguranca("Recibo em branco", [
    documentoDoRecibo({ numeroDoRecibo: "", tipoDoRecibo: "geral",
      emBranco: true, recebedor: "", documento: "", valor: "",
      referenteA: "", formaDePagamento: "", pagador: "",
      cidade: "", data: dataDeHoje(), obra: "" }),
    documentoDoReciboDeLimpeza({ numeroDoRecibo: "", tipoDoRecibo: "limpeza",
      emBranco: true, recebedor: "", documento: "", valor: "", local: "",
      itensDoServico: itensDoServicoPadrao().map(function (item) {
        return { descricao: item.descricao, marcado: false };
      }),
      observacao: "", pagador: "", cidade: "", data: dataDeHoje() })
  ], "impressao-de-recibo");
}

// ===== Controle de limpeza: alojamentos, recibo e caixa juntos =====

// Itens da descrição do serviço, iguais aos do modelo da planilha
function itensDoServicoPadrao() {
  return [
    { descricao: "Limpeza dos cômodos", marcado: false },
    { descricao: "Limpeza da louça", marcado: false },
    { descricao: "Esvaziar lixeiras", marcado: false }
  ];
}

// Itens guardados sempre no mesmo formato: descrição e marcado
function normalizarItensDoServico(itens) {
  var lista = Array.isArray(itens) ? itens : [];
  return lista.map(function (item) {
    if (typeof item == "string") return { descricao: item, marcado: true };
    return { descricao: String(item.descricao || "").trim(),
      marcado: item.marcado === true };
  }).filter(function (item) { return item.descricao; });
}

// Itens marcados em texto, separados por ponto e vírgula
function textoDosItensMarcados(itens) {
  return normalizarItensDoServico(itens)
    .filter(function (item) { return item.marcado; })
    .map(function (item) { return item.descricao; }).join("; ");
}

// Texto da tabela vira itens marcados, um por ponto e vírgula
function itensDoServicoAPartirDoTexto(texto) {
  var descricoes = String(texto || "").split(";")
    .map(function (descricao) { return descricao.trim(); })
    .filter(function (descricao) { return descricao; });
  if (descricoes.length == 0) return [];
  return descricoes.map(function (descricao) {
    return { descricao: descricao, marcado: true };
  });
}

// Caixinhas dos itens do serviço, com outros editáveis no fim
function camposDosItensDoServico(sufixoDoFormulario) {
  var itens = itensDoServicoPadrao().map(function (item) {
    return '<label class="item-do-servico"><input type="checkbox" class="item-do-servico-' +
      sufixoDoFormulario + '" value="' +
      escaparTexto(item.descricao).replace(/"/g, "&quot;") + '">' +
      escaparTexto(item.descricao) + "</label>";
  }).join("");
  return '<fieldset class="itens-do-servico"><legend>Descrição do serviço</legend>' +
    '<div class="grade-dos-itens-do-servico">' + itens +
    '<label class="outro-item-do-servico">Outro serviço' +
    '<input class="outro-item-' + sufixoDoFormulario +
    '" placeholder="Outro serviço feito"></label>' +
    '<label class="outro-item-do-servico">Outro serviço' +
    '<input class="outro-item-' + sufixoDoFormulario +
    '" placeholder="Outro serviço feito"></label>' +
    "</div></fieldset>";
}

// Lê as caixinhas e os outros serviços digitados no formulário
function lerItensDoServicoDoFormulario(sufixoDoFormulario) {
  var itens = Array.from(document.querySelectorAll(
    ".item-do-servico-" + sufixoDoFormulario)).map(function (caixinha) {
      return { descricao: caixinha.value, marcado: caixinha.checked };
    });
  document.querySelectorAll(".outro-item-" + sufixoDoFormulario)
    .forEach(function (campo) {
      var descricao = campo.value.trim();
      if (descricao) itens.push({ descricao: descricao, marcado: true });
    });
  return itens.filter(function (item) { return item.marcado; });
}

// Identificador único da limpeza, ligando recibo e caixa a ela
function novoIdentificadorDaLimpeza() {
  var existentes = carregarRegistrosDaAdministracao("limpezasRegistradas")
    .map(function (limpeza) { return limpeza.identificadorDaLimpeza; });
  var identificador = "";
  do {
    identificador = "limpeza-" + Date.now().toString(36) + "-" +
      Math.floor(Math.random() * 1000000).toString(36);
  } while (existentes.indexOf(identificador) != -1);
  return identificador;
}

// Pessoas já registradas com nome e CPF, o último lançamento vale
function pessoasConhecidasDaLimpeza() {
  var pessoas = [];
  function juntar(nome, documento) {
    nome = String(nome || "").trim();
    documento = String(documento || "").trim();
    if (!nome) return;
    var existente = pessoas.filter(function (pessoa) {
      return normalizarTextoDoColaborador(pessoa.nome) ==
        normalizarTextoDoColaborador(nome);
    })[0];
    if (existente) {
      existente.nome = nome;
      if (documento) existente.documento = documento;
    } else {
      pessoas.push({ nome: nome, documento: documento });
    }
  }
  carregarRegistrosDaAdministracao("limpezasRegistradas").forEach(function (limpeza) {
    juntar(limpeza.nome, limpeza.documento);
  });
  carregarRegistrosDaAdministracao("recibosEmitidos").forEach(function (recibo) {
    juntar(recibo.recebedor, recibo.documento);
  });
  colaboradoresConhecidosDaSeguranca().forEach(function (conhecido) {
    juntar(conhecido.colaborador, "");
  });
  return pessoas;
}

// PROCX do nome: CPF da última vez que a pessoa apareceu
function buscarDocumentoPeloNome(nome) {
  var procurado = normalizarTextoDoColaborador(nome);
  if (!procurado) return "";
  var pessoa = pessoasConhecidasDaLimpeza().filter(function (conhecida) {
    return normalizarTextoDoColaborador(conhecida.nome) == procurado;
  })[0];
  return pessoa ? pessoa.documento : "";
}

// PROCX inverso: nome da pessoa dona desse CPF
function buscarNomePeloDocumento(documento) {
  var procurado = String(documento || "").replace(/\D/g, "");
  if (!procurado) return "";
  var pessoa = pessoasConhecidasDaLimpeza().filter(function (conhecida) {
    return String(conhecida.documento || "").replace(/\D/g, "") == procurado;
  })[0];
  return pessoa ? pessoa.nome : "";
}

// Nome conhecido preenche o CPF, sem apagar o que foi digitado
function preencherDocumentoPeloNome(idDoNome, idDoDocumento) {
  var campoDoNome = document.getElementById(idDoNome);
  var campoDoDocumento = document.getElementById(idDoDocumento);
  if (!campoDoNome || !campoDoDocumento) return;
  var documento = buscarDocumentoPeloNome(campoDoNome.value);
  if (documento) campoDoDocumento.value = documento;
}

// CPF conhecido preenche o nome, sem apagar o que foi digitado
function preencherNomePeloDocumento(idDoNome, idDoDocumento) {
  var campoDoNome = document.getElementById(idDoNome);
  var campoDoDocumento = document.getElementById(idDoDocumento);
  if (!campoDoNome || !campoDoDocumento) return;
  var nome = buscarNomePeloDocumento(campoDoDocumento.value);
  if (nome) campoDoNome.value = nome;
}

// CPF novo preenche as linhas anteriores da pessoa em branco
function preencherDocumentosEmBranco(nome, documento) {
  if (!nome || !documento) return;
  var procurado = normalizarTextoDoColaborador(nome);
  [["limpezasRegistradas", "nome"], ["recibosEmitidos", "recebedor"]]
    .forEach(function (fonte) {
      var registros = carregarRegistrosDaAdministracao(fonte[0]);
      var mudou = false;
      registros.forEach(function (registro) {
        if (!String(registro.documento || "").trim() &&
            normalizarTextoDoColaborador(registro[fonte[1]]) == procurado) {
          registro.documento = documento;
          mudou = true;
        }
      });
      if (mudou) salvarRegistrosDaAdministracao(fonte[0], registros);
    });
}

// Última cidade usada num recibo ou limpeza, para reaproveitar
function ultimaCidadeDoRecibo() {
  var cidades = carregarRegistrosDaAdministracao("limpezasRegistradas")
    .concat(carregarRegistrosDaAdministracao("recibosEmitidos"))
    .map(function (registro) { return String(registro.cidade || "").trim(); })
    .filter(function (cidade) { return cidade; });
  return cidades.length ? cidades[cidades.length - 1] : "";
}

// Mês do filtro da limpeza: começa no mês atual, zero é todos
function mesSelecionadoDaLimpeza() {
  return estado.mesDaLimpeza === null
    ? new Date().getMonth() + 1 : estado.mesDaLimpeza;
}

// Ano do filtro da limpeza: começa no ano atual, zero é todos
function anoSelecionadoDaLimpeza() {
  return estado.anoDaLimpeza === null
    ? new Date().getFullYear() : estado.anoDaLimpeza;
}

// A limpeza passa no filtro de mês e ano escolhido na tela
function limpezaPassaNoFiltroDeMesEAno(limpeza) {
  var data = String(limpeza.data || "").slice(0, 10);
  var mes = mesSelecionadoDaLimpeza();
  var ano = anoSelecionadoDaLimpeza();
  if (mes && parseInt(data.slice(5, 7)) != mes) return false;
  if (ano && parseInt(data.slice(0, 4)) != ano) return false;
  return true;
}

// Registro novo abre o filtro já no mês dele, para aparecer na tabela
function mostrarMesDaLimpezaNoFiltro(data) {
  estado.mesDaLimpeza = parseInt(String(data || "").slice(5, 7)) || 0;
  estado.anoDaLimpeza = parseInt(String(data || "").slice(0, 4)) || 0;
}

// Seletores próprios de mês e ano, com a opção de todos
function seletoresDeMesEAnoDaLimpeza() {
  var nomesDosMeses = ["janeiro", "fevereiro", "março", "abril", "maio",
    "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  var mesEscolhido = mesSelecionadoDaLimpeza();
  var anoEscolhido = anoSelecionadoDaLimpeza();
  var opcoesDosMeses = '<option value="0"' +
    (mesEscolhido == 0 ? " selected" : "") + ">Todos os meses</option>" +
    nomesDosMeses.map(function (nomeDoMes, posicao) {
      var numeroDoMes = posicao + 1;
      return '<option value="' + numeroDoMes + '"' +
        (numeroDoMes == mesEscolhido ? " selected" : "") + ">" +
        nomeDoMes + "</option>";
    }).join("");
  var anos = {};
  var anoAtual = new Date().getFullYear();
  for (var ano = anoAtual - 5; ano <= anoAtual + 5; ano++) anos[ano] = true;
  carregarRegistrosDaAdministracao("limpezasRegistradas").forEach(function (limpeza) {
    var anoDaLimpeza = parseInt(String(limpeza.data || "").slice(0, 4));
    if (anoDaLimpeza) anos[anoDaLimpeza] = true;
  });
  if (anoEscolhido) anos[anoEscolhido] = true;
  var opcoesDosAnos = '<option value="0"' +
    (anoEscolhido == 0 ? " selected" : "") + ">Todos os anos</option>" +
    Object.keys(anos).sort().map(function (ano) {
      return '<option value="' + ano + '"' +
        (Number(ano) == anoEscolhido ? " selected" : "") + ">" + ano + "</option>";
    }).join("");
  return '<div class="filtros-da-limpeza">' +
    '<label>Mês<select id="campo-mes-da-limpeza" onchange="trocarMesEAnoDaLimpeza()">' +
    opcoesDosMeses + "</select></label>" +
    '<label>Ano<select id="campo-ano-da-limpeza" onchange="trocarMesEAnoDaLimpeza()">' +
    opcoesDosAnos + "</select></label></div>";
}

// Troca o período do controle juntando mês e ano escolhidos
function trocarMesEAnoDaLimpeza() {
  estado.mesDaLimpeza =
    parseInt(document.getElementById("campo-mes-da-limpeza").value) || 0;
  estado.anoDaLimpeza =
    parseInt(document.getElementById("campo-ano-da-limpeza").value) || 0;
  desenharTela();
}

// Nome do período escolhido, para os cartões e o dashboard
function rotuloDoPeriodoDaLimpeza() {
  var nomesDosMeses = ["janeiro", "fevereiro", "março", "abril", "maio",
    "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  var mes = mesSelecionadoDaLimpeza();
  var ano = anoSelecionadoDaLimpeza();
  if (mes && ano) return nomesDosMeses[mes - 1] + " de " + ano;
  if (mes) return nomesDosMeses[mes - 1] + " de todos os anos";
  if (ano) return "ano de " + ano;
  return "todos os períodos";
}

// Limpezas do período escolhido nos seletores de mês e ano
function limpezasDoPeriodoSelecionado() {
  return carregarRegistrosDaAdministracao("limpezasRegistradas")
    .filter(limpezaPassaNoFiltroDeMesEAno);
}

// Soma dos valores de uma lista de limpezas
function totalDasLimpezas(limpezas) {
  return limpezas.reduce(function (total, limpeza) {
    return total + (Number(limpeza.valor) || 0);
  }, 0);
}

function colunasDasLimpezas() {
  return [
    colunaDeDataDaSeguranca("data", "Data"),
    colunaDeTextoDaSeguranca("local", "Local"),
    colunaDeTextoDaSeguranca("nome", "Nome"),
    colunaDeTextoDaSeguranca("documento", "CPF"),
    colunaDeDinheiroDaAdministracao("valor", "Valor"),
    colunaDeTextoDaSeguranca("observacao", "Observação"),
    { campo: "numeroDoRecibo", nome: "Recibo",
      valorDoFiltro: function (linha) {
        return linha.registro.numeroDoRecibo
          ? "Nº " + linha.registro.numeroDoRecibo : "Sem recibo";
      },
      valorDaOrdenacao: function (linha) {
        return Number(linha.registro.numeroDoRecibo) || 0;
      } },
    { campo: "lancarSaidaNoCaixaTexto", nome: "Saída no caixa",
      valorDoFiltro: function (linha) {
        return linha.registro.lancarSaidaNoCaixa ? "Lançada" : "Não lançada";
      },
      valorDaOrdenacao: function (linha) {
        return linha.registro.lancarSaidaNoCaixa ? "Lançada" : "Não lançada";
      } },
    { campo: "itensDoServicoTexto", nome: "Itens do serviço",
      valorDoFiltro: function (linha) {
        return textoDosItensMarcados(linha.registro.itensDoServico);
      },
      valorDaOrdenacao: function (linha) {
        return textoDosItensMarcados(linha.registro.itensDoServico);
      } },
    colunaDeTextoDaSeguranca("pagador", "Pagador"),
    colunaDeTextoDaSeguranca("cidade", "Cidade")
  ];
}

// Recibo da limpeza já existe? Devolve ele; senão cria e liga os dois
function garantirReciboDaLimpeza(limpeza) {
  var recibos = carregarRegistrosDaAdministracao("recibosEmitidos");
  var recibo = recibos.filter(function (existente) {
    return existente.identificadorDaLimpeza == limpeza.identificadorDaLimpeza;
  })[0];
  if (!recibo) {
    recibo = {
      numeroDoRecibo: proximoNumeroDoRecibo(),
      tipoDoRecibo: "limpeza",
      identificadorDaLimpeza: limpeza.identificadorDaLimpeza,
      recebedor: limpeza.nome,
      documento: limpeza.documento || "",
      valor: Number(limpeza.valor) || 0,
      referenteA: "Limpeza — " + limpeza.local,
      local: limpeza.local,
      itensDoServico: normalizarItensDoServico(limpeza.itensDoServico),
      observacao: limpeza.observacao || "",
      formaDePagamento: limpeza.formaDePagamento || "Dinheiro",
      pagador: limpeza.pagador || "",
      cidade: limpeza.cidade || "",
      data: limpeza.data,
      obra: limpeza.obra || "",
      dataEHora: limpeza.dataEHora || new Date().toISOString()
    };
    recibos.push(recibo);
    salvarRegistrosDaAdministracao("recibosEmitidos", recibos);
  } else {
    sincronizarReciboDaLimpeza(limpeza);
    recibo = carregarRegistrosDaAdministracao("recibosEmitidos")
      .filter(function (existente) {
        return existente.identificadorDaLimpeza == limpeza.identificadorDaLimpeza;
      })[0];
  }
  var limpezas = carregarRegistrosDaAdministracao("limpezasRegistradas");
  limpezas.forEach(function (registrada) {
    if (registrada.identificadorDaLimpeza == limpeza.identificadorDaLimpeza) {
      registrada.numeroDoRecibo = recibo.numeroDoRecibo;
      limpeza.numeroDoRecibo = recibo.numeroDoRecibo;
    }
  });
  salvarRegistrosDaAdministracao("limpezasRegistradas", limpezas);
  reconciliarCaixaDaLimpeza(limpeza);
  return recibo;
}

// Editar a limpeza acerta o recibo dela, sem criar outro
function sincronizarReciboDaLimpeza(limpeza) {
  var recibos = carregarRegistrosDaAdministracao("recibosEmitidos");
  var recibo = recibos.filter(function (existente) {
    return existente.identificadorDaLimpeza == limpeza.identificadorDaLimpeza;
  })[0];
  if (!recibo) return null;
  recibo.tipoDoRecibo = "limpeza";
  recibo.recebedor = limpeza.nome;
  recibo.documento = limpeza.documento || "";
  recibo.valor = Number(limpeza.valor) || 0;
  recibo.local = limpeza.local;
  recibo.referenteA = "Limpeza — " + limpeza.local;
  recibo.itensDoServico = normalizarItensDoServico(limpeza.itensDoServico);
  recibo.observacao = limpeza.observacao || "";
  recibo.pagador = limpeza.pagador || "";
  recibo.cidade = limpeza.cidade || "";
  recibo.data = limpeza.data;
  if (limpeza.obra) recibo.obra = limpeza.obra;
  salvarRegistrosDaAdministracao("recibosEmitidos", recibos);
  return recibo;
}

// Editar o recibo de limpeza acerta o registro no controle
function sincronizarLimpezaDoRecibo(recibo) {
  if (!recibo.identificadorDaLimpeza) return null;
  var limpezas = carregarRegistrosDaAdministracao("limpezasRegistradas");
  var limpeza = limpezas.filter(function (registrada) {
    return registrada.identificadorDaLimpeza == recibo.identificadorDaLimpeza;
  })[0];
  if (!limpeza) return null;
  limpeza.nome = recibo.recebedor;
  limpeza.documento = recibo.documento || "";
  limpeza.valor = Number(recibo.valor) || 0;
  if (recibo.local) limpeza.local = recibo.local;
  limpeza.itensDoServico = normalizarItensDoServico(recibo.itensDoServico);
  limpeza.observacao = recibo.observacao || "";
  limpeza.pagador = recibo.pagador || "";
  limpeza.cidade = recibo.cidade || "";
  limpeza.data = recibo.data;
  limpeza.obra = recibo.obra || "";
  limpeza.formaDePagamento = recibo.formaDePagamento || "Dinheiro";
  limpeza.numeroDoRecibo = recibo.numeroDoRecibo;
  salvarRegistrosDaAdministracao("limpezasRegistradas", limpezas);
  return limpeza;
}

// Uma saída só no caixa por limpeza, pelo recibo ou direto dela
function reconciliarCaixaDaLimpeza(limpeza) {
  var origensVinculadas = ["Limpeza " + limpeza.identificadorDaLimpeza];
  if (limpeza.numeroDoRecibo) {
    origensVinculadas.push("Recibo nº " + limpeza.numeroDoRecibo);
  }
  var lancamentos = carregarRegistrosDaAdministracao("lancamentosDoCaixa");
  var vinculados = lancamentos.filter(function (lancamento) {
    return origensVinculadas.indexOf(lancamento.origem) != -1;
  });
  if (!limpeza.lancarSaidaNoCaixa) {
    if (vinculados.length) {
      salvarRegistrosDaAdministracao("lancamentosDoCaixa",
        lancamentos.filter(function (lancamento) {
          return origensVinculadas.indexOf(lancamento.origem) == -1;
        }));
    }
    return true;
  }
  var dados = {
    tipo: "Saída",
    descricao: limpeza.numeroDoRecibo
      ? "Recibo nº " + limpeza.numeroDoRecibo + " — " + limpeza.nome +
        " (limpeza: " + limpeza.local + ")"
      : "Limpeza — " + limpeza.local + " — " + limpeza.nome,
    notaFiscal: "",
    valor: Number(limpeza.valor) || 0,
    data: limpeza.data,
    obra: limpeza.obra || "",
    responsavel: limpeza.pagador || "",
    origem: limpeza.numeroDoRecibo
      ? "Recibo nº " + limpeza.numeroDoRecibo
      : "Limpeza " + limpeza.identificadorDaLimpeza,
    dataEHora: limpeza.dataEHora || new Date().toISOString()
  };
  if (vinculados.length) {
    Object.assign(vinculados[0], dados);
    var sobras = vinculados.slice(1);
    lancamentos = lancamentos.filter(function (lancamento) {
      return sobras.indexOf(lancamento) == -1;
    });
  } else {
    lancamentos.push(dados);
  }
  salvarRegistrosDaAdministracao("lancamentosDoCaixa", lancamentos);
  return true;
}

// Recibo de limpeza chamando o caixa: a limpeza decide se lança
function reconciliarCaixaDaLimpezaPorRecibo(recibo) {
  var limpeza = carregarRegistrosDaAdministracao("limpezasRegistradas")
    .filter(function (registrada) {
      return registrada.identificadorDaLimpeza == recibo.identificadorDaLimpeza;
    })[0];
  if (!limpeza) return false;
  limpeza.numeroDoRecibo = recibo.numeroDoRecibo;
  return reconciliarCaixaDaLimpeza(limpeza);
}

// Barras do dashboard: gasto por local e por pessoa no período
function desenharPainelDaLimpeza() {
  var doPeriodo = limpezasDoPeriodoSelecionado();
  if (!doPeriodo.length) {
    return '<div class="estado-vazio">Nenhuma limpeza em ' +
      escaparTexto(rotuloDoPeriodoDaLimpeza()) + " ainda.</div>";
  }
  function valorDaLimpeza(limpeza) { return Number(limpeza.valor) || 0; }
  return '<div class="grade-do-painel">' +
    cartaoDeBarrasDaAdministracao("Gasto por local",
      somarRegistrosDaAdministracao(doPeriodo, "local", valorDaLimpeza),
      "barra-de-entrada", "Nenhum local ainda.", true) +
    cartaoDeBarrasDaAdministracao("Gasto por pessoa",
      somarRegistrosDaAdministracao(doPeriodo, "nome", valorDaLimpeza),
      "barra-de-saida", "Nenhuma pessoa ainda.", true) +
    "</div>";
}

// Dashboard da limpeza em PDF, colorido como na tela
function gerarDashboardDaLimpezaEmPdf() {
  var doPeriodo = limpezasDoPeriodoSelecionado().slice().sort(function (a, b) {
    return String(b.data).localeCompare(String(a.data));
  });
  var todas = carregarRegistrosDaAdministracao("limpezasRegistradas");
  function valorDaLimpeza(limpeza) { return Number(limpeza.valor) || 0; }
  gerarDashboardDaAdministracaoEmPdf({
    titulo: "Dashboard do Controle de limpeza — " + rotuloDoPeriodoDaLimpeza(),
    ehDinheiro: true,
    cartoes: [
      { rotulo: "Total do período", valor: formatarDinheiro(totalDasLimpezas(doPeriodo)) },
      { rotulo: "Limpezas no período", valor: doPeriodo.length },
      { rotulo: "Total geral", valor: formatarDinheiro(totalDasLimpezas(todas)) }
    ],
    paineis: [
      { titulo: "Gasto por local",
        itens: somarRegistrosDaAdministracao(doPeriodo, "local", valorDaLimpeza),
        cor: "#2f9e6e" },
      { titulo: "Gasto por pessoa",
        itens: somarRegistrosDaAdministracao(doPeriodo, "nome", valorDaLimpeza),
        cor: "#d9552c" }
    ],
    tituloDaTabela: "Limpezas do período",
    cabecalhosDaTabela: ["Data", "Local", "Nome", "Valor (" + simboloDaMoeda() + ")",
      "Observação", "Recibo"],
    linhasDaTabela: doPeriodo.map(function (limpeza) {
      return "<tr><td>" + escaparTexto(formatarData(limpeza.data)) + "</td><td>" +
        escaparTexto(limpeza.local || "") + "</td><td>" +
        escaparTexto(limpeza.nome || "") + "</td><td>" +
        formatarDinheiro(Number(limpeza.valor) || 0) + "</td><td>" +
        escaparTexto(limpeza.observacao || "") + "</td><td>" +
        (limpeza.numeroDoRecibo ? "Nº " + limpeza.numeroDoRecibo : "—") +
        "</td></tr>";
    })
  });
}

function desenharTelaDeControleDeLimpeza() {
  var todas = carregarRegistrosDaAdministracao("limpezasRegistradas");
  var doPeriodo = limpezasDoPeriodoSelecionado();
  var doMesAtual = registrosDoMesDaSeguranca(todas, "data");
  var totalDoPeriodo = totalDasLimpezas(doPeriodo);
  return '<div class="cabecalho-da-tela"><h1>Controle de limpeza</h1>' +
    '<div class="acoes-do-estoque">' + desenharSeletorDeMoeda() +
    '<button class="botao-exportar" onclick="gerarDashboardDaLimpezaEmPdf()">Dashboard em PDF</button>' +
    "</div></div>" +
    desenharResumoDaSeguranca([
      { rotulo: "Total do período", valor: formatarDinheiro(totalDoPeriodo) },
      { rotulo: "Limpezas no período", valor: doPeriodo.length },
      { rotulo: "Total do mês atual", valor: formatarDinheiro(totalDasLimpezas(doMesAtual)) },
      { rotulo: "Média por limpeza", valor: formatarDinheiro(
        doPeriodo.length ? totalDoPeriodo / doPeriodo.length : 0) },
      { rotulo: "Total geral", valor: formatarDinheiro(totalDasLimpezas(todas)) }
    ]) +
    '<div id="painel-da-limpeza">' + desenharPainelDaLimpeza() + "</div>" +
    "<h2>Registrar limpeza</h2>" +
    '<div class="formulario-de-entrada formulario-da-seguranca">' +
      campoComSugestoesDaAdministracao("campo-descricao", "campo-local-da-limpeza",
        "Local", "Ex.: ALOJAMENTO ADMINISTRATIVO", "locaisDaLimpeza") +
      '<label class="campo-de-dois">Data<input id="campo-data-da-limpeza" type="date" value="' +
        dataDeHoje() + '"></label>' +
      campoComSugestoesDaAdministracao("campo-de-tres", "campo-nome-da-limpeza",
        "Nome de quem limpou", "Quem fez a limpeza", "nomesDaLimpeza",
        "preencherDocumentoPeloNome('campo-nome-da-limpeza', 'campo-documento-da-limpeza')") +
      campoComSugestoesDaAdministracao("campo-de-tres", "campo-documento-da-limpeza",
        "CPF", "CPF de quem limpou", "documentosDasPessoas",
        "preencherNomePeloDocumento('campo-nome-da-limpeza', 'campo-documento-da-limpeza')") +
      '<label class="campo-de-dois">Valor (' + simboloDaMoeda() +
        ')<input id="campo-valor-da-limpeza" type="number" min="0" step="any" placeholder="Ex.: 150,00"></label>' +
      '<label class="campo-descricao">Pagador<input id="campo-pagador-da-limpeza" placeholder="Quem paga" value="' +
        escaparTexto(nomeDaEmpresaSalvo()).replace(/"/g, "&quot;") + '"></label>' +
      campoComSugestoesDaAdministracao("campo-de-dois", "campo-cidade-da-limpeza",
        "Cidade", "Cidade da assinatura", "cidadesDoRecibo", "", ultimaCidadeDoRecibo()) +
      '<label class="campo-descricao">Observação<input id="campo-observacao-da-limpeza" placeholder="Observação da limpeza"></label>' +
      camposDosItensDoServico("da-limpeza") +
      '<label class="campo-de-tres opcao-de-registro"><input type="checkbox" id="campo-gerar-recibo-da-limpeza" checked> Gerar o recibo desta limpeza</label>' +
      '<label class="campo-de-tres opcao-de-registro"><input type="checkbox" id="campo-lancar-caixa-da-limpeza" checked> Lançar a saída no Caixa da obra</label>' +
      '<button class="botao-registrar botao-registrar-no-fim" onclick="registrarLimpeza()">Registrar limpeza</button>' +
    "</div>" +
    "<p>Com o recibo gerado, selecione a limpeza na tabela para imprimir " +
    "o recibo para assinar. A saída no caixa é uma só, mesmo com recibo.</p>" +
    seletoresDeMesEAnoDaLimpeza() +
    desenharTabelaDeLimpezas() +
    '<p class="total-do-periodo-da-limpeza">Total de ' +
    escaparTexto(rotuloDoPeriodoDaLimpeza()) + ": <b>" +
    formatarDinheiro(totalDoPeriodo) + "</b></p>";
}

function registrarLimpeza() {
  var local = textoDoCampoDaSeguranca("campo-local-da-limpeza");
  var nome = textoDoCampoDaSeguranca("campo-nome-da-limpeza");
  var valor = numeroDoCampoDaAdministracao("campo-valor-da-limpeza");
  if (!local) { alert("Informe o local da limpeza."); return; }
  if (!nome) { alert("Informe o nome de quem limpou."); return; }
  if (!valor) { alert("Informe o valor da limpeza."); return; }
  var itensDoServico = lerItensDoServicoDoFormulario("da-limpeza");
  var pagador = textoDoCampoDaSeguranca("campo-pagador-da-limpeza");
  salvarNomeDaEmpresa(pagador);
  var documento = textoDoCampoDaSeguranca("campo-documento-da-limpeza") ||
    buscarDocumentoPeloNome(nome);
  var limpeza = {
    identificadorDaLimpeza: novoIdentificadorDaLimpeza(),
    data: document.getElementById("campo-data-da-limpeza").value || dataDeHoje(),
    local: local, nome: nome, documento: documento, valor: valor,
    observacao: textoDoCampoDaSeguranca("campo-observacao-da-limpeza"),
    pagador: pagador,
    cidade: textoDoCampoDaSeguranca("campo-cidade-da-limpeza"),
    obra: "",
    itensDoServico: itensDoServico,
    numeroDoRecibo: "",
    lancarSaidaNoCaixa:
      document.getElementById("campo-lancar-caixa-da-limpeza").checked,
    dataEHora: new Date().toISOString()
  };
  var limpezas = carregarRegistrosDaAdministracao("limpezasRegistradas");
  limpezas.push(limpeza);
  salvarRegistrosDaAdministracao("limpezasRegistradas", limpezas);
  preencherDocumentosEmBranco(nome, documento);
  if (document.getElementById("campo-gerar-recibo-da-limpeza").checked) {
    garantirReciboDaLimpeza(limpeza);
  } else {
    reconciliarCaixaDaLimpeza(limpeza);
  }
  mostrarMesDaLimpezaNoFiltro(limpeza.data);
  desenharTela();
}

// Editar a limpeza acerta o recibo e a saída no caixa dela
function editarLimpeza(campoEditado) {
  editarRegistroDaSeguranca(campoEditado, "limpezasRegistradas");
  var limpezas = carregarRegistrosDaAdministracao("limpezasRegistradas");
  var limpeza = limpezas[parseInt(campoEditado.dataset.posicao)];
  if (!limpeza) return;
  if (campoEditado.dataset.campo == "itensDoServicoTexto") {
    limpeza.itensDoServico =
      itensDoServicoAPartirDoTexto(limpeza.itensDoServicoTexto);
    delete limpeza.itensDoServicoTexto;
  }
  if (campoEditado.dataset.campo == "lancarSaidaNoCaixaTexto") {
    limpeza.lancarSaidaNoCaixa = limpeza.lancarSaidaNoCaixaTexto == "Sim";
    delete limpeza.lancarSaidaNoCaixaTexto;
  }
  if (campoEditado.dataset.campo == "nome") {
    limpeza.documento = buscarDocumentoPeloNome(limpeza.nome) || limpeza.documento;
  }
  salvarRegistrosDaAdministracao("limpezasRegistradas", limpezas);
  preencherDocumentosEmBranco(limpeza.nome, limpeza.documento);
  sincronizarReciboDaLimpeza(limpeza);
  reconciliarCaixaDaLimpeza(limpeza);
  desenharTela();
}

// Apagar a limpeza apaga também o recibo e a saída dela no caixa
function apagarLimpezasSelecionadas() {
  var selecionados = Array.from(
    document.querySelectorAll(".limpeza-selecionada:checked"))
    .map(function (caixa) { return parseInt(caixa.value); });
  if (selecionados.length == 0) {
    alert("Selecione pelo menos uma linha para apagar.");
    return;
  }
  if (!confirm(selecionados.length == 1
      ? "Apagar uma limpeza? O recibo dela e a saída no caixa saem também."
      : "Apagar " + selecionados.length +
        " limpezas? Os recibos delas e as saídas no caixa saem também.")) return;
  var limpezas = carregarRegistrosDaAdministracao("limpezasRegistradas");
  var apagadas = selecionados.map(function (posicao) {
    return limpezas[posicao];
  }).filter(function (limpeza) { return limpeza; });
  var identificadores = apagadas.map(function (limpeza) {
    return limpeza.identificadorDaLimpeza;
  });
  var origens = [];
  apagadas.forEach(function (limpeza) {
    origens.push("Limpeza " + limpeza.identificadorDaLimpeza);
    if (limpeza.numeroDoRecibo) origens.push("Recibo nº " + limpeza.numeroDoRecibo);
  });
  salvarRegistrosDaAdministracao("limpezasRegistradas",
    limpezas.filter(function (limpeza, posicao) {
      return selecionados.indexOf(posicao) == -1;
    }));
  salvarRegistrosDaAdministracao("recibosEmitidos",
    carregarRegistrosDaAdministracao("recibosEmitidos")
      .filter(function (recibo) {
        return identificadores.indexOf(recibo.identificadorDaLimpeza) == -1;
      }));
  salvarRegistrosDaAdministracao("lancamentosDoCaixa",
    carregarRegistrosDaAdministracao("lancamentosDoCaixa")
      .filter(function (lancamento) {
        return origens.indexOf(lancamento.origem) == -1;
      }));
  desenharTela();
}

function desenharTabelaDeLimpezas() {
  var editar = "editarLimpeza(this)";
  var limpezas = carregarRegistrosDaAdministracao("limpezasRegistradas");
  return desenharTabelaDaSeguranca({
    tabela: "limpezas",
    titulo: "Limpezas registradas — " + rotuloDoPeriodoDaLimpeza(),
    registros: limpezas,
    linhasBase: limpezas.map(function (limpeza, posicao) {
      return { registro: limpeza, posicao: posicao };
    }).filter(function (linha) {
      return limpezaPassaNoFiltroDeMesEAno(linha.registro);
    }),
    colunas: colunasDasLimpezas(),
    classeDeSelecao: "limpeza-selecionada",
    idDoBotaoGerar: "botao-gerar-recibo-da-limpeza",
    rotuloDoBotaoGerar: "Gerar recibo de limpeza",
    aoGerar: "gerarRecibosDeLimpezaSelecionados()",
    aoApagar: "apagarLimpezasSelecionadas()",
    aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDaLimpeza()",
    mensagemVazia: "Nenhuma limpeza em " + rotuloDoPeriodoDaLimpeza() + " ainda.",
    celulas: function (limpeza, posicao) {
      var itens = { itensDoServicoTexto: textoDosItensMarcados(limpeza.itensDoServico) };
      var caixa = { lancarSaidaNoCaixaTexto: limpeza.lancarSaidaNoCaixa ? "Sim" : "Não" };
      return celulaDeDataDaSeguranca(limpeza, posicao, "data", editar) +
        celulaDeTextoDaSeguranca(limpeza, posicao, "local", editar) +
        celulaDeTextoDaSeguranca(limpeza, posicao, "nome", editar) +
        celulaDeTextoDaSeguranca(limpeza, posicao, "documento", editar) +
        celulaDeDinheiroDaAdministracao(limpeza, posicao, "valor", editar) +
        celulaDeTextoDaSeguranca(limpeza, posicao, "observacao", editar) +
        '<td><input value="' +
        (limpeza.numeroDoRecibo ? "Nº " + limpeza.numeroDoRecibo : "Sem recibo") +
        '" disabled></td>' +
        celulaDeSelecaoDaSeguranca(caixa, posicao, "lancarSaidaNoCaixaTexto",
          ["Sim", "Não"], editar) +
        celulaDeTextoDaSeguranca(itens, posicao, "itensDoServicoTexto", editar) +
        celulaDeTextoDaSeguranca(limpeza, posicao, "pagador", editar) +
        celulaDeTextoDaSeguranca(limpeza, posicao, "cidade", editar);
    }
  });
}

// Gerar recibo das limpezas marcadas, criando o que ainda não tem
function gerarRecibosDeLimpezaSelecionados() {
  var selecionados = Array.from(
    document.querySelectorAll(".limpeza-selecionada:checked"))
    .map(function (caixa) { return parseInt(caixa.value); });
  if (selecionados.length == 0) return;
  var documentos = selecionados.map(function (posicao) {
    var limpeza = carregarRegistrosDaAdministracao("limpezasRegistradas")[posicao];
    return limpeza ? documentoDoReciboDeLimpeza(garantirReciboDaLimpeza(limpeza)) : "";
  }).filter(function (documento) { return documento; });
  imprimirFolhasDaSeguranca("Recibo de limpeza", documentos, "impressao-de-recibo");
  desenharTela();
}

// Planilha em branco do controle, para preencher à mão
function gerarPlanilhaEmBrancoDaLimpeza() {
  gerarPlanilhaEmBrancoDaSeguranca("Controle de limpeza",
    ["Data", "Local", "Nome", "CPF", "Valor (" + simboloDaMoeda() + ")",
      "Observação", "Assinatura"],
    [12, 26, 24, 16, 12, 24, 20]);
}

// Editar saída vinculada no caixa acerta recibo e limpeza juntos
function editarLancamentoDoCaixa(campoEditado) {
  var posicao = parseInt(campoEditado.dataset.posicao);
  var antes = carregarRegistrosDaAdministracao("lancamentosDoCaixa")[posicao];
  editarRegistroDaSeguranca(campoEditado, "lancamentosDoCaixa");
  var depois = carregarRegistrosDaAdministracao("lancamentosDoCaixa")[posicao];
  if (!antes || !depois) return;
  var origem = String(depois.origem || "");
  var ehDeLimpeza = origem.indexOf("Limpeza ") == 0;
  var ehDeRecibo = origem.indexOf("Recibo nº ") == 0;
  if (!ehDeLimpeza && !ehDeRecibo) return;
  var campo = campoEditado.dataset.campo;
  if (["valor", "data", "tipo"].indexOf(campo) == -1) return;
  var recibos = carregarRegistrosDaAdministracao("recibosEmitidos");
  var recibo = ehDeRecibo ? recibos.filter(function (existente) {
    return "Recibo nº " + existente.numeroDoRecibo == origem;
  })[0] : null;
  var limpezas = carregarRegistrosDaAdministracao("limpezasRegistradas");
  var limpeza = limpezas.filter(function (registrada) {
    return ehDeLimpeza
      ? "Limpeza " + registrada.identificadorDaLimpeza == origem
      : recibo && registrada.identificadorDaLimpeza ==
          recibo.identificadorDaLimpeza;
  })[0];
  if (depois.tipo != "Saída") {
    if (limpeza) {
      limpeza.lancarSaidaNoCaixa = false;
      salvarRegistrosDaAdministracao("limpezasRegistradas", limpezas);
    }
    desenharTela();
    return;
  }
  if (recibo) {
    recibo.valor = Number(depois.valor) || 0;
    recibo.data = depois.data;
    salvarRegistrosDaAdministracao("recibosEmitidos", recibos);
  }
  if (limpeza) {
    limpeza.valor = Number(depois.valor) || 0;
    limpeza.data = depois.data;
    salvarRegistrosDaAdministracao("limpezasRegistradas", limpezas);
    sincronizarReciboDaLimpeza(limpeza);
    reconciliarCaixaDaLimpeza(limpeza);
  }
  desenharTela();
}

// Apagar saída vinculada desliga o lançamento, sem apagar a limpeza
function apagarLancamentosDoCaixaSelecionados() {
  var selecionados = Array.from(
    document.querySelectorAll(".lancamento-do-caixa-selecionado:checked"))
    .map(function (caixa) { return parseInt(caixa.value); });
  if (selecionados.length == 0) {
    alert("Selecione pelo menos uma linha para apagar.");
    return;
  }
  if (!confirm(selecionados.length == 1
      ? "Apagar um lançamento?"
      : "Apagar " + selecionados.length + " lançamentos?")) return;
  var lancamentos = carregarRegistrosDaAdministracao("lancamentosDoCaixa");
  var origensApagadas = selecionados.map(function (posicao) {
    return lancamentos[posicao] ? lancamentos[posicao].origem : "";
  });
  salvarRegistrosDaAdministracao("lancamentosDoCaixa",
    lancamentos.filter(function (lancamento, posicao) {
      return selecionados.indexOf(posicao) == -1;
    }));
  var limpezas = carregarRegistrosDaAdministracao("limpezasRegistradas");
  var mudou = false;
  limpezas.forEach(function (limpeza) {
    var origensDaLimpeza = ["Limpeza " + limpeza.identificadorDaLimpeza];
    if (limpeza.numeroDoRecibo) {
      origensDaLimpeza.push("Recibo nº " + limpeza.numeroDoRecibo);
    }
    if (origensDaLimpeza.some(function (origem) {
      return origensApagadas.indexOf(origem) != -1;
    })) {
      limpeza.lancarSaidaNoCaixa = false;
      mudou = true;
    }
  });
  if (mudou) salvarRegistrosDaAdministracao("limpezasRegistradas", limpezas);
  desenharTela();
}

// ===== Medição: relatório de serviços medidos e cobrança =====

function colunasDasMedicoes() {
  return [
    colunaDeNumeroDaSeguranca("numeroDaMedicao", "Nº da medição"),
    colunaDeDataDaSeguranca("data", "Data"),
    colunaDeTextoDaSeguranca("cliente", "Cobrança para"),
    colunaDeTextoDaSeguranca("descricao", "Atividade"),
    colunaDeNumeroDaSeguranca("quantidade", "Quantidade"),
    colunaDeDinheiroDaAdministracao("valorUnitario", "Valor unitário"),
    colunaDeDinheiroDaAdministracao("valor", "Valor", function (medicao) {
      return valorDaMedicao(medicao);
    }),
    colunaDeTextoDaSeguranca("situacao", "Situação"),
    colunaDeTextoDaSeguranca("obra", "Obra")
  ];
}

// Valor da medição: quantidade vezes valor unitário, ou o valor direto
function valorDaMedicao(medicao) {
  var calculado = (Number(medicao.quantidade) || 0) *
    (Number(medicao.valorUnitario) || 0);
  return calculado || Number(medicao.valor) || 0;
}

function proximoNumeroDaMedicao() {
  return carregarRegistrosDaAdministracao("medicoesDaObra").reduce(
    function (maior, medicao) {
      return Math.max(maior, Number(medicao.numeroDaMedicao) || 0);
    }, 0) + 1;
}

// Medição paga lança a entrada no caixa, uma vez só por medição
function lancarMedicaoNoCaixa(medicao) {
  var lancamentos = carregarRegistrosDaAdministracao("lancamentosDoCaixa");
  var origem = "Medição nº " + medicao.numeroDaMedicao;
  var existente = lancamentos.filter(function (lancamento) {
    return lancamento.origem == origem;
  })[0];
  if (medicao.situacao != "Paga") {
    if (existente) {
      salvarRegistrosDaAdministracao("lancamentosDoCaixa",
        lancamentos.filter(function (lancamento) {
          return lancamento.origem != origem;
        }));
    }
    return;
  }
  var dados = {
    tipo: "Entrada",
    descricao: "Medição nº " + medicao.numeroDaMedicao + " — " + medicao.cliente,
    notaFiscal: "",
    valor: valorDaMedicao(medicao),
    data: medicao.data,
    obra: medicao.obra || "",
    responsavel: medicao.empresa || "",
    origem: origem,
    dataEHora: medicao.dataEHora || new Date().toISOString()
  };
  if (existente) Object.assign(existente, dados);
  else lancamentos.push(dados);
  salvarRegistrosDaAdministracao("lancamentosDoCaixa", lancamentos);
}

function dadosDoPainelDasMedicoes() {
  var medicoes = carregarRegistrosDaAdministracao("medicoesDaObra");
  return {
    medicoes: medicoes,
    porCliente: somarRegistrosDaAdministracao(medicoes, "cliente", valorDaMedicao),
    porSituacao: ["Aberta", "Enviada", "Paga"].map(function (situacao) {
      return { nome: situacao, valor: medicoes.filter(function (medicao) {
        return (medicao.situacao || "Aberta") == situacao;
      }).reduce(function (total, medicao) {
        return total + valorDaMedicao(medicao);
      }, 0) };
    }),
    graficoPorPeriodo: gruposPorPeriodoDaAdministracao(
      medicoes, "data", "periodoDoGraficoDasMedicoes", [
        { nome: "Medido", classeDaColuna: "coluna-de-transferencia",
          classeDaLegenda: "cor-transferencia", cor: "#2f7df6",
          valorDoRegistro: valorDaMedicao },
        { nome: "Recebido", classeDaColuna: "coluna-de-entrada",
          classeDaLegenda: "cor-entrada", cor: "#2f9e6e",
          valorDoRegistro: function (medicao) {
            return medicao.situacao == "Paga" ? valorDaMedicao(medicao) : 0;
          } }
      ])
  };
}

function desenharPainelDasMedicoes() {
  var dados = dadosDoPainelDasMedicoes();
  if (!dados.medicoes.length) {
    return '<div class="estado-vazio">Nenhuma medição registrada ainda.</div>';
  }
  var classesDasSituacoes = ["barra-de-saida", "barra-neutra", "barra-de-entrada"];
  var maiorSituacao = Math.max.apply(null, dados.porSituacao.map(function (item) {
    return item.valor;
  }).concat([1]));
  return '<div class="grade-do-painel">' +
    '<div class="cartao-do-painel"><h2>Valor por situação</h2>' +
    dados.porSituacao.map(function (item, posicao) {
      return linhaDoGrafico(escaparTexto(item.nome), item.valor, maiorSituacao,
        classesDasSituacoes[posicao], formatarDinheiro(item.valor));
    }).join("") + "</div>" +
    cartaoDeBarrasDaAdministracao("Medido por cliente",
      dados.porCliente, "barra-neutra",
      "Nenhuma medição registrada ainda.", true) +
    desenharGraficoPorPeriodoDaAdministracao(
      "Medido x recebido por período", dados.graficoPorPeriodo,
      "periodoDoGraficoDasMedicoes", "trocarPeriodoDoGraficoDasMedicoes", true) +
    "</div>";
}

function trocarPeriodoDoGraficoDasMedicoes(periodo) {
  estado.periodoDoGraficoDasMedicoes = periodo;
  var painel = document.getElementById("painel-das-medicoes");
  if (painel) painel.innerHTML = desenharPainelDasMedicoes();
}

function gerarDashboardDasMedicoesEmPdf() {
  var dados = dadosDoPainelDasMedicoes();
  var totalMedido = dados.medicoes.reduce(function (total, medicao) {
    return total + valorDaMedicao(medicao);
  }, 0);
  var totalRecebido = dados.medicoes.filter(function (medicao) {
    return medicao.situacao == "Paga";
  }).reduce(function (total, medicao) {
    return total + valorDaMedicao(medicao);
  }, 0);
  gerarDashboardDaAdministracaoEmPdf({
    titulo: "Dashboard das Medições",
    ehDinheiro: true,
    cartoes: [
      { rotulo: "Total medido", valor: formatarDinheiro(totalMedido) },
      { rotulo: "Total recebido", valor: formatarDinheiro(totalRecebido) },
      { rotulo: "A receber", valor: formatarDinheiro(totalMedido - totalRecebido) },
      { rotulo: "Medições", valor: String(dados.medicoes.length) }
    ],
    paineis: [
      { titulo: "Valor por situação", itens: dados.porSituacao, cor: "#2f7df6" },
      { titulo: "Medido por cliente", itens: dados.porCliente, cor: "#8b5cf6" }
    ],
    grafico: { titulo: "Medido x recebido", dados: dados.graficoPorPeriodo },
    tituloDaTabela: "Medições registradas",
    cabecalhosDaTabela: ["Nº", "Data", "Cobrança para", "Atividade",
      "Quantidade", "Valor", "Situação"],
    linhasDaTabela: dados.medicoes.map(function (medicao) {
      return "<tr><td>" + (Number(medicao.numeroDaMedicao) || "") + "</td><td>" +
        escaparTexto(formatarData(medicao.data)) + "</td><td>" +
        escaparTexto(medicao.cliente || "") + "</td><td>" +
        escaparTexto(medicao.descricao || "") + "</td><td>" +
        (Number(medicao.quantidade) || 0) + "</td><td>" +
        formatarDinheiro(valorDaMedicao(medicao)) + "</td><td>" +
        escaparTexto(medicao.situacao || "") + "</td></tr>";
    })
  });
}

function desenharTelaDeMedicao() {
  var medicoes = carregarRegistrosDaAdministracao("medicoesDaObra");
  var totalMedido = medicoes.reduce(function (total, medicao) {
    return total + valorDaMedicao(medicao);
  }, 0);
  var totalRecebido = medicoes.filter(function (medicao) {
    return medicao.situacao == "Paga";
  }).reduce(function (total, medicao) {
    return total + valorDaMedicao(medicao);
  }, 0);
  var doMes = registrosDoMesDaSeguranca(medicoes, "data")
    .reduce(function (total, medicao) {
      return total + valorDaMedicao(medicao);
    }, 0);
  return '<div class="cabecalho-da-tela"><h1>Medição</h1>' +
    '<div class="acoes-do-estoque">' + desenharSeletorDeMoeda() +
    '<button class="botao-exportar" onclick="gerarDashboardDasMedicoesEmPdf()">Dashboard em PDF</button>' +
    "</div></div>" +
    desenharResumoDaSeguranca([
      { rotulo: "Próxima medição", valor: "Nº " + proximoNumeroDaMedicao() },
      { rotulo: "Medido no mês", valor: formatarDinheiro(doMes) },
      { rotulo: "Total recebido", valor: formatarDinheiro(totalRecebido) },
      { rotulo: "A receber", valor: formatarDinheiro(totalMedido - totalRecebido) }
    ]) +
  '<div id="painel-das-medicoes">' + desenharPainelDasMedicoes() + "</div>" +
  '<div class="formulario-de-entrada formulario-da-seguranca">' +
    campoComSugestoesDaAdministracao("campo-descricao", "campo-descricao-da-medicao",
      "Atividade", "Serviço medido", "atividadesDaMedicao") +
    '<button class="botao-registrar" onclick="registrarMedicao()">Registrar medição</button>' +
    campoComSugestoesDaAdministracao("campo-de-dois", "campo-cliente-da-medicao",
      "Cobrança para", "Empresa que vai pagar", "clientesDaMedicao") +
    '<label class="campo-de-dois">Quantidade<input id="campo-quantidade-da-medicao" type="number" min="0" step="any" placeholder="Ex.: 120"></label>' +
    '<label class="campo-de-dois">Valor unitário (' + simboloDaMoeda() + ')<input id="campo-valor-unitario-da-medicao" type="number" min="0" step="any" placeholder="Ex.: 45,00"></label>' +
    '<label class="campo-de-dois">Valor direto (' + simboloDaMoeda() + ')<input id="campo-valor-da-medicao" type="number" min="0" step="any" placeholder="Se não for por quantidade"></label>' +
    '<label class="campo-de-dois">Situação<select id="campo-situacao-da-medicao">' +
      "<option>Aberta</option><option>Enviada</option><option>Paga</option></select></label>" +
    '<label class="campo-de-dois">Empresa<input id="campo-empresa-da-medicao" placeholder="Sua empresa" value="' +
      escaparTexto(nomeDaEmpresaSalvo()).replace(/"/g, "&quot;") + '"></label>' +
    '<label class="campo-de-dois">Data<input id="campo-data-da-medicao" type="date" value="' + dataDeHoje() + '"></label>' +
    campoDaObra("campo-obra-da-medicao", "Obra", "Obra da medição") +
    '<label class="campo-descricao">Formas de pagamento<textarea id="campo-pagamento-da-medicao" rows="2" placeholder="Conta, chave pix, prazo"></textarea></label>' +
  "</div>" +
  "<p>Relatório de medição dos serviços para cobrar do cliente. Medição " +
  "marcada como paga lança a entrada no Caixa da obra. Selecione medições " +
  "na tabela para gerar o relatório para enviar.</p>" +
  desenharTabelaDeMedicoes();
}

function registrarMedicao() {
  var descricao = textoDoCampoDaSeguranca("campo-descricao-da-medicao");
  var cliente = textoDoCampoDaSeguranca("campo-cliente-da-medicao");
  if (!descricao) { alert("Informe a atividade medida."); return; }
  if (!cliente) { alert("Informe para quem é a cobrança."); return; }
  var empresa = textoDoCampoDaSeguranca("campo-empresa-da-medicao");
  salvarNomeDaEmpresa(empresa);
  var medicao = {
    numeroDaMedicao: proximoNumeroDaMedicao(),
    cliente: cliente,
    descricao: descricao,
    quantidade: numeroDoCampoDaAdministracao("campo-quantidade-da-medicao"),
    valorUnitario: numeroDoCampoDaAdministracao("campo-valor-unitario-da-medicao"),
    valor: numeroDoCampoDaAdministracao("campo-valor-da-medicao"),
    situacao: document.getElementById("campo-situacao-da-medicao").value,
    empresa: empresa,
    data: document.getElementById("campo-data-da-medicao").value || dataDeHoje(),
    obra: textoDoCampoDaSeguranca("campo-obra-da-medicao"),
    formaDePagamento: textoDoCampoDaSeguranca("campo-pagamento-da-medicao"),
    dataEHora: new Date().toISOString()
  };
  if (!valorDaMedicao(medicao)) {
    alert("Informe a quantidade e o valor unitário, ou o valor direto.");
    return;
  }
  var medicoes = carregarRegistrosDaAdministracao("medicoesDaObra");
  medicoes.push(medicao);
  salvarRegistrosDaAdministracao("medicoesDaObra", medicoes);
  lancarMedicaoNoCaixa(medicao);
  desenharTela();
}

// Editar medição acerta também a entrada espelhada no caixa
function editarMedicao(campoEditado) {
  editarRegistroDaSeguranca(campoEditado, "medicoesDaObra");
  var medicoes = carregarRegistrosDaAdministracao("medicoesDaObra");
  var medicao = medicoes[parseInt(campoEditado.dataset.posicao)];
  if (medicao) lancarMedicaoNoCaixa(medicao);
  desenharTela();
}

// Apagar medição remove também a entrada espelhada no caixa
function apagarMedicoesSelecionadas() {
  var selecionados = Array.from(
    document.querySelectorAll(".medicao-selecionada:checked"))
    .map(function (caixa) { return parseInt(caixa.value); });
  if (selecionados.length == 0) {
    alert("Selecione pelo menos uma linha para apagar.");
    return;
  }
  if (!confirm(selecionados.length == 1
      ? "Apagar uma medição? A entrada dela sai do caixa também."
      : "Apagar " + selecionados.length +
        " medições? As entradas delas saem do caixa também.")) return;
  var medicoes = carregarRegistrosDaAdministracao("medicoesDaObra");
  var origens = selecionados.map(function (posicao) {
    return medicoes[posicao]
      ? "Medição nº " + medicoes[posicao].numeroDaMedicao : "";
  });
  salvarRegistrosDaAdministracao("medicoesDaObra",
    medicoes.filter(function (medicao, posicao) {
      return selecionados.indexOf(posicao) == -1;
    }));
  salvarRegistrosDaAdministracao("lancamentosDoCaixa",
    carregarRegistrosDaAdministracao("lancamentosDoCaixa")
      .filter(function (lancamento) {
        return origens.indexOf(lancamento.origem) == -1;
      }));
  desenharTela();
}

function desenharTabelaDeMedicoes() {
  var editar = "editarMedicao(this)";
  return desenharTabelaDaSeguranca({
    tabela: "medicoes",
    titulo: "Medições registradas",
    registros: carregarRegistrosDaAdministracao("medicoesDaObra"),
    colunas: colunasDasMedicoes(),
    classeDeSelecao: "medicao-selecionada",
    idDoBotaoGerar: "botao-gerar-medicao",
    rotuloDoBotaoGerar: "Gerar relatório",
    aoGerar: "gerarRelatorioDasMedicoesSelecionadas()",
    aoApagar: "apagarMedicoesSelecionadas()",
    aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDaSeguranca('Relatório de medição', ['Quantidade', 'Descrição', 'Valor unitário', 'Valor'], [1.2, 4, 1.5, 1.5])",
    mensagemVazia: "Nenhuma medição registrada ainda.",
    celulas: function (medicao, posicao) {
      return celulaDeNumeroDaSeguranca(medicao, posicao, "numeroDaMedicao", editar, true) +
        celulaDeDataDaSeguranca(medicao, posicao, "data", editar) +
        celulaDeTextoDaSeguranca(medicao, posicao, "cliente", editar) +
        celulaDeTextoDaSeguranca(medicao, posicao, "descricao", editar) +
        celulaDeNumeroDaSeguranca(medicao, posicao, "quantidade", editar) +
        celulaDeDinheiroDaAdministracao(medicao, posicao, "valorUnitario", editar) +
        celulaCalculadaDaAdministracao(valorDaMedicao(medicao)) +
        celulaDeSelecaoDaSeguranca(medicao, posicao, "situacao",
          ["Aberta", "Enviada", "Paga"], editar) +
        celulaDeTextoDaSeguranca(medicao, posicao, "obra", editar);
    }
  });
}

// Relatório de medição das selecionadas, no modelo da planilha
function gerarRelatorioDasMedicoesSelecionadas() {
  var selecionadas = selecionadosDaSeguranca(
    "medicao-selecionada", "medicoesDaObra");
  if (selecionadas.length == 0) return;
  var primeira = selecionadas[0];
  var total = selecionadas.reduce(function (soma, medicao) {
    return soma + valorDaMedicao(medicao);
  }, 0);
  var pagina = "<h1>RELATÓRIO DE MEDIÇÃO</h1>" +
    camposImpressosDaSeguranca([
      ["Empresa", primeira.empresa || nomeDaEmpresaSalvo()],
      ["Cobrança para", primeira.cliente],
      ["Obra", primeira.obra || ""],
      ["Data", formatarData(primeira.data)]
    ]) +
    "<h2>Atividades</h2>" +
    tabelaImpressaDaSeguranca(
      ["Nº", "Quantidade", "Descrição", "Valor unitário", "Valor"],
      selecionadas.map(function (medicao) {
        return [medicao.numeroDaMedicao, Number(medicao.quantidade) || 0,
          medicao.descricao,
          formatarDinheiro(Number(medicao.valorUnitario) || 0),
          formatarDinheiro(valorDaMedicao(medicao))];
      }).concat([["", "", "TOTAL", "", formatarDinheiro(total)]])) +
    (primeira.formaDePagamento
      ? "<h2>Formas de pagamento</h2><p>" +
        textoImpressoComQuebras(primeira.formaDePagamento) + "</p>" : "") +
    assinaturasDaSeguranca([primeira.empresa || "Responsável"]);
  imprimirDocumentoDaSeguranca("Relatório de medição", [pagina]);
}

// ===== Refeições: almoço e café diários por colaborador =====

// Mês aberto na grade de refeições, no formato ano-mês
function mesDasRefeicoes() {
  if (!estado.mesDasRefeicoes) estado.mesDasRefeicoes = dataDeHoje().slice(0, 7);
  return estado.mesDasRefeicoes;
}

// Preços do almoço e do café, guardados no aparelho
function precosDasRefeicoes() {
  var precos = carregarRegistrosDaAdministracao("precosDasRefeicoes")[0];
  return precos || { almoco: 18, cafe: 10 };
}

// Colaboradores da grade: cadastrados, conhecidos e com marcação no mês
function colaboradoresDaGradeDeRefeicoes() {
  var colaboradores = [];
  function juntar(nome, funcao, matricula) {
    var texto = String(nome || "").trim();
    if (!texto) return;
    var existente = colaboradores.filter(function (colaborador) {
      return normalizarTextoDoColaborador(colaborador.colaborador) ==
        normalizarTextoDoColaborador(texto);
    })[0];
    if (existente) {
      if (!existente.funcao && funcao) existente.funcao = funcao;
      if (!existente.matricula && matricula) existente.matricula = matricula;
      return;
    }
    colaboradores.push({ colaborador: texto, funcao: funcao || "",
      matricula: matricula || "" });
  }
  carregarRegistrosDaAdministracao("colaboradoresDasRefeicoes")
    .forEach(function (colaborador) {
      juntar(colaborador.colaborador, colaborador.funcao, colaborador.matricula);
    });
  colaboradoresConhecidosDaSeguranca().forEach(function (conhecido) {
    juntar(conhecido.colaborador, "", conhecido.matricula);
  });
  carregarRegistrosDaSeguranca("ordensDeServico").forEach(function (ordem) {
    juntar(ordem.colaborador, funcaoDaOrdemDeServico(ordem), ordem.matricula);
  });
  carregarRegistrosDaAdministracao("refeicoesDosColaboradores")
    .forEach(function (refeicao) {
      juntar(refeicao.colaborador, refeicao.funcao, refeicao.matricula);
    });
  return colaboradores.sort(function (a, b) {
    return a.colaborador.localeCompare(b.colaborador, "pt-BR");
  });
}

// Marcações de um mês: mapa colaborador e data para almoço e café
function marcacoesDoMesDasRefeicoes(mes) {
  var marcacoes = {};
  carregarRegistrosDaAdministracao("refeicoesDosColaboradores")
    .forEach(function (refeicao) {
      if (String(refeicao.data || "").slice(0, 7) != mes) return;
      var chave = normalizarTextoDoColaborador(refeicao.colaborador) +
        "|" + refeicao.data;
      marcacoes[chave] = refeicao;
    });
  return marcacoes;
}

// Totais do mês: almoços, cafés e valor da medição das refeições
function totaisDoMesDasRefeicoes(mes) {
  var almocos = 0, cafes = 0;
  carregarRegistrosDaAdministracao("refeicoesDosColaboradores")
    .forEach(function (refeicao) {
      if (String(refeicao.data || "").slice(0, 7) != mes) return;
      if (refeicao.almoco) almocos += 1;
      if (refeicao.cafe) cafes += 1;
    });
  var precos = precosDasRefeicoes();
  return { almocos: almocos, cafes: cafes,
    valor: almocos * (Number(precos.almoco) || 0) +
      cafes * (Number(precos.cafe) || 0) };
}

function dadosDoPainelDasRefeicoes() {
  var mes = mesDasRefeicoes();
  var registrosDoMes = carregarRegistrosDaAdministracao(
    "refeicoesDosColaboradores").filter(function (refeicao) {
      return String(refeicao.data || "").slice(0, 7) == mes;
    });
  var ano = parseInt(mes.slice(0, 4)), numeroDoMes = parseInt(mes.slice(5, 7));
  var diasNoMes = new Date(ano, numeroDoMes, 0).getDate();
  var grupos = [];
  for (var dia = 1; dia <= diasNoMes; dia++) {
    var data = mes + "-" + String(dia).padStart(2, "0");
    var doDia = registrosDoMes.filter(function (refeicao) {
      return refeicao.data == data;
    });
    grupos.push({ rotulo: String(dia), valores: [
      doDia.filter(function (refeicao) { return refeicao.almoco; }).length,
      doDia.filter(function (refeicao) { return refeicao.cafe; }).length
    ] });
  }
  var maiorValor = 1;
  grupos.forEach(function (grupo) {
    grupo.valores.forEach(function (valor) {
      maiorValor = Math.max(maiorValor, valor);
    });
  });
  return {
    registrosDoMes: registrosDoMes,
    almocosPorColaborador: somarRegistrosDaAdministracao(registrosDoMes,
      "colaborador", function (refeicao) { return refeicao.almoco ? 1 : 0; }),
    cafesPorColaborador: somarRegistrosDaAdministracao(registrosDoMes,
      "colaborador", function (refeicao) { return refeicao.cafe ? 1 : 0; }),
    graficoPorDia: {
      periodos: [{ chave: "mes", nome: "Mês" }],
      periodo: { chave: "mes", nome: "Mês" },
      grupos: grupos, maiorValor: maiorValor,
      series: [
        { nome: "Almoço", classeDaColuna: "coluna-de-saida",
          classeDaLegenda: "cor-saida", cor: "#d9552c" },
        { nome: "Café", classeDaColuna: "coluna-de-transferencia",
          classeDaLegenda: "cor-transferencia", cor: "#2f7df6" }
      ]
    }
  };
}

function desenharPainelDasRefeicoes() {
  var dados = dadosDoPainelDasRefeicoes();
  if (!dados.registrosDoMes.length) {
    return '<div class="estado-vazio">Nenhuma refeição marcada neste mês ainda.</div>';
  }
  var grafico = desenharGraficoPorPeriodoDaAdministracao(
    "Almoço e café por dia do mês", dados.graficoPorDia,
    "mesDasRefeicoes", "trocarMesDasRefeicoes", false)
    .replace(/<div class="botoes-de-periodo">.*?<\/div>/, "");
  return '<div class="grade-do-painel">' +
    cartaoDeBarrasDaAdministracao("Almoços por colaborador no mês",
      dados.almocosPorColaborador, "barra-de-saida",
      "Nenhum almoço marcado neste mês.", false) +
    cartaoDeBarrasDaAdministracao("Cafés por colaborador no mês",
      dados.cafesPorColaborador, "barra-neutra",
      "Nenhum café marcado neste mês.", false) +
    grafico + "</div>";
}

// Grade do mês para imprimir, igual à da tela, com os dias marcados
function tabelaDaGradeDeRefeicoesParaImpressao(titulo, tipo) {
  var dados = dadosDaGradeDeRefeicoes(tipo);
  var diasNoMes = dados.cabecalhos.length - 3;
  var larguraDoDia = (65 / diasNoMes).toFixed(2);
  var colunas = '<col style="width:18%"><col style="width:12%">' +
    '<col style="width:5%">' + dados.finsDeSemana.map(function () {
      return '<col style="width:' + larguraDoDia + '%">';
    }).join("");
  return '<div class="bloco-da-grade"><h2 class="titulo-da-grade">' + titulo + '</h2>' +
    '<table class="tabela-da-grade"><colgroup>' + colunas +
    "</colgroup><thead><tr>" +
    dados.cabecalhos.map(function (cabecalho, posicao) {
      var classe = posicao >= 3 && dados.finsDeSemana[posicao - 3]
        ? ' class="fim-de-semana"' : "";
      return "<th" + classe + ">" + escaparTexto(cabecalho) + "</th>";
    }).join("") + "</tr></thead><tbody>" +
    dados.linhas.map(function (linha, posicaoDaLinha) {
      return "<tr" + (posicaoDaLinha == 0 ? ' class="totais"' : "") + ">" +
        linha.map(function (valor, posicao) {
          var classes = [];
          if (posicao == 0) classes.push("nome");
          if (posicao == 1) classes.push("funcao");
          if (posicao >= 3 && dados.finsDeSemana[posicao - 3]) {
            classes.push("fim-de-semana");
          }
          return "<td" + (classes.length ?
            ' class="' + classes.join(" ") + '"' : "") + ">" +
            escaparTexto(valor) + "</td>";
        }).join("") + "</tr>";
    }).join("") + "</tbody></table></div>";
}

function gerarDashboardDasRefeicoesEmPdf() {
  var mes = mesDasRefeicoes();
  var dados = dadosDoPainelDasRefeicoes();
  var totais = totaisDoMesDasRefeicoes(mes);
  var nomeDoMes = new Date(mes + "-15T12:00:00")
    .toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  gerarDashboardDaAdministracaoEmPdf({
    titulo: "Dashboard das Refeições — " + nomeDoMes,
    ehDinheiro: false,
    cartoes: [
      { rotulo: "Almoços no mês", valor: String(totais.almocos) },
      { rotulo: "Cafés no mês", valor: String(totais.cafes) },
      { rotulo: "Medição do mês", valor: formatarDinheiro(totais.valor) },
      { rotulo: "Colaboradores", valor: String(colaboradoresDaGradeDeRefeicoes().length) }
    ],
    paineis: [
      { titulo: "Almoços por colaborador", itens: dados.almocosPorColaborador, cor: "#d9552c" },
      { titulo: "Cafés por colaborador", itens: dados.cafesPorColaborador, cor: "#2f7df6" }
    ],
    grafico: { titulo: "Almoço e café por dia", dados: dados.graficoPorDia },
    // No lugar da lista de marcações, as grades do mês como na tela
    conteudoFinal:
      tabelaDaGradeDeRefeicoesParaImpressao("Grade do mês — Almoço", "almoco") +
      tabelaDaGradeDeRefeicoesParaImpressao("Grade do mês — Café", "cafe")
  });
}

// Grade mensal de marcação, parecida com a planilha de refeições
function desenharGradeDeRefeicoes() {
  var mes = mesDasRefeicoes();
  var ano = parseInt(mes.slice(0, 4)), numeroDoMes = parseInt(mes.slice(5, 7));
  var diasNoMes = new Date(ano, numeroDoMes, 0).getDate();
  var diasDaSemana = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  var marcacoes = marcacoesDoMesDasRefeicoes(mes);
  var tipo = estado.tipoDaRefeicaoNaGrade;
  var cabecalhoDosDias = "";
  var totaisDosDias = [];
  for (var dia = 1; dia <= diasNoMes; dia++) {
    var data = new Date(ano, numeroDoMes - 1, dia);
    var fimDeSemana = data.getDay() == 0 || data.getDay() == 6;
    cabecalhoDosDias += '<th class="' +
      (fimDeSemana ? "fim-de-semana-das-refeicoes" : "") + '"><span>' +
      diasDaSemana[data.getDay()] + "</span><b>" +
      String(dia).padStart(2, "0") + "</b></th>";
    totaisDosDias.push(0);
  }
  var linhas = colaboradoresDaGradeDeRefeicoes().map(function (colaborador) {
    var totalDoColaborador = 0;
    var celulas = "";
    for (var diaDoMes = 1; diaDoMes <= diasNoMes; diaDoMes++) {
      var dataDoDia = mes + "-" + String(diaDoMes).padStart(2, "0");
      var marcacao = marcacoes[
        normalizarTextoDoColaborador(colaborador.colaborador) + "|" + dataDoDia];
      var marcado = marcacao && marcacao[tipo];
      if (marcado) {
        totalDoColaborador += 1;
        totaisDosDias[diaDoMes - 1] += 1;
      }
      var dataDaCelula = new Date(ano, numeroDoMes - 1, diaDoMes);
      var classe = dataDaCelula.getDay() == 0 || dataDaCelula.getDay() == 6
        ? "fim-de-semana-das-refeicoes" : "";
      celulas += '<td class="' + classe + '">' +
        '<input type="checkbox" onmousedown="event.preventDefault()"' +
        (marcado ? " checked" : "") + ' onchange="marcarRefeicao(\'' +
        encodeURIComponent(colaborador.colaborador).replace(/'/g, "%27") + "', '" +
        encodeURIComponent(colaborador.funcao).replace(/'/g, "%27") + "', '" +
        encodeURIComponent(colaborador.matricula).replace(/'/g, "%27") + "', '" +
        dataDoDia + "', this.checked, this)\"></td>";
    }
    return "<tr><td class=\"nome-do-colaborador-das-refeicoes coluna-fixa-do-nome-das-refeicoes\">" +
      escaparTexto(colaborador.colaborador) + '</td><td class="coluna-fixa-da-funcao-das-refeicoes">' +
      escaparTexto(colaborador.funcao) +
      '</td><td class="total-do-colaborador-das-refeicoes coluna-fixa-do-total-das-refeicoes"><b>' +
      totalDoColaborador + "</b></td>" + celulas + "</tr>";
  }).join("");
  var linhaDosTotais = '<tr class="totais-das-refeicoes"><td colspan="2" class="coluna-fixa-do-nome-e-da-funcao-das-refeicoes">' +
    (tipo == "almoco" ? "Total de marmitas" : "Total de café") +
    '</td><td class="total-geral-das-refeicoes coluna-fixa-do-total-das-refeicoes"><b>' +
    totaisDosDias.reduce(function (total, valor) { return total + valor; }, 0) +
    "</b></td>" + totaisDosDias.map(function (total, posicao) {
      return '<td class="total-do-dia-das-refeicoes" data-dia="' +
        (posicao + 1) + '">' + (total || "") + "</td>";
    }).join("") + "</tr>";
  return '<div class="acoes-da-tabela"><h2>Grade do mês — ' +
    (tipo == "almoco" ? "Almoço" : "Café") + '</h2><div class="grupo-de-acoes">' +
    '<button class="botao-exportar' + (tipo == "almoco" ? " ativo" : "") +
    '" onclick="trocarTipoDaRefeicaoNaGrade(\'almoco\')">Almoço</button>' +
    '<button class="botao-exportar' + (tipo == "cafe" ? " ativo" : "") +
    '" onclick="trocarTipoDaRefeicaoNaGrade(\'cafe\')">Café</button>' +
    '<button class="botao-exportar" onclick="exportarGradeDeRefeicoesParaExcel()">Exportar Excel</button>' +
    '<button class="botao-exportar" onclick="exportarGradeDeRefeicoesParaPdf()">Exportar PDF</button>' +
    "</div></div>" +
    '<div class="rolagem-da-tabela" onmouseleave="atualizarPainelDasRefeicoes()"' +
    ' onfocusout="sairDaGradeDeRefeicoes(event)">' +
    '<table class="tabela-de-estoque grade-de-refeicoes">' +
    "<thead><tr><th class=\"coluna-fixa-do-nome-das-refeicoes\">Nome</th>" +
    '<th class="coluna-fixa-da-funcao-das-refeicoes">Função</th>' +
    '<th class="coluna-fixa-do-total-das-refeicoes">Total</th>' +
    cabecalhoDosDias + "</tr></thead><tbody>" + linhaDosTotais + linhas +
    "</tbody></table></div>";
}

function trocarTipoDaRefeicaoNaGrade(tipo) {
  estado.tipoDaRefeicaoNaGrade = tipo;
  desenharTela();
}


// Seletores próprios de mês e ano, com anos futuros também
function seletoresDoMesDaGradeDeRefeicoes(mes) {
  var nomesDosMeses = ["janeiro", "fevereiro", "março", "abril", "maio",
    "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  var anoEscolhido = Number(mes.slice(0, 4));
  var mesEscolhido = Number(mes.slice(5, 7));
  var opcoesDosMeses = nomesDosMeses.map(function (nomeDoMes, posicao) {
    var numeroDoMes = posicao + 1;
    return '<option value="' + numeroDoMes + '"' +
      (numeroDoMes == mesEscolhido ? " selected" : "") + ">" +
      nomeDoMes + "</option>";
  }).join("");
  var anoAtual = new Date().getFullYear();
  var opcoesDosAnos = "";
  for (var ano = anoAtual - 5; ano <= anoAtual + 5; ano++) {
    opcoesDosAnos += '<option value="' + ano + '"' +
      (ano == anoEscolhido ? " selected" : "") + ">" + ano + "</option>";
  }
  return '<label class="campo-de-dois">Mês da grade' +
    '<span class="seletores-do-mes-da-grade">' +
    '<select id="campo-mes-da-grade" onchange="trocarMesEAnoDasRefeicoes()">' +
    opcoesDosMeses + "</select>" +
    '<select id="campo-ano-da-grade" onchange="trocarMesEAnoDasRefeicoes()">' +
    opcoesDosAnos + "</select></span></label>";
}

// Troca o mês da grade juntando mês e ano escolhidos
function trocarMesEAnoDasRefeicoes() {
  var mes = document.getElementById("campo-mes-da-grade").value;
  var ano = document.getElementById("campo-ano-da-grade").value;
  estado.mesDasRefeicoes = ano + "-" + String(mes).padStart(2, "0");
  desenharTela();
}

function trocarMesDasRefeicoes(mes) {
  if (mes) estado.mesDasRefeicoes = mes;
  desenharTela();
}

// Atualiza totais, cartões e gráficos sem redesenhar a tela
function atualizarTotaisDasRefeicoesNoLugar(caixinha, data, diferenca) {
  if (!diferenca) return;
  var linha = caixinha ? caixinha.closest("tr") : null;
  var totalDoColaborador = linha ?
    linha.querySelector(".total-do-colaborador-das-refeicoes b") : null;
  if (totalDoColaborador) {
    totalDoColaborador.textContent =
      (parseInt(totalDoColaborador.textContent, 10) || 0) + diferenca;
  }
  var dia = parseInt(String(data).slice(8, 10), 10);
  var totalDoDia = document.querySelector(
    '.total-do-dia-das-refeicoes[data-dia="' + dia + '"]');
  if (totalDoDia) {
    var novoTotalDoDia =
      (parseInt(totalDoDia.textContent, 10) || 0) + diferenca;
    totalDoDia.textContent = novoTotalDoDia || "";
  }
  var totalGeral = document.querySelector(".total-geral-das-refeicoes b");
  if (totalGeral) {
    totalGeral.textContent =
      (parseInt(totalGeral.textContent, 10) || 0) + diferenca;
  }
  var totais = totaisDoMesDasRefeicoes(mesDasRefeicoes());
  var valoresDosCartoes = document.querySelectorAll(
    "#resumo-das-refeicoes .cartao-de-resumo b");
  if (valoresDosCartoes.length >= 3) {
    valoresDosCartoes[0].textContent = totais.almocos;
    valoresDosCartoes[1].textContent = totais.cafes;
    valoresDosCartoes[2].textContent = formatarDinheiro(totais.valor);
  }
  // Gráficos ficam para depois: redesenhar agora rolaria a tela
  estado.painelDasRefeicoesDesatualizado = true;
}

// Atualiza os gráficos só quando o usuário sai da grade
function atualizarPainelDasRefeicoes() {
  if (!estado.painelDasRefeicoesDesatualizado) return;
  estado.painelDasRefeicoesDesatualizado = false;
  var painel = document.getElementById("painel-das-refeicoes");
  if (painel) painel.innerHTML = desenharPainelDasRefeicoes();
}

// Foco saindo da grade também libera a atualização dos gráficos
function sairDaGradeDeRefeicoes(evento) {
  if (!evento.currentTarget.contains(evento.relatedTarget)) {
    atualizarPainelDasRefeicoes();
  }
}

// Marca ou desmarca a refeição do dia, guardando na hora
function marcarRefeicao(nome, funcao, matricula, data, marcado, caixinha) {
  var colaborador = decodeURIComponent(nome);
  var tipo = estado.tipoDaRefeicaoNaGrade;
  var refeicoes = carregarRegistrosDaAdministracao("refeicoesDosColaboradores");
  var existente = refeicoes.filter(function (refeicao) {
    return normalizarTextoDoColaborador(refeicao.colaborador) ==
      normalizarTextoDoColaborador(colaborador) && refeicao.data == data;
  })[0];
  if (!existente) {
    existente = { colaborador: colaborador,
      funcao: decodeURIComponent(funcao),
      matricula: decodeURIComponent(matricula),
      data: data, almoco: false, cafe: false,
      dataEHora: new Date().toISOString() };
    refeicoes.push(existente);
  }
  var diferenca = (marcado ? 1 : 0) - (existente[tipo] ? 1 : 0);
  existente[tipo] = marcado;
  if (!existente.almoco && !existente.cafe) {
    refeicoes = refeicoes.filter(function (refeicao) {
      return refeicao !== existente;
    });
  }
  salvarRegistrosDaAdministracao("refeicoesDosColaboradores", refeicoes);
  atualizarTotaisDasRefeicoesNoLugar(caixinha, data, diferenca);
}

// Cadastra colaborador na grade, com função pelo PROCX quando houver
function registrarColaboradorDasRefeicoes() {
  var nome = textoDoCampoDaSeguranca("campo-colaborador-das-refeicoes");
  if (!nome) { alert("Informe o nome do colaborador."); return; }
  var funcao = textoDoCampoDaSeguranca("campo-funcao-das-refeicoes");
  if (!funcao) {
    var ordem = carregarRegistrosDaSeguranca("ordensDeServico")
      .filter(function (registro) {
        return normalizarTextoDoColaborador(registro.colaborador) ==
          normalizarTextoDoColaborador(nome);
      }).pop();
    if (ordem) funcao = funcaoDaOrdemDeServico(ordem);
  }
  var colaboradores = carregarRegistrosDaAdministracao("colaboradoresDasRefeicoes");
  var existente = colaboradores.filter(function (colaborador) {
    return normalizarTextoDoColaborador(colaborador.colaborador) ==
      normalizarTextoDoColaborador(nome);
  })[0];
  var dados = { colaborador: nome, funcao: funcao,
    matricula: textoDoCampoDaSeguranca("campo-matricula-das-refeicoes") };
  if (existente) Object.assign(existente, dados);
  else colaboradores.push(dados);
  salvarRegistrosDaAdministracao("colaboradoresDasRefeicoes", colaboradores);
  desenharTela();
}

// Guarda os preços do almoço e do café para a medição mensal
function salvarPrecosDasRefeicoes() {
  salvarRegistrosDaAdministracao("precosDasRefeicoes", [{
    almoco: numeroDoCampoDaAdministracao("campo-preco-do-almoco"),
    cafe: numeroDoCampoDaAdministracao("campo-preco-do-cafe")
  }]);
  desenharTela();
}

// Dados da grade do mês para exportar, com almoço ou café
function dadosDaGradeDeRefeicoes(tipo) {
  var mes = mesDasRefeicoes();
  var ano = parseInt(mes.slice(0, 4)), numeroDoMes = parseInt(mes.slice(5, 7));
  var diasNoMes = new Date(ano, numeroDoMes, 0).getDate();
  var diasDaSemana = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  var marcacoes = marcacoesDoMesDasRefeicoes(mes);
  var cabecalhos = ["Nome", "Função", "Total"];
  var finsDeSemana = [];
  for (var dia = 1; dia <= diasNoMes; dia++) {
    var dataDoCabecalho = new Date(ano, numeroDoMes - 1, dia);
    cabecalhos.push(diasDaSemana[dataDoCabecalho.getDay()] + " " +
      String(dia).padStart(2, "0"));
    finsDeSemana.push(dataDoCabecalho.getDay() == 0 ||
      dataDoCabecalho.getDay() == 6);
  }
  var totaisDosDias = Array(diasNoMes).fill(0);
  var linhas = colaboradoresDaGradeDeRefeicoes().map(function (colaborador) {
    var totalDoColaborador = 0;
    var diasMarcados = [];
    for (var diaDoMes = 1; diaDoMes <= diasNoMes; diaDoMes++) {
      var data = mes + "-" + String(diaDoMes).padStart(2, "0");
      var marcacao = marcacoes[
        normalizarTextoDoColaborador(colaborador.colaborador) + "|" + data];
      var marcado = !!(marcacao && marcacao[tipo]);
      diasMarcados.push(marcado ? "X" : "");
      if (marcado) {
        totalDoColaborador += 1;
        totaisDosDias[diaDoMes - 1] += 1;
      }
    }
    return [colaborador.colaborador, colaborador.funcao,
      totalDoColaborador].concat(diasMarcados);
  });
  var totalGeral = totaisDosDias.reduce(function (total, valor) {
    return total + valor;
  }, 0);
  linhas.unshift([tipo == "almoco" ? "Total de marmitas" : "Total de café",
    "", totalGeral].concat(totaisDosDias.map(function (total) {
      return total || "";
    })));
  return { cabecalhos: cabecalhos, linhas: linhas,
    finsDeSemana: finsDeSemana };
}

// Exporta a grade do mês em Excel, com uma aba para almoço e outra para café
function exportarGradeDeRefeicoesParaExcel() {
  var mes = mesDasRefeicoes();
  var planilhas = [
    { nome: "Almoço", dados: dadosDaGradeDeRefeicoes("almoco") },
    { nome: "Café", dados: dadosDaGradeDeRefeicoes("cafe") }
  ].map(function (planilha) {
    return { nome: planilha.nome,
      linhas: [planilha.dados.cabecalhos].concat(planilha.dados.linhas) };
  });
  var arquivo = montarArquivoExcel(planilhas);
  var ligacao = document.createElement("a");
  ligacao.href = URL.createObjectURL(arquivo);
  ligacao.download = "refeicoes-" + mes + ".xlsx";
  ligacao.click();
  URL.revokeObjectURL(ligacao.href);
}

// Exporta a grade do mês em PDF, com almoço e café na mesma folha
function exportarGradeDeRefeicoesParaPdf() {
  var mes = mesDasRefeicoes();
  var nomeDoMes = new Date(mes + "-15T12:00:00")
    .toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  var html = "<html><head><title>Refeições — " + nomeDoMes +
    "</title><style>" +
    "@page{size:A4 landscape;margin:6mm}" +
    "*{-webkit-print-color-adjust:exact;print-color-adjust:exact}" +
    "body{font-family:Arial,sans-serif;margin:0;color:#111}" +
    "h1{font-size:18px;margin:0 0 10px}h2{font-size:14px;margin:12px 0 5px}" +
    "table{width:100%;border-collapse:collapse;table-layout:fixed}" +
    ".tabela-da-grade{font-size:8px;margin-bottom:14px}" +
    ".tabela-da-grade th,.tabela-da-grade td{border:1px solid #999;" +
    "padding:3px 2px;text-align:center;overflow-wrap:normal;" +
    "word-break:normal;hyphens:none;vertical-align:middle}" +
    ".tabela-da-grade th{background:#e8eef5}" +
    ".tabela-da-grade td.nome{text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".tabela-da-grade td.funcao{text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".tabela-da-grade .fim-de-semana{background:#eee}" +
    ".tabela-da-grade .totais td{font-weight:bold}" +
    ".titulo-da-grade{page-break-after:avoid}" +
    ".bloco-da-grade{page-break-inside:avoid;break-inside:avoid}" +
    "</style></head><body><h1>Refeições — " + nomeDoMes + "</h1>" +
    tabelaDaGradeDeRefeicoesParaImpressao("Almoço", "almoco") +
    tabelaDaGradeDeRefeicoesParaImpressao("Café", "cafe") +
    "</body></html>";
  var janela = window.open("", "_blank");
  janela.document.write(html);
  janela.document.close();
  janela.print();
}

function desenharTelaDeRefeicoes() {
  var mes = mesDasRefeicoes();
  var totais = totaisDoMesDasRefeicoes(mes);
  var precos = precosDasRefeicoes();
  var nomeDoMes = new Date(mes + "-15T12:00:00")
    .toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  return '<div class="cabecalho-da-tela"><h1>Refeições</h1>' +
    '<div class="acoes-do-estoque">' + desenharSeletorDeMoeda() +
    '<button class="botao-exportar" onclick="gerarDashboardDasRefeicoesEmPdf()">Dashboard em PDF</button>' +
    "</div></div>" +
    '<div id="resumo-das-refeicoes">' + desenharResumoDaSeguranca([
      { rotulo: "Almoços em " + nomeDoMes, valor: totais.almocos },
      { rotulo: "Cafés em " + nomeDoMes, valor: totais.cafes },
      { rotulo: "Medição do mês", valor: formatarDinheiro(totais.valor) },
      { rotulo: "Colaboradores na grade",
        valor: colaboradoresDaGradeDeRefeicoes().length }
    ]) + "</div>" +
  '<div id="painel-das-refeicoes">' + desenharPainelDasRefeicoes() + "</div>" +
  '<div class="formulario-de-entrada formulario-da-seguranca">' +
    campoDoNomeDoColaborador("campo-descricao", "campo-colaborador-das-refeicoes",
      "campo-matricula-das-refeicoes", "Colaborador para a grade") +
    '<button class="botao-registrar" onclick="registrarColaboradorDasRefeicoes()">Adicionar à grade</button>' +
    campoDaMatriculaDoColaborador("campo-colaborador-das-refeicoes",
      "campo-matricula-das-refeicoes") +
    campoComSugestoesDaAdministracao("campo-descricao", "campo-funcao-das-refeicoes",
      "Função", "Ex.: Pedreiro, Carpinteiro", "funcoesDosColaboradores") +
    seletoresDoMesDaGradeDeRefeicoes(mes) +
    '<label class="campo-de-dois">Preço do almoço (' + simboloDaMoeda() +
      ')<input id="campo-preco-do-almoco" type="number" min="0" step="any" value="' +
      (Number(precos.almoco) || 0) + '" onchange="salvarPrecosDasRefeicoes()"></label>' +
    '<label class="campo-de-dois">Preço do café (' + simboloDaMoeda() +
      ')<input id="campo-preco-do-cafe" type="number" min="0" step="any" value="' +
      (Number(precos.cafe) || 0) + '" onchange="salvarPrecosDasRefeicoes()"></label>' +
  "</div>" +
  "<p>Marque na grade quem almoçou e quem tomou café em cada dia. " +
  "Colaboradores já conhecidos do sistema entram na grade sozinhos.</p>" +
  desenharGradeDeRefeicoes();
}


// ===== 4. Engenharia: temas da disciplina =====

// Diferença em dias entre duas datas, sem contar a hora
function diasEntreDatasDaEngenharia(dataInicial, dataFinal) {
  var inicio = new Date(String(dataInicial || "").slice(0, 10) + "T12:00:00");
  var fim = new Date(String(dataFinal || "").slice(0, 10) + "T12:00:00");
  if (isNaN(inicio) || isNaN(fim)) return 0;
  return Math.round((fim - inicio) / 86400000);
}

// Data somando dias, para os rompimentos previstos
function somarDiasNaDataDaEngenharia(data, dias) {
  var resultado = new Date(String(data || "").slice(0, 10) + "T12:00:00");
  if (isNaN(resultado)) return "";
  resultado.setDate(resultado.getDate() + dias);
  return resultado.getFullYear() + "-" +
    String(resultado.getMonth() + 1).padStart(2, "0") + "-" +
    String(resultado.getDate()).padStart(2, "0");
}

// Campo de seleção do formulário da Engenharia
function campoDeSelecaoDaEngenharia(classeDoCampo, idDoCampo, rotulo, opcoes, valorEscolhido) {
  return '<label class="' + classeDoCampo + '">' + rotulo +
    '<select id="' + idDoCampo + '">' + opcoes.map(function (opcao) {
      return "<option" + (opcao == valorEscolhido ? " selected" : "") + ">" +
        escaparTexto(opcao) + "</option>";
    }).join("") + "</select></label>";
}

// Cabeçalho da tela com o botão do dashboard em PDF
function cabecalhoDaEngenharia(titulo, funcaoDoPdf, comMoeda) {
  return '<div class="cabecalho-da-tela"><h1>' + titulo + "</h1>" +
    '<div class="acoes-do-estoque">' + (comMoeda ? desenharSeletorDeMoeda() : "") +
    '<button class="botao-exportar" onclick="' + funcaoDoPdf +
    '()">Dashboard em PDF</button></div></div>';
}

// ===== Cronograma em gráfico de Gantt =====

// Situação da etapa pelo progresso e pelo prazo
function situacaoDaEtapaDoCronograma(etapa) {
  var progresso = progressoDaEtapaDoCronograma(etapa);
  if (progresso >= 99.95) return "Concluída";
  if (etapa.fim && etapa.fim < dataDeHoje()) return "Atrasada";
  if (progresso > 0) return "Em andamento";
  return "Não iniciada";
}

// Dias de atraso da etapa, zero se estiver no prazo
function diasDeAtrasoDaEtapa(etapa) {
  if (situacaoDaEtapaDoCronograma(etapa) != "Atrasada") return 0;
  return diasEntreDatasDaEngenharia(etapa.fim, dataDeHoje());
}

// Avanço da obra ponderado pelo peso de cada etapa
function avancoDoCronograma(etapas) {
  return etapas.filter(function (etapa) {
    return String(etapa.item || "").indexOf(".") == -1;
  }).reduce(function (total, etapa) {
    return total + concluidoDaEtapaDoCronograma(etapa, etapas);
  }, 0);
}


// Duração da etapa em dias úteis
function duracaoEmDiasUteisDaEtapa(etapa) {
  if (!etapa.inicio || !etapa.fim || etapa.fim < etapa.inicio) return 0;
  var cursor = new Date(etapa.inicio + "T12:00:00");
  var ultimoDia = new Date(etapa.fim + "T12:00:00");
  var diasUteis = 0;
  while (cursor <= ultimoDia) {
    if (cursor.getDay() != 0 && cursor.getDay() != 6) diasUteis++;
    cursor.setDate(cursor.getDate() + 1);
  }
  return diasUteis;
}

// Etapa resumo é a que tem outras etapas abaixo do item dela
function etapaEhResumoDoCronograma(etapa, etapas) {
  if (!etapa.item) return false;
  return etapas.some(function (outraEtapa) {
    return outraEtapa !== etapa &&
      String(outraEtapa.item || "").indexOf(String(etapa.item) + ".") == 0;
  });
}

// Nível da etapa pelo item, para recuar o nome
function nivelDaEtapaDoCronograma(etapa) {
  return Math.max(String(etapa.item || "").split(".").filter(Boolean).length - 1, 0);
}

// Predecessoras digitadas como itens separados por vírgula
function predecessorasDaEtapaDoCronograma(etapa) {
  return String(etapa.predecessoras || "").split(/[,;\s]+/).filter(Boolean);
}

// Troca a escala de tempo do Gantt: dias, semanas ou meses
function trocarEscalaDoCronograma(escalaEscolhida) {
  estado.escalaDoCronograma = escalaEscolhida;
  desenharTela();
}

// Amplia a escala de tempo do cronograma
function ampliarCronograma() {
  estado.escalaDoCronograma = estado.escalaDoCronograma == "meses"
    ? "semanas" : "dias";
  desenharTela();
}

// Reduz a escala de tempo do cronograma
function reduzirCronograma() {
  estado.escalaDoCronograma = estado.escalaDoCronograma == "dias"
    ? "semanas" : "meses";
  desenharTela();
}

// Rola o cronograma até a linha de hoje
function rolarCronogramaParaHoje() {
  var rolagem = document.getElementById("rolagem-do-cronograma");
  if (!rolagem) return;
  rolagem.scrollLeft = Math.max(
    Number(rolagem.dataset.posicaoDeHoje || 0) - 240, 0);
}

// Rola o cronograma para o período anterior ou próximo
function rolarCronograma(direcaoDaRolagem) {
  var rolagem = document.getElementById("rolagem-do-cronograma");
  if (!rolagem) return;
  rolagem.scrollBy({ left: direcaoDaRolagem * rolagem.clientWidth * 0.8,
    behavior: "smooth" });
}

// Liga e desliga o destaque do caminho crítico
function alternarCaminhoCriticoDoCronograma() {
  estado.mostrarCaminhoCritico = !estado.mostrarCaminhoCritico;
  desenharTela();
}

// Guarda as datas atuais como linha de base de comparação
function salvarLinhaDeBaseDoCronograma() {
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  etapas.forEach(function (etapa) {
    etapa.linhaDeBaseInicio = etapa.inicio;
    etapa.linhaDeBaseFim = etapa.fim;
  });
  salvarRegistrosDaAdministracao("etapasDoCronograma", etapas);
  estado.mostrarLinhaDeBase = true;
  desenharTela();
}

// Arrastar o Gantt com a mãozinha rola o tempo para os lados
function iniciarArrastoDoGantt(evento) {
  if (!evento.target.closest(".area-da-barra-do-gantt")) return;
  var rolagem = document.getElementById("rolagem-do-cronograma");
  if (!rolagem) return;
  var posicaoInicial = evento.clientX;
  var rolagemInicial = rolagem.scrollLeft;
  var arrastou = false;
  function moverGantt(eventoDoMovimento) {
    var diferenca = eventoDoMovimento.clientX - posicaoInicial;
    if (Math.abs(diferenca) > 4) arrastou = true;
    rolagem.scrollLeft = rolagemInicial - diferenca;
  }
  function soltarGantt(eventoDoMovimento) {
    document.removeEventListener("mousemove", moverGantt);
    document.removeEventListener("mouseup", soltarGantt);
    if (arrastou) estado.ignorarProximoCliqueDoCronograma = true;
  }
  document.addEventListener("mousemove", moverGantt);
  document.addEventListener("mouseup", soltarGantt);
}

// O Gantt preenche a largura da tela, sem sobrar espaço vazio
function ajustarLarguraDoGantt() {
  var rolagem = document.getElementById("rolagem-do-cronograma");
  if (!rolagem) return;
  var larguraMinima = Math.max(
    rolagem.clientWidth - larguraDaTabelaDoCronograma(), 0);
  rolagem.querySelectorAll(".area-da-barra-do-gantt").forEach(
    function (area) {
      if (area.offsetWidth < larguraMinima) {
        area.style.width = larguraMinima + "px";
      }
    });
  // Ao abrir, nasce no índice 1; depois mantém onde você rolou
  if (estado.rolagemDoCronograma != null) {
    rolagem.scrollLeft = estado.rolagemDoCronograma;
    rolagem.scrollTop = estado.rolagemVerticalDoCronograma || 0;
  } else {
    rolagem.scrollLeft = Math.max(
      Number(rolagem.dataset.posicaoDoIndiceUm || 0) -
        larguraDaTabelaDoCronograma() - 40, 0);
  }
}

// Larguras guardadas das colunas da tabela do cronograma
function largurasDasColunasDoCronograma() {
  var padrao = { selecao: 34, indice: 56, nome: 182, inicio: 104, fim: 104, porcentagem: 84, concluido: 96 };
  try {
    var guardadas = JSON.parse(
      localStorage.getItem("largurasDasColunasDoCronogramaV4") || "{}");
    Object.keys(padrao).forEach(function (coluna) {
      if (Number(guardadas[coluna]) >= 34) padrao[coluna] = Number(guardadas[coluna]);
    });
  } catch (erro) { /* sem larguras guardadas, vale o padrão */ }
  return padrao;
}

// Largura total da tabela da esquerda do cronograma
function larguraDaTabelaDoCronograma() {
  var larguraGuardada = Number(
    localStorage.getItem("larguraDaTabelaDoCronogramaV5"));
  if (larguraGuardada >= 0 && localStorage.getItem(
      "larguraDaTabelaDoCronogramaV5") != null) return larguraGuardada;
  var larguras = largurasDasColunasDoCronograma();
  return larguras.selecao + larguras.indice + larguras.nome +
    larguras.inicio + larguras.fim + (larguras.porcentagem || 84) + (larguras.concluido || 96);
}

// Arrastar a borda da coluna muda a largura dela
function iniciarArrastoDaColunaDoCronograma(evento, coluna) {
  evento.preventDefault();
  evento.stopPropagation();
  var agora = Date.now();
  if (estado.ultimaColunaClicada == coluna &&
      agora - (estado.ultimoCliqueNaColuna || 0) < 450) {
    estado.ultimoCliqueNaColuna = 0;
    ajustarColunaAoConteudoDoCronograma(coluna);
    return;
  }
  estado.ultimaColunaClicada = coluna;
  estado.ultimoCliqueNaColuna = agora;
  var grade = document.querySelector(".grade-do-gantt");
  if (!grade) return;
  var larguras = largurasDasColunasDoCronograma();
  var posicaoInicial = evento.clientX;
  var larguraInicial = larguras[coluna];
  var quadroPendente = null;
  grade.classList.add("arrastando-coluna-do-gantt");
  function aplicarColuna() {
    quadroPendente = null;
    grade.style.setProperty("--coluna-" + coluna + "-do-gantt",
      larguras[coluna] + "px");
    var totalDaTabela = larguras.selecao + larguras.indice + larguras.nome +
      larguras.inicio + larguras.fim + (larguras.porcentagem || 84) + (larguras.concluido || 96);
    grade.style.setProperty(
      "--largura-da-tabela-do-gantt", totalDaTabela + "px");
    var quadro = document.querySelector(".quadro-do-gantt");
    if (quadro) {
      quadro.style.setProperty(
        "--largura-da-tabela-do-gantt", totalDaTabela + "px");
    }
  }
  function moverColuna(eventoDoMovimento) {
    var larguraMinima = { indice: 64, nome: 90, inicio: 92, fim: 92, porcentagem: 64, concluido: 72 }[coluna] || 44;
    larguras[coluna] = Math.min(Math.max(
      larguraInicial + eventoDoMovimento.clientX - posicaoInicial,
      larguraMinima), 520);
    if (!quadroPendente) {
      quadroPendente = requestAnimationFrame(aplicarColuna);
    }
  }
  function soltarColuna() {
    document.removeEventListener("mousemove", moverColuna);
    document.removeEventListener("mouseup", soltarColuna);
    if (quadroPendente) cancelAnimationFrame(quadroPendente);
    grade.classList.remove("arrastando-coluna-do-gantt");
    localStorage.setItem("largurasDasColunasDoCronogramaV4",
      JSON.stringify(larguras));
    localStorage.setItem("larguraDaTabelaDoCronogramaV5",
      larguras.selecao + larguras.indice + larguras.nome +
        larguras.inicio + larguras.fim + (larguras.porcentagem || 84) + (larguras.concluido || 96));
    desenharTela();
  }
  document.addEventListener("mousemove", moverColuna);
  document.addEventListener("mouseup", soltarColuna);
}

// Menor largura da tabela e folga que sobra para o gráfico
var larguraMinimaDoDivisor = 0;

function larguraMaximaDoDivisor() {
  var larguras = largurasDasColunasDoCronograma();
  return larguras.selecao + larguras.indice + larguras.nome +
    larguras.inicio + larguras.fim + (larguras.porcentagem || 84) + (larguras.concluido || 96);
}

// Muda a largura da tabela, esticando as colunas na mesma proporção
function aplicarLarguraDaTabelaDoCronograma(totalNovo, larguras) {
  if (larguras) {
    localStorage.setItem("largurasDasColunasDoCronogramaV4",
      JSON.stringify(larguras));
  }
  localStorage.setItem("larguraDaTabelaDoCronogramaV5", totalNovo);
  desenharTela();
}

// Arrastar a barra: uma linha-guia segue o mouse e a tela muda ao soltar
function iniciarArrastoDoDivisorDoCronograma(evento) {
  if (evento.button != 0) return;
  evento.preventDefault();
  var quadro = document.querySelector(".quadro-do-gantt");
  if (!quadro) return;
  var guia = quadro.querySelector(".guia-do-divisor-do-gantt");
  var larguraInicial = Math.min(
    larguraDaTabelaDoCronograma(), larguraMaximaDoDivisor());
  var posicaoInicial = evento.clientX;
  var totalNovo = larguraInicial;
  function moverDivisor(eventoDoMovimento) {
    totalNovo = Math.min(Math.max(
      larguraInicial + eventoDoMovimento.clientX - posicaoInicial,
      larguraMinimaDoDivisor), larguraMaximaDoDivisor());
    quadro.style.setProperty(
      "--largura-da-tabela-do-gantt", totalNovo + "px");
    var interno = quadro.querySelector(".quadro-interno-do-gantt");
    if (interno) {
      interno.style.setProperty(
        "--largura-da-tabela-do-gantt", totalNovo + "px");
    }
    var grade = quadro.querySelector(".grade-do-gantt");
    if (grade) {
      grade.style.setProperty(
        "--largura-da-tabela-do-gantt", totalNovo + "px");
    }
  }
  function soltarDivisor() {
    document.removeEventListener("mousemove", moverDivisor);
    document.removeEventListener("mouseup", soltarDivisor);
    document.body.style.cursor = "";
    guia.style.display = "none";
    if (totalNovo != larguraInicial) {
      aplicarLarguraDaTabelaDoCronograma(totalNovo);
    }
  }
  document.body.style.cursor = "col-resize";
  document.addEventListener("mousemove", moverDivisor);
  document.addEventListener("mouseup", soltarDivisor);
}

// Setinhas da barra: recolhem a tabela ou o gráfico; a oposta desfaz
function recolherPeloDivisorDoCronograma(direcao) {
  var atual = larguraDaTabelaDoCronograma();
  var minima = larguraMinimaDoDivisor;
  var maxima = larguraMaximaDoDivisor();
  var recolhida = atual <= minima + 1 || atual >= maxima - 1;
  var paraOLadoRecolhido = direcao < 0 ? atual <= minima + 1 : atual >= maxima - 1;
  if (paraOLadoRecolhido) return;
  if (recolhida) {
    var anterior = estado.larguraAnteriorDoCronograma;
    if (anterior) {
      aplicarLarguraDaTabelaDoCronograma(anterior.total, anterior.larguras);
    } else {
      restaurarLarguraDaTabelaDoCronograma();
    }
    return;
  }
  estado.larguraAnteriorDoCronograma = {
    total: atual, larguras: largurasDasColunasDoCronograma() };
  aplicarLarguraDaTabelaDoCronograma(direcao < 0 ? minima : maxima);
}

// Dois cliques na divisória voltam a tabela ao padrão
function restaurarLarguraDaTabelaDoCronograma() {
  localStorage.removeItem("largurasDasColunasDoCronogramaV4");
  localStorage.removeItem("larguraDaTabelaDoCronogramaV5");
  desenharTela();
}

// Dois cliques na divisória ajustam a coluna ao conteúdo
function ajustarColunaAoConteudoDoCronograma(coluna) {
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  var titulos = { indice: "Índice", nome: "Nome",
    inicio: "Data inicial", fim: "Data final", porcentagem: "Peso", concluido: "Concluído" };
  var textos = [titulos[coluna] || ""];
  var recuoMaximoDoNome = 0;
  etapas.forEach(function (etapa) {
    if (coluna == "indice") textos.push(String(etapa.item || ""));
    if (coluna == "nome") {
      var recuoDoNome = nivelDaEtapaDoCronograma(etapa) * 12;
      textos.push(String(etapa.etapa || ""));
      recuoMaximoDoNome = Math.max(recuoMaximoDoNome, recuoDoNome);
    }
    if (coluna == "inicio") textos.push(formatarData(etapa.inicio) + "  📅");
    if (coluna == "fim") textos.push(formatarData(etapa.fim) + "  📅");
    if (coluna == "porcentagem") textos.push("100,0%");
    if (coluna == "concluido") textos.push("100%");
  });
  var medidor = document.createElement("canvas").getContext("2d");
  medidor.font = "700 13px system-ui, sans-serif";
  var maior = textos.reduce(function (atual, texto) {
    return Math.max(atual, medidor.measureText(texto).width);
  }, 0);
  var larguras = largurasDasColunasDoCronograma();
  var folgaDaColuna = coluna == "nome"
    ? recuoMaximoDoNome + 52
    : (coluna == "inicio" || coluna == "fim" ? 14 : 28);
  larguras[coluna] = Math.min(Math.max(
    Math.ceil(maior) + folgaDaColuna, 64), 520);
  localStorage.setItem("largurasDasColunasDoCronogramaV4",
    JSON.stringify(larguras));
  localStorage.setItem("larguraDaTabelaDoCronogramaV5",
    larguras.selecao + larguras.indice + larguras.nome +
      larguras.inicio + larguras.fim + (larguras.porcentagem || 84) + (larguras.concluido || 96));
  desenharTela();
}

// Alcinha de arrastar na borda direita da coluna do cabeçalho
function alcinhaDaColunaDoCronograma(coluna) {
  return '<span class="alcinha-da-coluna-do-gantt" ' +
    'title="Arraste para ajustar a coluna" ' +
    'onmousedown="iniciarArrastoDaColunaDoCronograma(event, \'' +
    coluna + '\')" ondblclick="ajustarColunaAoConteudoDoCronograma(\'' +
    coluna + '\')"></span>';
}

// Marca ou desmarca a etapa clicada no Gantt, para poder excluir
function selecionarEtapaDoCronograma(posicaoDaEtapa) {
  if (estado.modoDeDependenciaDoCronograma) {
    clicarParaDependenciaDoCronograma(posicaoDaEtapa);
    return;
  }
  if (estado.ignorarProximoCliqueDoCronograma) {
    estado.ignorarProximoCliqueDoCronograma = false;
    return;
  }
  var selecionadas = estado.etapasSelecionadasDoCronograma || [];
  var posicaoNaLista = selecionadas.indexOf(posicaoDaEtapa);
  if (posicaoNaLista == -1) selecionadas.push(posicaoDaEtapa);
  else selecionadas.splice(posicaoNaLista, 1);
  estado.etapasSelecionadasDoCronograma = selecionadas;
  desenharTela();
}

// Marca ou desmarca todas as etapas do Gantt de uma vez
function selecionarTodasEtapasDoCronograma() {
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  estado.etapasSelecionadasDoCronograma =
    (estado.etapasSelecionadasDoCronograma || []).length == etapas.length
      ? [] : etapas.map(function (etapa, posicao) { return posicao; });
  desenharTela();
}

// Adiciona uma tarefa nova direto no cronograma
function adicionarTarefaDoCronograma() {
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  etapas.push({
    item: String(etapas.length + 1), etapa: "Nova tarefa",
    disciplina: "", peso: 0, quantidadePrevista: 0, progresso: 0,
    inicio: dataDeHoje(), fim: dataDeHoje(),
    predecessoras: "", marco: "Não", responsavel: "", obra: "",
    dataEHora: new Date().toISOString()
  });
  salvarRegistrosDaAdministracao("etapasDoCronograma", etapas);
  estado.etapasSelecionadasDoCronograma = [];
  desenharTela();
}

// Adiciona subatividade abaixo da tarefa, com o próximo índice dela
function adicionarSubatividadeDoCronograma(posicaoDaTarefa) {
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  var tarefa = etapas[posicaoDaTarefa];
  if (!tarefa) return;
  var indiceDaTarefa = String(tarefa.item || (posicaoDaTarefa + 1));
  var nivelDaTarefa = indiceDaTarefa.split(".").length;
  var maiorFilho = 0;
  etapas.forEach(function (etapa) {
    var partes = String(etapa.item || "").split(".");
    if (partes.length == nivelDaTarefa + 1 &&
        String(etapa.item).indexOf(indiceDaTarefa + ".") == 0) {
      maiorFilho = Math.max(maiorFilho, Number(partes[partes.length - 1]) || 0);
    }
  });
  etapas.splice(posicaoDaTarefa + 1, 0, {
    item: indiceDaTarefa + "." + (maiorFilho + 1),
    etapa: "Nova subatividade", disciplina: tarefa.disciplina || "",
    peso: 0, quantidadePrevista: 0, progresso: 0,
    inicio: tarefa.inicio || dataDeHoje(), fim: tarefa.fim || dataDeHoje(),
    predecessoras: "", marco: "Não",
    responsavel: tarefa.responsavel || "", obra: tarefa.obra || "",
    dataEHora: new Date().toISOString()
  });
  salvarRegistrosDaAdministracao("etapasDoCronograma", etapas);
  estado.etapasSelecionadasDoCronograma = [];
  desenharTela();
}

// Exclui as tarefas selecionadas no Gantt, com confirmação
function excluirTarefaDoCronograma() {
  var selecionadas = (estado.etapasSelecionadasDoCronograma || []).slice()
    .sort(function (a, b) { return b - a; });
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  if (!selecionadas.length) {
    alert("Marque a caixinha de uma tarefa para selecionar.");
    return;
  }
  var pergunta = selecionadas.length == 1
    ? "Excluir a tarefa " + etapas[selecionadas[0]].etapa + "?"
    : "Excluir " + selecionadas.length + " tarefas selecionadas?";
  if (!confirm(pergunta)) return;
  selecionadas.forEach(function (posicao) { etapas.splice(posicao, 1); });
  salvarRegistrosDaAdministracao("etapasDoCronograma", etapas);
  estado.etapasSelecionadasDoCronograma = [];
  desenharTela();
}

// Edita índice, nome ou datas direto na tabela da esquerda do Gantt
// Pai abrange as subatividades: começa na menor e termina na maior data
function recalcularDatasDosPaisDoCronograma(etapas) {
  var ordenadas = etapas.slice().sort(function (a, b) {
    return String(b.item || "").split(".").length -
      String(a.item || "").split(".").length;
  });
  ordenadas.forEach(function (etapa) {
    var filhos = etapas.filter(function (outra) {
      return String(outra.item || "").indexOf(
        String(etapa.item) + ".") == 0;
    });
    if (!filhos.length) return;
    etapa.inicio = filhos.reduce(function (menor, filho) {
      return filho.inicio < menor ? filho.inicio : menor;
    }, filhos[0].inicio);
    etapa.fim = filhos.reduce(function (maior, filho) {
      return filho.fim > maior ? filho.fim : maior;
    }, filhos[0].fim);
  });
}

function editarEtapaDoCronograma(campo, posicaoDaEtapa, valorNovo) {
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  var etapa = etapas[posicaoDaEtapa];
  if (!etapa) return;
  var valorLimpo = String(valorNovo || "").trim();
  if (!valorLimpo) { desenharTela(); return; }
  if (campo == "inicio" && etapa.fim && valorLimpo > etapa.fim) {
    alert("A data inicial não pode ser depois da data final.");
    desenharTela();
    return;
  }
  if (campo == "fim" && etapa.inicio && valorLimpo < etapa.inicio) {
    alert("A data final não pode ser antes da data inicial.");
    desenharTela();
    return;
  }
  if (campo == "inicio" && etapa[campo]) {
    var diasMovidos = diasEntreDatasDaEngenharia(etapa[campo], valorLimpo);
    var filhosDaEtapa = etapas.filter(function (outra) {
      return String(outra.item || "").indexOf(
        String(etapa.item) + ".") == 0;
    });
    if (filhosDaEtapa.length && diasMovidos != 0) {
      filhosDaEtapa.forEach(function (filho) {
        filho.inicio = somarDiasNaDataDaEngenharia(
          filho.inicio, diasMovidos);
        filho.fim = somarDiasNaDataDaEngenharia(filho.fim, diasMovidos);
      });
    }
  }
  etapa[campo] = valorLimpo;
  recalcularDatasDosPaisDoCronograma(etapas);
  salvarRegistrosDaAdministracao("etapasDoCronograma", etapas);
  desenharTela();
}

// Etapas do caminho mais longo pelas predecessoras
function itensDoCaminhoCriticoDoCronograma(etapas) {
  var porItem = {};
  etapas.forEach(function (etapa) {
    if (etapa.item) porItem[String(etapa.item)] = etapa;
  });
  var memoria = {};
  function caminhoAte(etapa) {
    var item = String(etapa.item || etapa.etapa);
    if (memoria[item]) return memoria[item];
    var melhor = { duracao: 0, itens: [] };
    var dependencias = predecessorasDaEtapaDoCronograma(etapa);
    var partesDoIndice = String(etapa.item).split(".");
    if (partesDoIndice.length > 1) {
      var indiceDaMae = partesDoIndice.slice(0, -1).join(".");
      if (dependencias.indexOf(indiceDaMae) == -1) {
        dependencias.push(indiceDaMae);
      }
    }
    dependencias.forEach(function (itemAnterior) {
      var anterior = porItem[itemAnterior];
      if (!anterior) return;
      var caminhoAnterior = caminhoAte(anterior);
      if (caminhoAnterior.duracao > melhor.duracao) melhor = caminhoAnterior;
    });
    memoria[item] = {
      duracao: melhor.duracao + Math.max(duracaoEmDiasUteisDaEtapa(etapa), 1),
      itens: melhor.itens.concat([item])
    };
    return memoria[item];
  }
  var caminhoFinal = { duracao: 0, itens: [] };
  etapas.forEach(function (etapa) {
    var caminho = caminhoAte(etapa);
    if (caminho.duracao > caminhoFinal.duracao) caminhoFinal = caminho;
  });
  return caminhoFinal.itens;
}

// Colunas da tabela de etapas do cronograma
function colunasDoCronograma() {
  return [
    colunaDeTextoDaSeguranca("item", "Índice"),
    colunaDeTextoDaSeguranca("etapa", "Etapa"),
    colunaDeTextoDaSeguranca("disciplina", "Disciplina"),
    colunaDeNumeroDaSeguranca("peso", "Peso (%)"),
    colunaDeNumeroDaSeguranca("quantidadePrevista", "Qtd. prevista"),
    { campo: "percentualDeAvancoDoRdo", nome: "% de Avanço (RDO)",
      valorDoFiltro: function (linha) {
        return avancoDoServicoNosRdos(linha.registro);
      },
      valorDaOrdenacao: function (linha) {
        return avancoDoServicoNosRdos(linha.registro);
      } },
    { campo: "progresso", nome: "Progresso (%)",
      valorDoFiltro: function (linha) {
        return String(Math.round(progressoDaEtapaDoCronograma(linha.registro)));
      },
      valorDaOrdenacao: function (linha) {
        return progressoDaEtapaDoCronograma(linha.registro);
      } },
    colunaDeDataDaSeguranca("inicio", "Início"),
    colunaDeDataDaSeguranca("fim", "Fim"),
    { campo: "duracaoCalculada", nome: "Duração (dias úteis)",
      valorDoFiltro: function (linha) {
        return String(duracaoEmDiasUteisDaEtapa(linha.registro));
      },
      valorDaOrdenacao: function (linha) {
        return duracaoEmDiasUteisDaEtapa(linha.registro);
      } },
    colunaDeTextoDaSeguranca("predecessoras", "Predecessoras"),
    colunaDeTextoDaSeguranca("marco", "Marco"),
    { campo: "situacaoCalculada", nome: "Situação",
      valorDoFiltro: function (linha) {
        return situacaoDaEtapaDoCronograma(linha.registro);
      },
      valorDaOrdenacao: function (linha) {
        return situacaoDaEtapaDoCronograma(linha.registro);
      } },
    { campo: "atrasoCalculado", nome: "Atraso (dias)",
      valorDoFiltro: function (linha) {
        return String(diasDeAtrasoDaEtapa(linha.registro));
      },
      valorDaOrdenacao: function (linha) {
        return diasDeAtrasoDaEtapa(linha.registro);
      } },
    colunaDeTextoDaSeguranca("responsavel", "Responsável"),
    colunaDeTextoDaSeguranca("obra", "Obra")
  ];
}

// Gráfico de Gantt com tabela à esquerda
// Arrastar a barra muda as datas; soltar sobre outra cria dependência
function iniciarArrastoDaBarraDoCronograma(evento, posicaoDaEtapa) {
  if (evento.button != 0) return;
  if (estado.modoDeDependenciaDoCronograma) {
    evento.preventDefault();
    evento.stopPropagation();
    var linhaOrigem = evento.currentTarget.closest(".linha-do-gantt");
    function soltarDependencia(eventoDoMovimento) {
      document.removeEventListener("mouseup", soltarDependencia);
      var alvo = document.elementFromPoint(
        eventoDoMovimento.clientX, eventoDoMovimento.clientY);
      var linhaAlvo = alvo ? alvo.closest(".linha-do-gantt") : null;
      estado.modoDeDependenciaDoCronograma = false;
      if (!linhaAlvo || linhaAlvo == linhaOrigem) {
        desenharTela();
        return;
      }
      estado.dependenteDoCronograma = Number(linhaAlvo.dataset.posicao);
      clicarParaDependenciaDoCronograma(posicaoDaEtapa);
    }
    document.addEventListener("mouseup", soltarDependencia);
    return;
  }
  evento.preventDefault();
  evento.stopPropagation();
  var escala = estado.escalaDoCronograma || "semanas";
  var larguraPorDia = escala == "dias" ? 34 : escala == "meses" ? 5 : 14;
  var posicaoInicial = evento.clientX;
  var barra = evento.currentTarget;
  var esquerdaInicial = parseFloat(barra.style.left) || 0;
  function moverBarra(eventoDoMovimento) {
    barra.style.left = (esquerdaInicial +
      eventoDoMovimento.clientX - posicaoInicial) + "px";
  }
  function soltarBarra(eventoDoMovimento) {
    document.removeEventListener("mousemove", moverBarra);
    document.removeEventListener("mouseup", soltarBarra);
    var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
    var etapa = etapas[posicaoDaEtapa];
    if (!etapa) { desenharTela(); return; }
    barra.style.display = "none";
    var alvo = document.elementFromPoint(
      eventoDoMovimento.clientX, eventoDoMovimento.clientY);
    barra.style.display = "";
    var linhaAlvo = alvo ? alvo.closest(".linha-do-gantt") : null;
    var posicaoAlvo = linhaAlvo
      ? Number(linhaAlvo.dataset.posicao) : posicaoDaEtapa;
    if (posicaoAlvo != posicaoDaEtapa && etapas[posicaoAlvo]) {
      var dependente = etapas[posicaoAlvo];
      var predecessoras = predecessorasDaEtapaDoCronograma(dependente);
      if (predecessoras.indexOf(String(etapa.item)) == -1) {
        predecessoras.push(String(etapa.item));
        dependente.predecessoras = predecessoras.join(", ");
      }
      var duracao = diasEntreDatasDaEngenharia(
        dependente.inicio, dependente.fim);
      dependente.inicio = somarDiasNaDataDaEngenharia(etapa.fim, 1);
      dependente.fim = somarDiasNaDataDaEngenharia(
        dependente.inicio, duracao);
      recalcularDatasDosPaisDoCronograma(etapas);
      salvarRegistrosDaAdministracao("etapasDoCronograma", etapas);
      desenharTela();
      return;
    }
    var diasMovidos = Math.round(
      (eventoDoMovimento.clientX - posicaoInicial) / larguraPorDia);
    if (diasMovidos != 0) {
      etapa.inicio = somarDiasNaDataDaEngenharia(etapa.inicio, diasMovidos);
      etapa.fim = somarDiasNaDataDaEngenharia(etapa.fim, diasMovidos);
      etapas.forEach(function (filho) {
        var segueAEta = String(etapa.item) == "1"
          ? filho != etapa
          : String(filho.item || "").indexOf(
              String(etapa.item) + ".") == 0;
        if (segueAEta) {
          filho.inicio = somarDiasNaDataDaEngenharia(
            filho.inicio, diasMovidos);
          filho.fim = somarDiasNaDataDaEngenharia(filho.fim, diasMovidos);
        }
      });
      etapas.forEach(function (outra) {
        if (predecessorasDaEtapaDoCronograma(outra)
            .indexOf(String(etapa.item)) != -1) {
          var duracaoDaOutra = diasEntreDatasDaEngenharia(
            outra.inicio, outra.fim);
          outra.inicio = somarDiasNaDataDaEngenharia(etapa.fim, 1);
          outra.fim = somarDiasNaDataDaEngenharia(
            outra.inicio, duracaoDaOutra);
        }
      });
      recalcularDatasDosPaisDoCronograma(etapas);
      salvarRegistrosDaAdministracao("etapasDoCronograma", etapas);
    }
    desenharTela();
  }
  document.addEventListener("mousemove", moverBarra);
  document.addEventListener("mouseup", soltarBarra);
}

// Botão liga o modo: clica na dependente, depois na predecessora
function adicionarDependenciaDoCronograma() {
  estado.modoDeDependenciaDoCronograma = true;
  estado.dependenteDoCronograma = null;
  desenharTela();
}

function clicarParaDependenciaDoCronograma(posicaoDaEtapa) {
  if (estado.dependenteDoCronograma == null) {
    estado.dependenteDoCronograma = posicaoDaEtapa;
    estado.etapasSelecionadasDoCronograma = [];
    desenharTela();
    return;
  }
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  var dependente = etapas[estado.dependenteDoCronograma];
  var predecessora = etapas[posicaoDaEtapa];
  estado.modoDeDependenciaDoCronograma = false;
  estado.dependenteDoCronograma = null;
  if (!dependente || !predecessora || dependente == predecessora) {
    desenharTela();
    return;
  }
  var predecessoras = predecessorasDaEtapaDoCronograma(dependente);
  if (predecessoras.indexOf(String(predecessora.item)) == -1) {
    predecessoras.push(String(predecessora.item));
    dependente.predecessoras = predecessoras.join(", ");
  }
  var duracao = diasEntreDatasDaEngenharia(
    dependente.inicio, dependente.fim);
  dependente.inicio = somarDiasNaDataDaEngenharia(predecessora.fim, 1);
  dependente.fim = somarDiasNaDataDaEngenharia(
    dependente.inicio, duracao);
  recalcularDatasDosPaisDoCronograma(etapas);
  salvarRegistrosDaAdministracao("etapasDoCronograma", etapas);
  desenharTela();
}

// Remove as dependências das tarefas selecionadas
function excluirDependenciaDoCronograma() {
  var selecionadas = estado.etapasSelecionadasDoCronograma || [];
  if (!selecionadas.length) {
    alert("Selecione nas caixas de seleção as tarefas " +
      "cujas dependências você quer excluir.");
    return;
  }
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  selecionadas.forEach(function (posicao) {
    if (etapas[posicao]) etapas[posicao].predecessoras = "";
  });
  salvarRegistrosDaAdministracao("etapasDoCronograma", etapas);
  desenharTela();
}

// Volta tabela e rolagem do Gantt ao padrão
function voltarCronogramaAoPadrao() {
  localStorage.removeItem("largurasDasColunasDoCronogramaV4");
  localStorage.removeItem("larguraDaTabelaDoCronogramaV5");
  estado.rolagemDoCronograma = null;
  estado.rolagemVerticalDoCronograma = 0;
  desenharTela();
}

function desenharGanttDoCronograma(etapas) {
  var comDatas = etapas.filter(function (etapa) {
    return etapa.inicio && etapa.fim && etapa.fim >= etapa.inicio;
  });
  // Sem etapas, o Gantt aparece em branco ao redor de hoje
  if (!comDatas.length) {
    comDatas.push({ etapa: "", inicio: dataDeHoje(), fim: dataDeHoje(),
      progresso: 0, etapaVaziaDoGantt: true });
  }
  var ordenadas = comDatas.slice().sort(function (a, b) {
    if (a.item && b.item) {
      return String(a.item).localeCompare(String(b.item), "pt-BR",
        { numeric: true });
    }
    return String(a.inicio).localeCompare(String(b.inicio)) ||
      String(a.etapa || "").localeCompare(String(b.etapa || ""), "pt-BR");
  });
  var menorData = ordenadas.reduce(function (menor, etapa) {
    return etapa.inicio < menor ? etapa.inicio : menor;
  }, ordenadas[0].inicio);
  var maiorData = ordenadas.reduce(function (maior, etapa) {
    return etapa.fim > maior ? etapa.fim : maior;
  }, ordenadas[0].fim);
  var escala = estado.escalaDoCronograma || "semanas";
  var folga = escala == "dias" ? 180 : escala == "meses" ? 365 : 240;
  // A origem do gráfico fica fixa, para a linha de hoje não andar ao editar datas
  var inicioDoGrafico = estado.inicioDoGraficoDoCronograma;
  if (!inicioDoGrafico || menorData <
      somarDiasNaDataDaEngenharia(inicioDoGrafico, 30)) {
    inicioDoGrafico = somarDiasNaDataDaEngenharia(
      menorData < dataDeHoje() ? menorData : dataDeHoje(), -folga);
    estado.inicioDoGraficoDoCronograma = inicioDoGrafico;
  }
  var fimDoGrafico = somarDiasNaDataDaEngenharia(
    maiorData > dataDeHoje() ? maiorData : dataDeHoje(), folga);
  var totalDeDias = Math.max(diasEntreDatasDaEngenharia(
    inicioDoGrafico, fimDoGrafico) + 1, 1);
  var larguraPorDia = escala == "dias" ? 34 : escala == "meses" ? 5 : 14;
  var larguraDaArea = totalDeDias * larguraPorDia;
  var largurasDasColunas = largurasDasColunasDoCronograma();
  var larguraDaTabela = larguraDaTabelaDoCronograma();
  var alturaDaLinha = 34;
  var alturaDoCabecalho = 68;
  function posicaoDaData(data) {
    return diasEntreDatasDaEngenharia(inicioDoGrafico, data) * larguraPorDia;
  }
  // Faixas de fim de semana e linhas da grade,
  var dataInicial = new Date(inicioDoGrafico + "T12:00:00");
  var diasDesdeSegunda = (dataInicial.getDay() + 6) % 7;
  var passoDaGrade = larguraPorDia * (escala == "dias" ? 1 : 7);
  var fundoDaLinha = "background-image:" +
    "repeating-linear-gradient(to right, transparent 0, transparent " +
    (passoDaGrade - 1) + "px, var(--linha) " + (passoDaGrade - 1) +
    "px, var(--linha) " + passoDaGrade + "px)," +
    "repeating-linear-gradient(to right, transparent 0, transparent " +
    (larguraPorDia * 5) + "px, rgba(120,130,140,.13) " +
    (larguraPorDia * 5) + "px, rgba(120,130,140,.13) " +
    (larguraPorDia * 7) + "px);" +
    "background-position:" + (-diasDesdeSegunda * larguraPorDia) + "px 0";
  // Régua superior: meses
  var meses = "";
  var cursorDoMes = new Date(inicioDoGrafico.slice(0, 7) + "-01T12:00:00");
  while (cursorDoMes <= new Date(fimDoGrafico + "T12:00:00")) {
    var primeiroDoMes = cursorDoMes.getFullYear() + "-" +
      String(cursorDoMes.getMonth() + 1).padStart(2, "0") + "-01";
    var esquerdaDoMes = Math.max(posicaoDaData(primeiroDoMes), 0);
    var proximoMes = new Date(cursorDoMes);
    proximoMes.setMonth(proximoMes.getMonth() + 1);
    var primeiroDoProximoMes = proximoMes.getFullYear() + "-" +
      String(proximoMes.getMonth() + 1).padStart(2, "0") + "-01";
    var larguraDoMes = Math.max(Math.min(
      posicaoDaData(primeiroDoProximoMes), larguraDaArea) - esquerdaDoMes, 0);
    var rotuloDoMes = cursorDoMes.toLocaleDateString("pt-BR",
      { month: "long", year: "numeric" });
    meses += '<span class="mes-do-gantt" style="left:' + esquerdaDoMes +
      "px;width:" + larguraDoMes + 'px">' +
      escaparTexto(rotuloDoMes) + "</span>";
    cursorDoMes.setMonth(cursorDoMes.getMonth() + 1);
  }
  // Régua inferior: dias, semanas ou meses conforme a escala
  var marcas = "";
  var cursorDaMarca = new Date(inicioDoGrafico + "T12:00:00");
  if (escala == "semanas") {
    cursorDaMarca.setDate(cursorDaMarca.getDate() - diasDesdeSegunda);
  }
  if (escala == "meses") {
    cursorDaMarca = new Date(inicioDoGrafico.slice(0, 7) + "-01T12:00:00");
  }
  while (cursorDaMarca <= new Date(fimDoGrafico + "T12:00:00")) {
    var textoDaMarca = cursorDaMarca.getFullYear() + "-" +
      String(cursorDaMarca.getMonth() + 1).padStart(2, "0") + "-" +
      String(cursorDaMarca.getDate()).padStart(2, "0");
    var esquerdaDaMarca = Math.max(posicaoDaData(textoDaMarca), 0);
    var rotuloDaMarca = escala == "dias"
      ? "DSTQQSS"[cursorDaMarca.getDay()] + "<br>" +
        String(cursorDaMarca.getDate()).padStart(2, "0")
      : escala == "meses"
        ? cursorDaMarca.toLocaleDateString("pt-BR", { month: "short" })
          .replace(".", "")
        : String(cursorDaMarca.getDate()).padStart(2, "0") + "/" +
          String(cursorDaMarca.getMonth() + 1).padStart(2, "0");
    var larguraDaMarca = larguraPorDia *
      (escala == "dias" ? 1 : escala == "semanas" ? 7 : 30);
    marcas += '<span class="marca-do-gantt" style="left:' + esquerdaDaMarca +
      "px;width:" + larguraDaMarca + 'px">' +
      rotuloDaMarca + "</span>";
    if (escala == "dias") cursorDaMarca.setDate(cursorDaMarca.getDate() + 1);
    else if (escala == "semanas") cursorDaMarca.setDate(cursorDaMarca.getDate() + 7);
    else cursorDaMarca.setMonth(cursorDaMarca.getMonth() + 1);
  }
  // Linhas: tabela à esquerda e barra no tempo à direita
  var posicaoPorItem = {};
  ordenadas.forEach(function (etapa, posicao) {
    if (etapa.item) posicaoPorItem[String(etapa.item)] = posicao;
  });
  var itensCriticos = estado.mostrarCaminhoCritico
    ? itensDoCaminhoCriticoDoCronograma(ordenadas) : [];
  var linhas = ordenadas.filter(function (etapa) {
    return !etapa.etapaVaziaDoGantt;
  }).map(function (etapa) {
    var esquerda = posicaoDaData(etapa.inicio);
    var largura = Math.max((diasEntreDatasDaEngenharia(
      etapa.inicio, etapa.fim) + 1) * larguraPorDia, 8);
    var progresso = Math.round(progressoDaEtapaDoCronograma(etapa));
    var situacao = situacaoDaEtapaDoCronograma(etapa);
    var ehResumo = etapaEhResumoDoCronograma(etapa, ordenadas);
    var ehMarco = etapa.marco == "Sim";
    var recuo = nivelDaEtapaDoCronograma(etapa) * 12;
    var duracao = duracaoEmDiasUteisDaEtapa(etapa);
    var barra = "";
    var posicaoOriginal = etapas.indexOf(etapa);
    // Cor por nível, como tabulação: cada nível é uma cor distante
    var coresDosNiveis = ["#2563eb", "#f97316", "#16a34a",
      "#db2777", "#7c3aed", "#ca8a04"];
    var nivelDaBarra = nivelDaEtapaDoCronograma(etapa);
    var corDaBarra = coresDosNiveis[
      nivelDaBarra % coresDosNiveis.length];
    if (ehMarco && !ehResumo) {
      barra = '<div class="marco-do-gantt" style="left:' +
        (esquerda + larguraPorDia / 2 - 8) + 'px" title="' +
        escaparTexto(etapa.etapa) + ": " + formatarData(etapa.inicio) +
        '"></div>';
    } else if (ehResumo) {
      barra = '<div class="resumo-do-gantt" onmousedown="iniciarArrastoDaBarraDoCronograma(event, ' + posicaoOriginal + ')" style="left:' + esquerda +
        "px;width:" + largura + "px;background:" + corDaBarra +
        '" title="' + escaparTexto(etapa.etapa) +
        ": " + formatarData(etapa.inicio) + " a " + formatarData(etapa.fim) +
        '"><span class="progresso-do-gantt" style="width:' + progresso +
        '%"></span></div>';
    } else {
      var classeDaBarra = itensCriticos.indexOf(String(etapa.item)) != -1
        ? "barra-critica-do-gantt"
        : situacao == "Atrasada" ? "barra-atrasada-do-gantt"
        : situacao == "Concluída" ? "barra-concluida-do-gantt"
        : "barra-do-gantt";
      barra = '<div class="' + classeDaBarra + '" onmousedown="iniciarArrastoDaBarraDoCronograma(event, ' + posicaoOriginal + ')" style="left:' + esquerda +
        "px;width:" + largura + "px" +
        ";background:" + corDaBarra +
        '" title="' + escaparTexto(etapa.etapa) +
        ": " + formatarData(etapa.inicio) + " a " + formatarData(etapa.fim) +
        ", " + progresso + '% concluído">' +
        '<span class="progresso-do-gantt" style="width:' + progresso +
        '%"></span></div>';
    }
    var linhaDeBase = estado.mostrarLinhaDeBase &&
      etapa.linhaDeBaseInicio && etapa.linhaDeBaseFim
      ? '<div class="linha-de-base-do-gantt" style="left:' +
        posicaoDaData(etapa.linhaDeBaseInicio) + "px;width:" +
        Math.max((diasEntreDatasDaEngenharia(etapa.linhaDeBaseInicio,
          etapa.linhaDeBaseFim) + 1) * larguraPorDia, 8) + 'px"></div>'
      : "";
    // Peso no projeto: 100% dividido entre os índices de cada nível
    var pesoDaEtapa = 100;
    var partesDoPeso = String(etapa.item || "1").split(".");
    for (var nivelDoPeso = 1; nivelDoPeso <= partesDoPeso.length;
         nivelDoPeso++) {
      var prefixoDoPeso = partesDoPeso.slice(0, nivelDoPeso - 1).join(".");
      var irmaosDoPeso = etapas.filter(function (outra) {
        var partesDaOutra = String(outra.item || "").split(".");
        return partesDaOutra.length == nivelDoPeso &&
          partesDaOutra.slice(0, nivelDoPeso - 1).join(".") == prefixoDoPeso;
      }).length;
      if (irmaosDoPeso > 0) pesoDaEtapa = pesoDaEtapa / irmaosDoPeso;
    }
    var pesoFormatado = pesoDaEtapa.toFixed(2).replace(".", ",");
    var rotuloAoLado = "";
    var concluidoDaEtapa = Math.round(
      concluidoDaEtapaDoCronograma(etapa, etapas) * 100) / 100;
    var concluidoFormatado = concluidoDaEtapa.toFixed(2).replace(".", ",");
    var posicaoOriginal = etapas.indexOf(etapa);
    var selecionada = (estado.etapasSelecionadasDoCronograma || [])
      .indexOf(posicaoOriginal) != -1;
    return '<div class="linha-do-gantt' +
      (ehResumo ? " linha-resumo-do-gantt" : "") +
      (selecionada ? " linha-selecionada-do-gantt" : "") +
      '">' +
      '<div class="tabela-do-gantt">' +
      '<span class="celula-do-gantt celula-selecao-do-gantt">' +
      '<input type="checkbox"' + (selecionada ? " checked" : "") +
      ' title="Selecionar tarefa" onclick="event.stopPropagation(); ' +
      'selecionarEtapaDoCronograma(' + posicaoOriginal + ')"></span>' +
      '<span class="celula-do-gantt celula-indice-do-gantt">' +
      '<input class="campo-editavel-do-gantt" value="' +
      escaparTexto(etapa.item || "") + '" title="Índice da tarefa" ' +
      'onclick="event.stopPropagation()" ' +
      'onchange="editarEtapaDoCronograma(\'item\', ' + posicaoOriginal +
      ', this.value)"></span>' +
      '<span class="celula-do-gantt celula-etapa-do-gantt" style="padding-left:' +
      (4 + recuo) + 'px"><input class="campo-editavel-do-gantt' +
      (String(etapa.item || "").indexOf(".") == -1 ? " nome-resumo-do-gantt" : "") + '" value="' +
      escaparTexto(etapa.etapa) + '" size="' +
      Math.max(String(etapa.etapa || "").length, 4) +
      '" title="Clique para editar o nome" ' +
      'onclick="event.stopPropagation()" ' +
      'onchange="editarEtapaDoCronograma(\'etapa\', ' + posicaoOriginal +
      ', this.value)">' +
      '<button type="button" class="botao-subatividade-do-gantt" ' +
      'title="Adicionar subatividade" ' +
      'onclick="event.stopPropagation(); ' +
      'adicionarSubatividadeDoCronograma(' + posicaoOriginal + ')">＋</button>' +
      "</span>" +
      '<span class="celula-do-gantt celula-data-do-gantt">' +
      '<input class="campo-editavel-do-gantt" type="date" value="' +
      escaparTexto(etapa.inicio) + '"' +
      ' title="Data inicial" ' +
      'onclick="event.stopPropagation()" ' +
      'onchange="editarEtapaDoCronograma(\'inicio\', ' + posicaoOriginal +
      ', this.value)" oninput="if (this.value.length == 10) ' +
      'editarEtapaDoCronograma(\'inicio\', ' + posicaoOriginal +
      ', this.value)"></span>' +
      '<span class="celula-do-gantt celula-data-do-gantt">' +
      '<input class="campo-editavel-do-gantt" type="date" value="' +
      escaparTexto(etapa.fim) + '"' +
      ' title="Data final" ' +
      'onclick="event.stopPropagation()" ' +
      'onchange="editarEtapaDoCronograma(\'fim\', ' + posicaoOriginal +
      ', this.value)" oninput="if (this.value.length == 10) ' +
      'editarEtapaDoCronograma(\'fim\', ' + posicaoOriginal +
      ', this.value)"></span>' +
      '<span class="celula-do-gantt celula-porcentagem-do-gantt">' +
      pesoFormatado + '%</span>' +
      (ehResumo
        ? '<span class="celula-do-gantt celula-concluido-do-gantt ' +
          'celula-concluido-automatico-do-gantt" ' +
          'title="Soma automática das subatividades">' +
          concluidoFormatado + '%</span>'
        : '<span class="celula-do-gantt celula-concluido-do-gantt">' +
          '<button type="button" class="botao-concluido-do-gantt" ' +
          'onclick="event.stopPropagation(); ajustarConcluidoDoCronograma(' +
          posicaoOriginal + ', -1)">−</button>' +
          '<span class="valor-concluido-do-gantt">' +
          '<input class="campo-concluido-do-gantt" value="' +
          concluidoFormatado + '" ' +
          'onclick="event.stopPropagation()" ' +
          'onchange="definirConcluidoDoCronograma(' + posicaoOriginal +
          ', this.value)">%</span>' +
          '<button type="button" class="botao-concluido-do-gantt" ' +
          'onclick="event.stopPropagation(); ajustarConcluidoDoCronograma(' +
          posicaoOriginal + ', 1)">+</button></span>') +
      "</div>" +
      '<div class="area-da-barra-do-gantt" style="width:' + larguraDaArea +
      "px;" + fundoDaLinha + '">' + barra + linhaDeBase + rotuloAoLado + "</div></div>";
  }).join("");
  // Setas de dependência entre predecessora e etapa
  var setas = "";
  ordenadas.forEach(function (etapa, posicao) {
    predecessorasDaEtapaDoCronograma(etapa).forEach(function (itemAnterior) {
      var posicaoAnterior = posicaoPorItem[itemAnterior];
      if (posicaoAnterior == null) return;
      var etapaAnterior = ordenadas[posicaoAnterior];
      var x1 = posicaoDaData(etapaAnterior.fim) + larguraPorDia;
      var y1 = posicaoAnterior * alturaDaLinha + alturaDaLinha / 2;
      var x2 = posicaoDaData(etapa.inicio);
      var y2 = posicao * alturaDaLinha + alturaDaLinha / 2;
      var sentidoDaSeta = y2 >= y1 ? 1 : -1;
      setas += '<path d="M' + x1 + " " + y1 +
        " H" + (x2 + 10) + " V" + (y2 - sentidoDaSeta * 9) +
        '" fill="none" stroke="currentColor" stroke-width="2" ' +
        'marker-end="url(#seta-do-gantt)"/>';
    });
  });
  var svgDasSetas = setas
    ? '<svg class="setas-do-gantt" style="left:var(--largura-da-tabela-do-gantt);top:' + alturaDoCabecalho + "px;width:" + larguraDaArea +
      "px;height:" + (ordenadas.length * alturaDaLinha) + 'px">' +
      '<defs><marker id="seta-do-gantt" markerWidth="6" markerHeight="6" ' +
      'refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 z" ' +
      'fill="currentColor"/></marker></defs>' + setas + "</svg>"
    : "";
  function botaoDaEscala(nomeDaEscala, rotuloDaEscala) {
    return '<button type="button" class="botao-da-escala-do-gantt' +
      (escala == nomeDaEscala ? " ativa" : "") +
      '" onclick="trocarEscalaDoCronograma(\'' + nomeDaEscala + '\')">' +
      rotuloDaEscala + "</button>";
  }
  return '<div class="cartao-do-painel cartao-do-grafico cartao-do-cronograma">' +
    '<div class="ferramentas-do-cronograma barra-de-tarefas-do-cronograma">' +
    '<button type="button" onclick="adicionarTarefaDoCronograma()">' +
    "＋ Adicionar tarefa</button>" +
    '<button type="button" onclick="excluirTarefaDoCronograma()">' +
    "✕ Excluir tarefa</button>" +
    '<button type="button" onclick="adicionarDependenciaDoCronograma()">' +
    (estado.modoDeDependenciaDoCronograma
      ? (estado.dependenteDoCronograma == null
        ? "⛓ Clique na dependente"
        : "⛓ Clique na predecessora")
      : "⛓ Adicionar dependência") + "</button>" +
    '<button type="button" onclick="excluirDependenciaDoCronograma()">' +
    "✕ Excluir dependência</button>" +

    '<span class="versao-do-cronograma">versão 15/12 22:42</span></div>' +
    '<div class="quadro-do-gantt" style="--largura-da-tabela-do-gantt:' +
    larguraDaTabela + 'px">' +
    '<button type="button" class="botao-padrao-da-rolagem-do-gantt" ' +
    'title="Voltar ao padrão" onclick="voltarCronogramaAoPadrao()">⟲</button>' +
    '<div class="quadro-interno-do-gantt" style="--largura-da-tabela-do-gantt:' +
    larguraDaTabela + 'px">' +
    '<div class="rolagem-do-gantt" id="rolagem-do-cronograma" ' +
    'onmousedown="iniciarArrastoDoGantt(event)" ' +
    'onscroll="estado.rolagemDoCronograma = this.scrollLeft; ' +
    'estado.rolagemVerticalDoCronograma = this.scrollTop" ' +
    'data-posicao-de-hoje="' + (larguraDaTabela +
      posicaoDaData(dataDeHoje())) + '" data-posicao-do-indice-um="' +
    (larguraDaTabela + posicaoDaData(
      (ordenadas.filter(function (etapa) {
        return String(etapa.item) == "1";
      })[0] || ordenadas[0]).inicio)) +
    '"><div class="grade-do-gantt" ' +
    'style="--largura-da-tabela-do-gantt:' + larguraDaTabela +
    "px;--coluna-selecao-do-gantt:" + largurasDasColunas.selecao +
    "px;--coluna-indice-do-gantt:" + largurasDasColunas.indice +
    "px;--coluna-nome-do-gantt:" + largurasDasColunas.nome +
    "px;--coluna-inicio-do-gantt:" + largurasDasColunas.inicio +
    "px;--coluna-fim-do-gantt:" + largurasDasColunas.fim + 'px">' +
    '<div class="linha-do-gantt cabecalho-do-gantt">' +
    '<div class="tabela-do-gantt cabecalho-da-tabela-do-gantt">' +
    '<span class="celula-do-gantt celula-selecao-do-gantt">' +
    '<input type="checkbox" title="Selecionar todas" ' +
    'onclick="selecionarTodasEtapasDoCronograma()"></span>' +
    '<span class="celula-do-gantt celula-indice-do-gantt">Índice' +
    alcinhaDaColunaDoCronograma("indice") + "</span>" +
    '<span class="celula-do-gantt celula-etapa-do-gantt">Nome' +
    alcinhaDaColunaDoCronograma("nome") + "</span>" +
    '<span class="celula-do-gantt celula-data-do-gantt">Data inicial' +
    alcinhaDaColunaDoCronograma("inicio") + "</span>" +
    '<span class="celula-do-gantt celula-data-do-gantt">Data final' +
    alcinhaDaColunaDoCronograma("fim") + "</span>" +
    '<span class="celula-do-gantt celula-porcentagem-do-gantt">Peso' +
    alcinhaDaColunaDoCronograma("porcentagem") + "</span>" +
    '<span class="celula-do-gantt celula-porcentagem-do-gantt">Concluído' +
    alcinhaDaColunaDoCronograma("concluido") + "</span>" +
    "</div>" +
    '<div class="area-da-barra-do-gantt regua-do-gantt" style="width:' +
    larguraDaArea + 'px"><div class="linha-da-regua-do-gantt">' + meses +
    '</div><div class="linha-da-regua-do-gantt">' + marcas + "</div></div></div>" +
    linhas + svgDasSetas +
    '<div class="linha-de-hoje-do-gantt" style="left:calc(' +
    "var(--largura-da-tabela-do-gantt) + " +
    posicaoDaData((ordenadas.filter(function (etapa) { return String(etapa.item) == "1"; })[0] || ordenadas[0]).inicio) + "px);top:" + alturaDoCabecalho +
    "px;height:" + (ordenadas.filter(function (etapa) {
      return !etapa.etapaVaziaDoGantt;
    }).length * alturaDaLinha) + 'px" title="Data inicial do índice 1"></div>' +
    "</div></div>" +
    '<div class="divisor-do-gantt" style="height:' +
    (alturaDoCabecalho + ordenadas.length * alturaDaLinha) + 'px" ' +
    'title="Arraste para ajustar a tabela (dois cliques voltam ao padrão)" ' +
    'onmousedown="iniciarArrastoDoDivisorDoCronograma(event)" ' +
    'ondblclick="restaurarLarguraDaTabelaDoCronograma()">' +
    "</div>" +
    '<div class="guia-do-divisor-do-gantt" style="height:' +
    (alturaDoCabecalho + ordenadas.length * alturaDaLinha) +
    'px"></div>' +
    "</div></div>";
}

// Painel do cronograma: só a tabela e o Gantt, ocupando a tela
function desenharPainelDoCronograma() {
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  return desenharGanttDoCronograma(etapas);
}

function trocarPeriodoDoGraficoDoCronograma(periodo) {
  estado.periodoDoGraficoDoCronograma = periodo;
  desenharTela();
}

// Tela do cronograma: Gantt e tabela de etapas
function desenharTelaDoCronograma() {
  return cabecalhoDaEngenharia("Cronograma", "gerarDashboardDoCronogramaEmPdf") +
    desenharPainelDoCronograma();
}

// Registra a etapa do cronograma
function registrarEtapaDoCronograma() {
  var etapa = textoDoCampoDaSeguranca("campo-etapa-do-cronograma");
  var inicio = textoDoCampoDaSeguranca("campo-inicio-do-cronograma");
  var fim = textoDoCampoDaSeguranca("campo-fim-do-cronograma");
  if (!etapa) { alert("Informe a etapa."); return; }
  if (inicio && fim && fim < inicio) {
    alert("O fim não pode ser antes do início.");
    return;
  }
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  etapas.push({
    item: textoDoCampoDaSeguranca("campo-item-do-cronograma"),
    etapa: etapa,
    disciplina: textoDoCampoDaSeguranca("campo-disciplina-do-cronograma"),
    peso: numeroDoCampoDaAdministracao("campo-peso-do-cronograma"),
    quantidadePrevista:
      numeroDoCampoDaAdministracao("campo-quantidade-prevista-do-cronograma"),
    progresso: Math.min(Math.max(
      numeroDoCampoDaAdministracao("campo-progresso-do-cronograma"), 0), 100),
    inicio: inicio, fim: fim,
    predecessoras: textoDoCampoDaSeguranca("campo-predecessoras-do-cronograma"),
    marco: textoDoCampoDaSeguranca("campo-marco-do-cronograma"),
    responsavel: textoDoCampoDaSeguranca("campo-responsavel-do-cronograma"),
    obra: textoDoCampoDaSeguranca("campo-obra-do-cronograma"),
    dataEHora: new Date().toISOString()
  });
  salvarRegistrosDaAdministracao("etapasDoCronograma", etapas);
  desenharTela();
}

// Tabela editável das etapas do cronograma
function desenharTabelaDoCronograma() {
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  return desenharTabelaDaSeguranca({
    titulo: "Etapas do cronograma", tabela: "cronogramaObra",
    registros: etapas, colunas: colunasDoCronograma(),
    classeDeSelecao: "selecao-do-cronograma",
    idDoBotaoGerar: "botao-gerar-do-cronograma",
    aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDoCronograma()",
    aoApagar: "apagarRegistrosDaSeguranca('selecao-do-cronograma', " +
      "'etapasDoCronograma', 'uma etapa', 'etapas')",
    mensagemVazia: "Nenhuma etapa registrada ainda.",
    celulas: function (etapa, posicao) {
      var editar = "editarRegistroDaSeguranca(this, 'etapasDoCronograma')";
      var situacao = situacaoDaEtapaDoCronograma(etapa);
      var classeDaSituacao = situacao == "Atrasada" ? "validade-vencida"
        : situacao == "Concluída" ? "situacao-concluida-da-engenharia" : "";
      return celulaDeTextoDaSeguranca(etapa, posicao, "item", editar) +
        celulaDeTextoDaSeguranca(etapa, posicao, "etapa", editar) +
        celulaDeTextoDaSeguranca(etapa, posicao, "disciplina", editar) +
        celulaDeNumeroDaSeguranca(etapa, posicao, "peso", editar) +
        celulaDeNumeroDaSeguranca(etapa, posicao, "quantidadePrevista", editar) +
        '<td class="celula-de-quantidade">' +
          formatarPercentualDeAvanco(avancoDoServicoNosRdos(etapa)) +
          "</td>" +
        '<td class="celula-de-quantidade">' +
          Math.round(progressoDaEtapaDoCronograma(etapa)) + "</td>" +
        celulaDeDataDaSeguranca(etapa, posicao, "inicio", editar) +
        celulaDeDataDaSeguranca(etapa, posicao, "fim", editar) +
        '<td class="celula-de-quantidade">' +
          duracaoEmDiasUteisDaEtapa(etapa) + "</td>" +
        celulaDeTextoDaSeguranca(etapa, posicao, "predecessoras", editar) +
        celulaDeTextoDaSeguranca(etapa, posicao, "marco", editar) +
        '<td class="' + classeDaSituacao + '">' + situacao + "</td>" +
        '<td class="celula-de-quantidade">' + diasDeAtrasoDaEtapa(etapa) + "</td>" +
        celulaDeTextoDaSeguranca(etapa, posicao, "responsavel", editar) +
        celulaDeTextoDaSeguranca(etapa, posicao, "obra", editar);
    }
  });
}

// Planilha em branco do cronograma
function gerarPlanilhaEmBrancoDoCronograma() {
  gerarPlanilhaEmBrancoDaSeguranca("Cronograma da obra",
    ["Índice", "Etapa", "Disciplina", "Peso (%)", "Qtd. prevista",
      "Início", "Fim", "Predecessoras", "Marco", "Responsável"],
    [1, 4, 2, 1, 2, 2, 2, 2, 1, 2]);
}

// Gantt simples para o Dashboard em PDF, barras em porcentagem
function ganttDoCronogramaParaImpressao(etapas) {
  var comDatas = etapas.filter(function (etapa) {
    return etapa.inicio && etapa.fim && etapa.fim >= etapa.inicio;
  }).sort(function (a, b) {
    return String(a.item || "").localeCompare(String(b.item || ""),
      "pt-BR", { numeric: true });
  });
  if (!comDatas.length) return "";
  var menorData = comDatas.reduce(function (menor, etapa) {
    return etapa.inicio < menor ? etapa.inicio : menor;
  }, comDatas[0].inicio);
  var maiorData = comDatas.reduce(function (maior, etapa) {
    return etapa.fim > maior ? etapa.fim : maior;
  }, comDatas[0].fim);
  var totalDeDias = Math.max(
    diasEntreDatasDaEngenharia(menorData, maiorData) + 1, 1);
  var coresDosNiveis = ["#2563eb", "#f97316", "#16a34a",
    "#db2777", "#7c3aed", "#ca8a04"];
  function pesoDaEtapa(etapa) {
    var peso = 100;
    var partes = String(etapa.item || "1").split(".");
    for (var nivel = 1; nivel <= partes.length; nivel++) {
      var prefixo = partes.slice(0, nivel - 1).join(".");
      var irmaos = etapas.filter(function (outra) {
        var partesDaOutra = String(outra.item || "").split(".");
        return partesDaOutra.length == nivel &&
          partesDaOutra.slice(0, nivel - 1).join(".") == prefixo;
      }).length;
      if (irmaos > 0) peso = peso / irmaos;
    }
    return peso.toFixed(2).replace(".", ",");
  }
  var regua = "";
  for (var dia = 0; dia < totalDeDias; dia++) {
    var data = new Date(somarDiasNaDataDaEngenharia(
      menorData, dia) + "T12:00:00");
    regua += '<span style="flex:1;text-align:center;font-size:9px;' +
      'border-left:1px solid #ddd">' + "DSTQQSS"[data.getDay()] +
      "<br>" + String(data.getDate()).padStart(2, "0") + "</span>";
  }
  var linhas = comDatas.map(function (etapa) {
    var esquerda = diasEntreDatasDaEngenharia(menorData, etapa.inicio) /
      totalDeDias * 100;
    var largura = Math.max((diasEntreDatasDaEngenharia(
      etapa.inicio, etapa.fim) + 1) / totalDeDias * 100, 2);
    var nivel = nivelDaEtapaDoCronograma(etapa);
    var cor = coresDosNiveis[nivel % coresDosNiveis.length];
    var negrito = String(etapa.item || "").indexOf(".") == -1
      ? "font-weight:700;" : "";
    return '<div style="display:flex;align-items:stretch;' +
      'border-bottom:1px solid #ddd;font-size:11px">' +
      '<span style="flex:0 0 44px;padding:4px;text-align:center">' +
      escaparTexto(etapa.item || "") + '</span>' +
      '<span style="flex:0 0 190px;padding:4px;' + negrito +
      'padding-left:' + (4 + nivel * 12) + 'px">' +
      escaparTexto(etapa.etapa || "") + '</span>' +
      '<span style="flex:0 0 74px;padding:4px;display:flex;align-items:center;justify-content:center;text-align:center !important">' +
      formatarData(etapa.inicio) + '</span>' +
      '<span style="flex:0 0 74px;padding:4px;display:flex;align-items:center;justify-content:center;text-align:center !important">' +
      formatarData(etapa.fim) + '</span>' +
      '<span style="flex:0 0 48px;padding:4px;display:flex;align-items:center;justify-content:center;text-align:center !important">' +
      pesoDaEtapa(etapa) + '%</span>' +
      '<span style="flex:0 0 64px;padding:4px;display:flex;align-items:center;justify-content:center;text-align:center !important">' +
      concluidoDaEtapaDoCronograma(etapa, etapas).toFixed(2).replace('.', ',') + '%</span>' +
      '<div style="position:relative;flex:1;min-height:24px;' +
      'background:repeating-linear-gradient(90deg,transparent 0,' +
      'transparent calc(100% / ' + totalDeDias + ' - 1px),' +
      '#eee calc(100% / ' + totalDeDias + ' - 1px),' +
      '#eee calc(100% / ' + totalDeDias + '))">' +
      '<div style="position:absolute;top:5px;left:' + esquerda +
      "%;width:" + largura + "%;height:14px;border-radius:7px;" +
      "background:" + cor + '"></div></div></div>';
  }).join("");
  return "<h2>Cronograma — " + formatarData(menorData) + " a " +
    formatarData(maiorData) + '</h2><div style="margin-bottom:14px;' +
    'border:1px solid #ccc;page-break-inside:avoid;' +
    'break-inside:avoid">' +
    '<div style="display:flex;font-size:11px;font-weight:700;' +
    'border-bottom:1px solid #ccc;background:#f3f4f6">' +
    '<span style="flex:0 0 44px;padding:4px;text-align:center">Índice</span>' +
    '<span style="flex:0 0 190px;padding:4px">Nome</span>' +
    '<span style="flex:0 0 74px;padding:4px;display:flex;align-items:center;justify-content:center;text-align:center !important">' +
    'Data inicial</span>' +
    '<span style="flex:0 0 74px;padding:4px;display:flex;align-items:center;justify-content:center;text-align:center !important">' +
    'Data final</span>' +
    '<span style="flex:0 0 48px;padding:4px;display:flex;align-items:center;justify-content:center;text-align:center !important">Peso</span>' +
    '<span style="flex:0 0 64px;padding:4px;display:flex;align-items:center;justify-content:center;text-align:center !important">Concluído</span>' +
    '<div style="display:flex;flex:1">' + regua + "</div></div>" +
    linhas + "</div>";
}

// Dashboard do cronograma em PDF colorido
function gerarDashboardDoCronogramaEmPdf() {
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  var atrasadas = etapas.filter(function (etapa) {
    return situacaoDaEtapaDoCronograma(etapa) == "Atrasada";
  });
  gerarDashboardDaAdministracaoEmPdf({
    titulo: "Dashboard do Cronograma", ehDinheiro: false,
    cartoes: [
      { rotulo: "Avanço da obra",
        valor: avancoDoCronograma(etapas).toFixed(2).replace(".", ",") + "%" },
      { rotulo: "Etapas concluídas", valor: String(etapas.filter(function (etapa) {
          return situacaoDaEtapaDoCronograma(etapa) == "Concluída";
        }).length) },
      { rotulo: "Etapas atrasadas", valor: String(atrasadas.length) },
      { rotulo: "Total de etapas", valor: String(etapas.length) }
    ],
    cartoesDosIndices: etapas.filter(function (etapa) {
      return String(etapa.item || "").indexOf(".") == -1;
    }).map(function (etapa) {
      return { rotulo: etapa.etapa,
        valor: concluidoDaEtapaDoCronograma(etapa, etapas)
          .toFixed(2).replace(".", ",") + "%" };
    }),
    paineis: [
      { titulo: "Progresso por etapa (%)", cor: "#2f7df6",
        itens: etapas.filter(function (etapa) {
          return String(etapa.item || "").indexOf(".") != -1;
        }).map(function (etapa) {
          return { nome: etapa.etapa,
            valor: Math.round(progressoDaEtapaDoCronograma(etapa)) };
        }).sort(function (a, b) { return b.valor - a.valor; }) },
      { titulo: "Atraso por etapa (dias)", cor: "#d9552c",
        itens: atrasadas.filter(function (etapa) {
          return String(etapa.item || "").indexOf(".") != -1;
        }).map(function (etapa) {
          return { nome: etapa.etapa, valor: diasDeAtrasoDaEtapa(etapa) };
        }).sort(function (a, b) { return b.valor - a.valor; }) }
    ],
    grafico: { titulo: "Etapas vencendo por período",
      dados: gruposPorPeriodoDaAdministracao(
        etapas, "fim", "periodoDoGraficoDoCronograma", [
          { nome: "Etapas vencendo", cor: "#2f7df6",
            valorDoRegistro: function () { return 1; } },
          { nome: "Atrasadas", cor: "#d9552c",
            valorDoRegistro: function (etapa) {
              return situacaoDaEtapaDoCronograma(etapa) == "Atrasada" ? 1 : 0;
            } }
        ]) },
    conteudoFinal: ""
  });
}

// ===== Concretagem: rastreio e rompimentos =====

// Data prevista do rompimento, somando os dias à concretagem
function dataPrevistaDoRompimento(concretagem, dias) {
  return somarDiasNaDataDaEngenharia(concretagem.data, dias);
}

// Situação da concretagem pelos rompimentos e pelo FCK
function situacaoDaConcretagem(concretagem) {
  var resultado28 = Number(concretagem.resultado28Dias) || 0;
  var fck = Number(concretagem.fck) || 0;
  if (resultado28 > 0) {
    return fck > 0 && resultado28 < fck ? "Reprovada" : "Aprovada";
  }
  var prazos = [
    { dias: 7, resultado: concretagem.resultado7Dias },
    { dias: 14, resultado: concretagem.resultado14Dias },
    { dias: 28, resultado: concretagem.resultado28Dias }
  ];
  for (var posicao = 0; posicao < prazos.length; posicao++) {
    if (!(Number(prazos[posicao].resultado) > 0)) {
      var prevista = dataPrevistaDoRompimento(concretagem, prazos[posicao].dias);
      if (prevista && prevista < dataDeHoje()) {
        return "Rompimento de " + prazos[posicao].dias + " dias vencido";
      }
      return "Aguardando " + prazos[posicao].dias + " dias";
    }
  }
  return "Aguardando 28 dias";
}

// Colunas da tabela de rastreio de concretagem
function colunasDaConcretagem() {
  function colunaPrevista(dias) {
    return { campo: "prevista" + dias + "Dias",
      nome: "Prevista " + dias + " dias",
      valorDoFiltro: function (linha) {
        return formatarData(dataPrevistaDoRompimento(linha.registro, dias));
      },
      valorDaOrdenacao: function (linha) {
        return dataPrevistaDoRompimento(linha.registro, dias);
      } };
  }
  return [
    colunaDeDataDaSeguranca("data", "Data da concretagem"),
    colunaDeTextoDaSeguranca("local", "Estrutura"),
    colunaDeTextoDaSeguranca("fornecedor", "Fornecedor"),
    colunaDeNumeroDaSeguranca("volumePedido", "Volume pedido (m³)"),
    colunaDeNumeroDaSeguranca("volumeAplicado", "Volume aplicado (m³)"),
    colunaDeTextoDaSeguranca("indice", "Índice"),
    colunaDeTextoDaSeguranca("betoneira", "Nº betoneira"),
    colunaDeTextoDaSeguranca("setor", "Setor (kV)"),
    colunaDeTextoDaSeguranca("numeroDaNotaFiscal", "Nº NF"),
    colunaDeTextoDaSeguranca("numeroDoLacre", "Nº lacre"),
    colunaDeTextoDaSeguranca("hora", "Hora"),
    colunaDeNumeroDaSeguranca("quantidadeDeCorposDeProva", "Qtd. CP"),
    colunaDeTextoDaSeguranca("ondeEstaoCorposDeProva", "Onde estão os CP"),
    colunaDeNumeroDaSeguranca("slump", "Slump (cm)"),
    colunaDeNumeroDaSeguranca("fck", "FCK (MPa)"),
    colunaPrevista(7),
    colunaDeNumeroDaSeguranca("resultado7Dias", "7 dias (MPa)"),
    colunaPrevista(14),
    colunaDeNumeroDaSeguranca("resultado14Dias", "14 dias (MPa)"),
    colunaPrevista(28),
    colunaDeNumeroDaSeguranca("resultado28Dias", "28 dias (MPa)"),
    { campo: "situacaoCalculada", nome: "Situação",
      valorDoFiltro: function (linha) {
        return situacaoDaConcretagem(linha.registro);
      },
      valorDaOrdenacao: function (linha) {
        return situacaoDaConcretagem(linha.registro);
      } },
    { campo: "rdoDoDia", nome: "RDO do dia",
      valorDoFiltro: function (linha) {
        return relatoriosDiariosDaObra().some(function (r) {
          return r.data == linha.registro.data;
        }) ? "Com RDO" : "Sem RDO";
      },
      valorDaOrdenacao: function (linha) {
        return relatoriosDiariosDaObra().some(function (r) {
          return r.data == linha.registro.data;
        }) ? 1 : 0;
      } },
    { campo: "fotoDaConcretagem", nome: "Fotos",
      valorDoFiltro: function (linha) {
        var total = fotosDoRegistro(linha.registro).length;
        return total ? total + (total == 1 ? " foto" : " fotos") : "Sem foto";
      },
      valorDaOrdenacao: function (linha) {
        return fotosDoRegistro(linha.registro).length;
      } },
    colunaDeTextoDaSeguranca("observacao", "Observações")
  ];
}

// Painel da concretagem: cartões e gráficos de rompimento
function desenharPainelDaConcretagem() {
  var concretagens = carregarRegistrosDaAdministracao("concretagensRegistradas");
  var vencidas = concretagens.filter(function (concretagem) {
    return situacaoDaConcretagem(concretagem).indexOf("vencido") != -1;
  });
  var aguardando = concretagens.filter(function (concretagem) {
    return situacaoDaConcretagem(concretagem).indexOf("Aguardando") == 0;
  });
  var porLocal = somarRegistrosDaAdministracao(concretagens, "local",
    function () { return 1; });
  var somaPorFck = {}, contagemPorFck = {};
  concretagens.forEach(function (concretagem) {
    var resultado = Number(concretagem.resultado28Dias) || 0;
    if (!resultado) return;
    var fck = "FCK " + (Number(concretagem.fck) || 0) + " MPa";
    somaPorFck[fck] = (somaPorFck[fck] || 0) + resultado;
    contagemPorFck[fck] = (contagemPorFck[fck] || 0) + 1;
  });
  var mediaPorFck = Object.keys(somaPorFck).map(function (nome) {
    return { nome: nome,
      valor: Math.round(somaPorFck[nome] / contagemPorFck[nome] * 10) / 10 };
  }).sort(function (a, b) { return b.valor - a.valor; });
  var grafico = gruposPorPeriodoDaAdministracao(
    concretagens, "data", "periodoDoGraficoDaConcretagem", [
      { nome: "Concretagens", classeDaColuna: "coluna-de-transferencia",
        classeDaLegenda: "cor-transferencia", cor: "#2f7df6",
        valorDoRegistro: function () { return 1; } },
      { nome: "Corpos de prova", classeDaColuna: "coluna-de-entrada",
        classeDaLegenda: "cor-entrada", cor: "#2f9e6e",
        valorDoRegistro: function (concretagem) {
          return Number(concretagem.quantidadeDeCorposDeProva) || 0;
        } }
    ]);
  return desenharResumoDaSeguranca([
      { rotulo: "Concretagens", valor: concretagens.length },
      { rotulo: "Aguardando rompimento", valor: aguardando.length },
      { rotulo: "Rompimentos vencidos", valor: vencidas.length },
      { rotulo: "Aprovadas / reprovadas",
        valor: concretagens.filter(function (concretagem) {
            return situacaoDaConcretagem(concretagem) == "Aprovada";
          }).length + " / " + concretagens.filter(function (concretagem) {
            return situacaoDaConcretagem(concretagem) == "Reprovada";
          }).length }
    ]) +
    '<div class="grade-do-painel">' +
    cartaoDeBarrasDaAdministracao("Concretagens por estrutura", porLocal,
      "barra-de-transferencia", "Nenhuma concretagem registrada ainda.", false) +
    cartaoDeBarrasDaAdministracao("Média de 28 dias por FCK (MPa)",
      mediaPorFck, "barra-de-entrada",
      "Nenhum rompimento de 28 dias ainda.", false) +
    desenharGraficoPorPeriodoDaAdministracao(
      "Concretagens por período", grafico,
      "periodoDoGraficoDaConcretagem", "trocarPeriodoDoGraficoDaConcretagem",
      false) + "</div>";
}

function trocarPeriodoDoGraficoDaConcretagem(periodo) {
  estado.periodoDoGraficoDaConcretagem = periodo;
  desenharTela();
}

// Tela da concretagem: painel, formulário e tabela de rastreio
function desenharTelaDeConcretagem() {
  return cabecalhoDaEngenharia("Rastreabilidade do Concreto",
      "gerarDashboardDaConcretagemEmPdf") +
    desenharPainelDaConcretagem() +
    '<div class="formulario-de-entrada formulario-da-seguranca">' +
    campoComSugestoesDaAdministracao("campo-descricao",
      "campo-local-da-concretagem", "Estrutura",
      "Ex.: Bloco, viga, laje, base do transformador", "estruturasDoConcreto", "", "", true) +
    '<button class="botao-registrar" onclick="registrarConcretagem()">Registrar concretagem</button>' +
    campoComSugestoesDaAdministracao("campo-de-dois",
      "campo-indice-da-concretagem", "Índice", "Ex.: 1.0c",
      "indicesDaConcretagem") +
    campoComSugestoesDaAdministracao("campo-de-dois",
      "campo-betoneira-da-concretagem", "Nº betoneira", "Ex.: BT-1196",
      "betoneirasDaConcretagem") +
    campoComSugestoesDaAdministracao("campo-de-dois",
      "campo-setor-da-concretagem", "Setor (kV)", "Ex.: 138",
      "setoresDaConcretagem", "", "", true) +
    '<label class="campo-de-dois">Data da concretagem<input id="campo-data-da-concretagem" type="date" value="' + dataDeHoje() + '"></label>' +
    '<label class="campo-de-dois">Hora<input id="campo-hora-da-concretagem" type="time"></label>' +
    '<label class="campo-de-dois">Nº NF<input id="campo-nota-da-concretagem" placeholder="Nota fiscal do concreto"></label>' +
    '<label class="campo-de-dois">Nº lacre<input id="campo-lacre-da-concretagem" placeholder="Lacre da betoneira"></label>' +
    '<label class="campo-de-dois">Qtd. corpos de prova<input id="campo-corpos-da-concretagem" type="number" min="0" step="1" value="0"></label>' +
    '<label class="campo-de-dois">Slump (cm)<input id="campo-slump-da-concretagem" type="number" min="0" step="any" value="0"></label>' +
    '<label class="campo-de-dois">FCK (MPa)<input id="campo-fck-da-concretagem" type="number" min="0" step="any" placeholder="Ex.: 25"></label>' +
    '<label class="campo-de-dois">Rompimento 7 dias (MPa)<input id="campo-resultado7-da-concretagem" type="number" min="0" step="any" value="0"></label>' +
    '<label class="campo-de-dois">Rompimento 14 dias (MPa)<input id="campo-resultado14-da-concretagem" type="number" min="0" step="any" value="0"></label>' +
    '<label class="campo-de-dois">Rompimento 28 dias (MPa)<input id="campo-resultado28-da-concretagem" type="number" min="0" step="any" value="0"></label>' +
    campoComSugestoesDaAdministracao("campo-de-dois",
      "campo-fornecedor-da-concretagem", "Fornecedor",
      "Quem forneceu o concreto", "fornecedoresDoConcreto") +
    '<label class="campo-de-dois">Volume pedido (m³)<input id="campo-volume-pedido-da-concretagem" type="number" min="0" step="any" value="0"></label>' +
    '<label class="campo-de-dois">Volume aplicado (m³)<input id="campo-volume-aplicado-da-concretagem" type="number" min="0" step="any" value="0"></label>' +
    campoComSugestoesDaAdministracao("campo-de-dois",
      "campo-onde-corpos-da-concretagem", "Onde estão os corpos de prova",
      "Ex.: Laboratório, canteiro", "locaisDosCorposDeProva") +
    '<label class="campo-descricao">Observações<input id="campo-observacao-da-concretagem" placeholder="Observações da concretagem"></label>' +
    campoDeFotoDaEngenharia("concreto", "Fotos da concretagem") +
    "</div>" +
    "<p>As datas previstas dos rompimentos de 7, 14 e 28 dias são " +
    "calculadas da data da concretagem; resultado de 28 dias abaixo do " +
    "FCK marca a concretagem como reprovada.</p>" +
    desenharTabelaDaConcretagem();
}

// Registra a concretagem com os rompimentos conhecidos
function registrarConcretagem() {
  var local = textoDoCampoDaSeguranca("campo-local-da-concretagem");
  var data = textoDoCampoDaSeguranca("campo-data-da-concretagem");
  if (!local || !data) {
    alert("Informe o local e a data da concretagem.");
    return;
  }
  var concretagens = carregarRegistrosDaAdministracao("concretagensRegistradas");
  concretagens.push({
    local: local,
    indice: textoDoCampoDaSeguranca("campo-indice-da-concretagem"),
    betoneira: textoDoCampoDaSeguranca("campo-betoneira-da-concretagem"),
    setor: textoDoCampoDaSeguranca("campo-setor-da-concretagem"),
    data: data,
    hora: textoDoCampoDaSeguranca("campo-hora-da-concretagem"),
    numeroDaNotaFiscal: textoDoCampoDaSeguranca("campo-nota-da-concretagem"),
    numeroDoLacre: textoDoCampoDaSeguranca("campo-lacre-da-concretagem"),
    quantidadeDeCorposDeProva:
      numeroDoCampoDaAdministracao("campo-corpos-da-concretagem"),
    slump: numeroDoCampoDaAdministracao("campo-slump-da-concretagem"),
    fck: numeroDoCampoDaAdministracao("campo-fck-da-concretagem"),
    resultado7Dias:
      numeroDoCampoDaAdministracao("campo-resultado7-da-concretagem"),
    resultado14Dias:
      numeroDoCampoDaAdministracao("campo-resultado14-da-concretagem"),
    resultado28Dias:
      numeroDoCampoDaAdministracao("campo-resultado28-da-concretagem"),
    estrutura: local,
    fornecedor: textoDoCampoDaSeguranca("campo-fornecedor-da-concretagem"),
    volumePedido:
      numeroDoCampoDaAdministracao("campo-volume-pedido-da-concretagem"),
    volumeAplicado:
      numeroDoCampoDaAdministracao("campo-volume-aplicado-da-concretagem"),
    ondeEstaoCorposDeProva:
      textoDoCampoDaSeguranca("campo-onde-corpos-da-concretagem"),
    fotos: imagensDasFotosPendentes(fotosPendentesDoConcreto),
    nomesDasFotos: nomesDasFotosPendentes(fotosPendentesDoConcreto),
    foto: imagensDasFotosPendentes(fotosPendentesDoConcreto)[0] || "",
    nomeDaFoto: nomesDasFotosPendentes(fotosPendentesDoConcreto)[0] || "",
    observacao: textoDoCampoDaSeguranca("campo-observacao-da-concretagem"),
    dataEHora: new Date().toISOString()
  });
  try {
    salvarRegistrosDaAdministracao("concretagensRegistradas", concretagens);
  } catch (erro) {
    alert("Não coube no aparelho. Tente fotos menores ou menos fotos.");
    return;
  }
  fotosPendentesDoConcreto = [];
  desenharTela();
}

// Tabela editável do rastreio de concretagem
function desenharTabelaDaConcretagem() {
  var concretagens = carregarRegistrosDaAdministracao("concretagensRegistradas");
  return desenharTabelaDaSeguranca({
    titulo: "Rastreio de concretagem", tabela: "concretagensObra",
    registros: concretagens, colunas: colunasDaConcretagem(),
    classeDeSelecao: "selecao-da-concretagem",
    idDoBotaoGerar: "botao-gerar-da-concretagem",
    aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDaConcretagem()",
    aoApagar: "apagarRegistrosDaSeguranca('selecao-da-concretagem', " +
      "'concretagensRegistradas', 'uma concretagem', 'concretagens')",
    mensagemVazia: "Nenhuma concretagem registrada ainda.",
    celulas: function (concretagem, posicao) {
      var editar = "editarRegistroDaSeguranca(this, 'concretagensRegistradas')";
      var situacao = situacaoDaConcretagem(concretagem);
      var classeDaSituacao = situacao.indexOf("vencido") != -1 ||
          situacao == "Reprovada" ? "validade-vencida"
        : situacao == "Aprovada" ? "situacao-concluida-da-engenharia"
        : situacao.indexOf("Aguardando") == 0 ? "validade-vencendo" : "";
      function celulaPrevista(dias) {
        var prevista = dataPrevistaDoRompimento(concretagem, dias);
        var resultado = Number(concretagem["resultado" + dias + "Dias"]) || 0;
        var classe = !resultado && prevista && prevista < dataDeHoje()
          ? "validade-vencida" : "";
        return '<td class="' + classe + '">' + formatarData(prevista) + "</td>";
      }
      return celulaDeDataDaSeguranca(concretagem, posicao, "data", editar) +
        celulaDeTextoDaSeguranca(concretagem, posicao, "local", editar) +
        celulaDeTextoDaSeguranca(concretagem, posicao, "fornecedor", editar) +
        celulaDeNumeroDaSeguranca(concretagem, posicao, "volumePedido", editar) +
        celulaDeNumeroDaSeguranca(concretagem, posicao, "volumeAplicado", editar) +
        celulaDeTextoDaSeguranca(concretagem, posicao, "indice", editar) +
        celulaDeTextoDaSeguranca(concretagem, posicao, "betoneira", editar) +
        celulaDeTextoDaSeguranca(concretagem, posicao, "setor", editar) +
        celulaDeTextoDaSeguranca(concretagem, posicao,
          "numeroDaNotaFiscal", editar) +
        celulaDeTextoDaSeguranca(concretagem, posicao, "numeroDoLacre", editar) +
        celulaDeTextoDaSeguranca(concretagem, posicao, "hora", editar) +
        celulaDeNumeroDaSeguranca(concretagem, posicao,
          "quantidadeDeCorposDeProva", editar) +
        celulaDeTextoDaSeguranca(concretagem, posicao,
          "ondeEstaoCorposDeProva", editar) +
        celulaDeNumeroDaSeguranca(concretagem, posicao, "slump", editar) +
        celulaDeNumeroDaSeguranca(concretagem, posicao, "fck", editar) +
        celulaPrevista(7) +
        celulaDeNumeroDaSeguranca(concretagem, posicao, "resultado7Dias", editar) +
        celulaPrevista(14) +
        celulaDeNumeroDaSeguranca(concretagem, posicao, "resultado14Dias", editar) +
        celulaPrevista(28) +
        celulaDeNumeroDaSeguranca(concretagem, posicao, "resultado28Dias", editar) +
        '<td class="' + classeDaSituacao + '">' + situacao + "</td>" +
        "<td>" + (relatoriosDiariosDaObra().some(function (r) {
            return r.data == concretagem.data;
          }) ? "Com RDO" : "Sem RDO") + "</td>" +
        "<td>" + celulaDasFotosDoRegistro(concretagem,
          "Foto da concretagem") + "</td>" +
        celulaDeTextoDaSeguranca(concretagem, posicao, "observacao", editar);
    }
  });
}

// Planilha em branco da concretagem
function gerarPlanilhaEmBrancoDaConcretagem() {
  gerarPlanilhaEmBrancoDaSeguranca("Rastreabilidade do Concreto",
    ["Data", "Estrutura", "Fornecedor", "Volume pedido", "Volume aplicado", "Índice", "Betoneira", "Setor (kV)",
      "Nº NF", "Nº lacre", "Qtd. CP", "Slump (cm)", "FCK (MPa)",
      "7 dias (MPa)", "14 dias (MPa)", "28 dias (MPa)"],
    [2, 4, 3, 2, 2, 1, 2, 1, 2, 2, 1, 1, 1, 1, 1, 1]);
}

// Dashboard da concretagem em PDF colorido
function gerarDashboardDaConcretagemEmPdf() {
  var concretagens = carregarRegistrosDaAdministracao("concretagensRegistradas");
  gerarDashboardDaAdministracaoEmPdf({
    titulo: "Dashboard da Rastreabilidade do Concreto", ehDinheiro: false,
    cartoes: [
      { rotulo: "Concretagens", valor: String(concretagens.length) },
      { rotulo: "Aguardando rompimento",
        valor: String(concretagens.filter(function (concretagem) {
          return situacaoDaConcretagem(concretagem)
            .indexOf("Aguardando") == 0;
        }).length) },
      { rotulo: "Rompimentos vencidos",
        valor: String(concretagens.filter(function (concretagem) {
          return situacaoDaConcretagem(concretagem).indexOf("vencido") != -1;
        }).length) },
      { rotulo: "Aprovadas", valor: String(concretagens.filter(
          function (concretagem) {
            return situacaoDaConcretagem(concretagem) == "Aprovada";
          }).length) }
    ],
    paineis: [
      { titulo: "Concretagens por estrutura", cor: "#2f7df6",
        itens: somarRegistrosDaAdministracao(concretagens, "local",
          function () { return 1; }) },
      { titulo: "Corpos de prova por local", cor: "#2f9e6e",
        itens: somarRegistrosDaAdministracao(concretagens, "local",
          function (concretagem) {
            return Number(concretagem.quantidadeDeCorposDeProva) || 0;
          }) }
    ],
    grafico: { titulo: "Concretagens por período",
      dados: gruposPorPeriodoDaAdministracao(
        concretagens, "data", "periodoDoGraficoDaConcretagem", [
          { nome: "Concretagens", cor: "#2f7df6",
            valorDoRegistro: function () { return 1; } },
          { nome: "Corpos de prova", cor: "#2f9e6e",
            valorDoRegistro: function (concretagem) {
              return Number(concretagem.quantidadeDeCorposDeProva) || 0;
            } }
        ]) },
    tituloDaTabela: "Rastreio de concretagem",
    cabecalhosDaTabela: ["Data", "Local", "Índice", "Nº NF", "Nº lacre",
      "Qtd. CP", "Slump (cm)", "FCK (MPa)", "7 dias", "14 dias", "28 dias",
      "Situação"],
    linhasDaTabela: concretagens.map(function (concretagem) {
      return "<tr><td>" + formatarData(concretagem.data) + "</td><td>" +
        escaparTexto(concretagem.local || "") + "</td><td>" +
        escaparTexto(concretagem.indice || "") + "</td><td>" +
        escaparTexto(concretagem.numeroDaNotaFiscal || "") + "</td><td>" +
        escaparTexto(concretagem.numeroDoLacre || "") + "</td><td>" +
        (Number(concretagem.quantidadeDeCorposDeProva) || 0) + "</td><td>" +
        (Number(concretagem.slump) || 0) + "</td><td>" +
        (Number(concretagem.fck) || 0) + "</td><td>" +
        (Number(concretagem.resultado7Dias) || 0) + "</td><td>" +
        (Number(concretagem.resultado14Dias) || 0) + "</td><td>" +
        (Number(concretagem.resultado28Dias) || 0) + "</td><td>" +
        situacaoDaConcretagem(concretagem) + "</td></tr>";
    })
  });
}

// ===== RDO: entrada diária que alimenta os outros módulos =====
var fotosPendentesDoRdo = [];
var fotosPendentesDoConcreto = [];

// Imagem de uma foto guardada como texto ou como objeto
function imagemDaFotoGuardada(foto) {
  if (typeof foto == "string") return foto;
  return foto && (foto.imagem || foto.foto) || "";
}

// Nome da foto: arquivo escolhido, legenda antiga ou nome padrão
function nomeDaFotoGuardada(registro, foto, indiceDaFoto, nomePadrao) {
  if (foto && typeof foto == "object" && foto.nomeDoArquivo) {
    return foto.nomeDoArquivo;
  }
  if (registro && Array.isArray(registro.nomesDasFotos) &&
      registro.nomesDasFotos[indiceDaFoto]) {
    return registro.nomesDasFotos[indiceDaFoto];
  }
  if (registro && indiceDaFoto == 0 && registro.nomeDaFoto) {
    return registro.nomeDaFoto;
  }
  return registro && registro.legendaDaFoto || nomePadrao || "Foto";
}

// Fotos como foram guardadas, aceitando o formato antigo de uma só
function fotosGuardadasDoRegistro(registro) {
  if (!registro) return [];
  if (Array.isArray(registro.fotos)) {
    return registro.fotos.filter(function (foto) {
      return imagemDaFotoGuardada(foto);
    });
  }
  return registro.foto ? [registro.foto] : [];
}

// Só as imagens das fotos de um registro
function fotosDoRegistro(registro) {
  return fotosGuardadasDoRegistro(registro).map(imagemDaFotoGuardada);
}

// Imagens das fotos escolhidas, ainda não registradas
function imagensDasFotosPendentes(fotosPendentes) {
  return (fotosPendentes || []).map(imagemDaFotoGuardada).filter(Boolean);
}

// Nomes dos arquivos das fotos escolhidas, na mesma ordem
function nomesDasFotosPendentes(fotosPendentes) {
  return (fotosPendentes || []).filter(function (foto) {
    return imagemDaFotoGuardada(foto);
  }).map(function (foto) {
    return foto && typeof foto == "object" ? foto.nomeDoArquivo || "" : "";
  });
}

// Miniatura da tabela, com a quantidade de fotos a mais
function celulaDasFotosDoRegistro(registro, textoAlternativo) {
  var fotos = fotosDoRegistro(registro);
  if (!fotos.length) return "Sem foto";
  return '<span class="miniaturas-das-fotos"><img class="miniatura-da-foto" src="' +
    fotos[0] + '" alt="' + textoAlternativo + '">' +
    (fotos.length > 1 ? '<span class="quantidade-de-fotos">+' +
      (fotos.length - 1) + "</span>" : "") + "</span>";
}

// Todos os RDOs guardados no aparelho
function relatoriosDiariosDaObra() {
  return carregarRegistrosDaAdministracao("relatoriosDiariosDaObra");
}

// % de avanço gravado na atividade, ou nada nos registros antigos
function percentualDeAvancoRegistradoDaAtividade(atividade) {
  if (!atividade || atividade.percentualDeAvanco === undefined ||
      atividade.percentualDeAvanco === null ||
      atividade.percentualDeAvanco === "") return null;
  return Math.min(Math.max(
    Number(atividade.percentualDeAvanco) || 0, 0), 100);
}

// Quantidade prevista da etapa com o mesmo nome do serviço
function quantidadePrevistaDoServico(nomeDoServico) {
  var procurado = normalizarTextoDoColaborador(nomeDoServico);
  var etapa = carregarRegistrosDaAdministracao("etapasDoCronograma")
    .filter(function (item) {
      return normalizarTextoDoColaborador(item.etapa) == procurado;
    })[0];
  return etapa ? Number(etapa.quantidadePrevista) || 0 : 0;
}

// % de avanço da atividade; quantidade antiga converte pela prevista
function percentualDeAvancoDaAtividade(atividade, quantidadePrevista) {
  var registrado = percentualDeAvancoRegistradoDaAtividade(atividade);
  if (registrado !== null) return registrado;
  var prevista = quantidadePrevista === undefined
    ? quantidadePrevistaDoServico(atividade.servico)
    : Number(quantidadePrevista) || 0;
  if (prevista <= 0) return 0;
  return Math.min(Math.max(
    (Number(atividade.quantidade) || 0) / prevista * 100, 0), 100);
}

// % de avanço já arredondado, para mostrar e exportar
function percentualDeAvancoArredondado(valor) {
  return Math.round((Number(valor) || 0) * 10) / 10;
}

// % de avanço com o sinal, sem casa decimal desnecessária
function formatarPercentualDeAvanco(valor) {
  return String(percentualDeAvancoArredondado(valor))
    .replace(".", ",") + "%";
}

// Atividades dos RDOs com o mesmo nome de serviço da etapa
function atividadesDoServicoNosRdos(nomeDoServico) {
  var procurado = normalizarTextoDoColaborador(nomeDoServico);
  var atividades = [];
  relatoriosDiariosDaObra().forEach(function (relatorio) {
    atividadesDoRdo(relatorio).forEach(function (atividade) {
      if (normalizarTextoDoColaborador(atividade.servico) == procurado) {
        atividades.push(atividade);
      }
    });
  });
  return atividades;
}

// Soma do % de avanço do serviço nos RDOs, sem passar de 100%
function avancoDoServicoNosRdos(etapa) {
  var prevista = Number(etapa.quantidadePrevista) || 0;
  var soma = atividadesDoServicoNosRdos(etapa.etapa)
    .reduce(function (total, atividade) {
      return total + percentualDeAvancoDaAtividade(atividade, prevista);
    }, 0);
  return percentualDeAvancoArredondado(Math.min(Math.max(soma, 0), 100));
}

// Se algum RDO já fala do serviço, o avanço dele manda no progresso
function servicoTemAvancoNosRdos(etapa) {
  var prevista = Number(etapa.quantidadePrevista) || 0;
  return atividadesDoServicoNosRdos(etapa.etapa)
    .some(function (atividade) {
      return percentualDeAvancoRegistradoDaAtividade(atividade) !== null ||
        (prevista > 0 && (Number(atividade.quantidade) || 0) > 0);
    });
}

// Progresso da etapa: soma do % de avanço dos RDOs, ou o manual
function pesoDaEtapaDoCronograma(etapa, etapas) {
  var peso = 100;
  var partes = String(etapa.item || "1").split(".");
  for (var nivel = 1; nivel <= partes.length; nivel++) {
    var prefixo = partes.slice(0, nivel - 1).join(".");
    var irmaos = etapas.filter(function (outra) {
      var partesDaOutra = String(outra.item || "").split(".");
      return partesDaOutra.length == nivel &&
        partesDaOutra.slice(0, nivel - 1).join(".") == prefixo;
    }).length;
    if (irmaos > 0) peso = peso / irmaos;
  }
  return peso;
}

function concluidoDaEtapaDoCronograma(etapa, etapas) {
  var filhos = etapas.filter(function (outra) {
    var partes = String(outra.item || "").split(".");
    var partesDaEtapa = String(etapa.item || "").split(".");
    return partes.length == partesDaEtapa.length + 1 &&
      partes.slice(0, -1).join(".") == String(etapa.item);
  });
  if (!filhos.length) return Number(etapa.concluido) || 0;
  return filhos.reduce(function (total, filho) {
    return total + concluidoDaEtapaDoCronograma(filho, etapas);
  }, 0);
}

function progressoDaEtapaDoCronograma(etapa) {
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  var peso = pesoDaEtapaDoCronograma(etapa, etapas);
  if (!peso) return 0;
  return Math.min(Math.max(
    concluidoDaEtapaDoCronograma(etapa, etapas) / peso * 100, 0), 100);
}

function definirConcluidoDoCronograma(posicaoDaEtapa, valorNovo) {
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  var etapa = etapas[posicaoDaEtapa];
  if (!etapa || etapaEhResumoDoCronograma(etapa, etapas)) return;
  var peso = pesoDaEtapaDoCronograma(etapa, etapas);
  var valor = Number(String(valorNovo).replace(",", "."));
  if (isNaN(valor)) valor = 0;
  etapa.concluido = Math.min(Math.max(
    Math.round(valor * 100) / 100, 0), Math.round(peso * 100) / 100);
  salvarRegistrosDaAdministracao("etapasDoCronograma", etapas);
  desenharTela();
}

function ajustarConcluidoDoCronograma(posicaoDaEtapa, passo) {
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  var etapa = etapas[posicaoDaEtapa];
  if (!etapa || etapaEhResumoDoCronograma(etapa, etapas)) return;
  var peso = pesoDaEtapaDoCronograma(etapa, etapas);
  etapa.concluido = Math.min(Math.max(
    Math.round(((Number(etapa.concluido) || 0) + passo) * 100) / 100,
    0), Math.round(peso * 100) / 100);
  salvarRegistrosDaAdministracao("etapasDoCronograma", etapas);
  desenharTela();
}

// Soma do % de avanço de todas as atividades de um RDO
function percentualDeAvancoTotalDoRdo(relatorio) {
  return percentualDeAvancoArredondado(
    atividadesDoRdo(relatorio).reduce(function (total, atividade) {
      return total + percentualDeAvancoDaAtividade(atividade);
    }, 0));
}

// Lista pendente de cada destino, para juntar as fotos escolhidas
function fotosPendentesDoDestino(destino) {
  return destino == "rdo" ? fotosPendentesDoRdo : fotosPendentesDoConcreto;
}

// Mostra as prévias das fotos escolhidas, com botão de tirar
function mostrarPreviasDasFotos(destino) {
  var previa = document.getElementById("previa-das-fotos-" + destino);
  if (!previa) return;
  var fotos = fotosPendentesDoDestino(destino);
  previa.innerHTML = fotos.map(function (foto, posicao) {
    var nomeDoArquivo = nomeDaFotoGuardada(null, foto, posicao,
      "Foto escolhida");
    return '<span class="previa-de-uma-foto"><img src="' +
      imagemDaFotoGuardada(foto) + '" alt="' +
      escaparTexto(nomeDoArquivo) + '" title="' +
      escaparTexto(nomeDoArquivo) + '"><button type="button" ' +
      'class="botao-tirar-foto-pendente" title="Tirar esta foto" ' +
      'onclick="tirarFotoPendente(\'' + destino + '\', ' + posicao +
      ')">×</button><small class="nome-da-foto-pendente" title="' +
      escaparTexto(nomeDoArquivo) + '">' +
      escaparTexto(nomeDoArquivo) + "</small></span>";
  }).join("") + (fotos.length ? '<span class="total-de-fotos-pendentes">' +
    fotos.length + (fotos.length == 1 ? " foto" : " fotos") + "</span>" : "");
}

// Tira uma foto ainda não registrada da lista escolhida
function tirarFotoPendente(destino, posicao) {
  fotosPendentesDoDestino(destino).splice(posicao, 1);
  mostrarPreviasDasFotos(destino);
}

// Reduz as fotos antes de guardar, para não estourar o aparelho
function lerFotosReduzidas(campoDasFotos, destino) {
  var arquivos = Array.prototype.slice.call(campoDasFotos.files || []);
  if (!arquivos.length) return;
  var posicao = 0;
  function lerProxima() {
    if (posicao >= arquivos.length) {
      campoDasFotos.value = "";
      mostrarPreviasDasFotos(destino);
      return;
    }
    var leitor = new FileReader();
    leitor.onload = function () {
      var imagem = new Image();
      imagem.onload = function () {
        var maiorLado = 900;
        var escala = Math.min(1, maiorLado /
          Math.max(imagem.width, imagem.height, 1));
        var tela = document.createElement("canvas");
        tela.width = Math.max(1, Math.round(imagem.width * escala));
        tela.height = Math.max(1, Math.round(imagem.height * escala));
        tela.getContext("2d").drawImage(imagem, 0, 0, tela.width, tela.height);
        fotosPendentesDoDestino(destino).push({
          imagem: tela.toDataURL("image/jpeg", 0.72),
          nomeDoArquivo: arquivos[posicao].name || ""
        });
        posicao++;
        mostrarPreviasDasFotos(destino);
        lerProxima();
      };
      imagem.onerror = function () { posicao++; lerProxima(); };
      imagem.src = leitor.result;
    };
    leitor.onerror = function () { posicao++; lerProxima(); };
    leitor.readAsDataURL(arquivos[posicao]);
  }
  lerProxima();
}

// Campo de fotos com seleção múltipla e prévias das escolhidas
function campoDeFotoDaEngenharia(destino, rotulo) {
  return '<label class="campo-de-dois">' + rotulo +
    '<input type="file" accept="image/*" multiple ' +
    'onchange="lerFotosReduzidas(this, \'' + destino + '\')"></label>' +
    '<div class="campo-de-dois previas-das-fotos" id="previa-das-fotos-' +
    destino + '"></div>';
}

// Atividades de um RDO, aceitando também o formato antigo
function atividadesDoRdo(relatorio) {
  if (relatorio && Array.isArray(relatorio.atividades) &&
      relatorio.atividades.length) {
    return relatorio.atividades.map(function (atividade) {
      var copia = Object.assign({}, atividade);
      copia.equipe = atividade.equipe || atividade.frente || "";
      return copia;
    });
  }
  if (!relatorio || (!relatorio.equipe && !relatorio.frente &&
      !relatorio.servico)) return [];
  return [{ equipe: relatorio.equipe || relatorio.frente || "",
    servico: relatorio.servico || "",
    percentualDeAvanco: relatorio.percentualDeAvanco,
    quantidade: Number(relatorio.quantidade) || 0,
    descricao: relatorio.descricaoDaAtividade || "" }];
}

// Equipes de um RDO, sem repetir nome
function equipesDoRdo(relatorio) {
  var equipes = [];
  atividadesDoRdo(relatorio).forEach(function (atividade) {
    var equipe = String(atividade.equipe || "").trim();
    if (equipe && !equipes.some(function (existente) {
      return normalizarTextoDoColaborador(existente) ==
        normalizarTextoDoColaborador(equipe);
    })) equipes.push(equipe);
  });
  return equipes;
}

// Equipes cadastráveis do RDO, salvas no aparelho
var equipesPadraoDoRdo = ["Montagem", "Civil", "Elétrica"];

function carregarEquipesDoRdo() {
  var guardadas = localStorage.getItem("equipesDoRdo");
  if (!guardadas) return equipesPadraoDoRdo.slice();
  try {
    var equipes = JSON.parse(guardadas).filter(function (equipe) {
      return String(equipe || "").trim();
    });
    return equipes.length ? equipes : equipesPadraoDoRdo.slice();
  } catch (erro) {
    return equipesPadraoDoRdo.slice();
  }
}

function salvarEquipesDoRdo(equipes) {
  localStorage.setItem("equipesDoRdo", JSON.stringify(equipes));
}

// Acha a equipe cadastrada pelo nome digitado, sem caixa nem acento
function equipeCadastradaDoRdo(nome) {
  var procurada = normalizarTextoDoColaborador(nome);
  return carregarEquipesDoRdo().filter(function (equipe) {
    return normalizarTextoDoColaborador(equipe) == procurada;
  })[0] || "";
}

// Campos congelados do RDO, guardados no aparelho e no backup
function carregarCamposCongeladosDoRdo() {
  try {
    var campos = JSON.parse(
      localStorage.getItem("camposCongeladosDoRdo") || "{}");
    return campos && typeof campos == "object" && !Array.isArray(campos)
      ? campos : {};
  } catch (erro) {
    return {};
  }
}

function salvarCamposCongeladosDoRdo(campos) {
  try {
    localStorage.setItem("camposCongeladosDoRdo", JSON.stringify(campos));
    return true;
  } catch (erro) {
    return false;
  }
}

function campoDoRdoEstaCongelado(chaveDoCampo) {
  return Object.prototype.hasOwnProperty.call(
    carregarCamposCongeladosDoRdo(), chaveDoCampo);
}

// Valor congelado, ou o padrão quando o campo não está congelado
function valorCongeladoDoCampoDoRdo(chaveDoCampo, valorPadrao) {
  var campos = carregarCamposCongeladosDoRdo();
  if (!Object.prototype.hasOwnProperty.call(campos, chaveDoCampo)) {
    return valorPadrao === undefined ? "" : valorPadrao;
  }
  var valor = campos[chaveDoCampo];
  if (valor && typeof valor == "object") {
    return valor.valor === undefined ? "" : valor.valor;
  }
  return valor === null || valor === undefined ? "" : valor;
}

function classesDoCampoCongelavelDoRdo(chaveDoCampo) {
  return "campo-congelavel-do-rdo" +
    (campoDoRdoEstaCongelado(chaveDoCampo) ? " campo-congelado-do-rdo" : "");
}

function atributoDoCampoCongelavelDoRdo(chaveDoCampo) {
  return ' data-campo-congelavel="' +
    escaparTexto(chaveDoCampo).replace(/"/g, "&quot;") + '"';
}

// Botão pequeno de floco de neve para congelar e descongelar
function botaoDeCongelarCampoDoRdo(chaveDoCampo, nomeDoCampo) {
  var congelado = campoDoRdoEstaCongelado(chaveDoCampo);
  var explicacao = congelado
    ? "Descongelar " + nomeDoCampo
    : "Congelar " + nomeDoCampo + " para o próximo RDO";
  return '<button type="button" class="botao-congelar-campo-do-rdo' +
    (congelado ? " congelado" : "") + '" data-chave-congelada="' +
    escaparTexto(chaveDoCampo).replace(/"/g, "&quot;") +
    '" aria-pressed="' + congelado + '" title="' + explicacao +
    '" aria-label="' + explicacao +
    '" onmousedown="event.preventDefault()" ' +
    'onclick="event.preventDefault(); event.stopPropagation(); ' +
    'alternarCongelamentoDoCampoDoRdo(this)">❄</button>';
}

// Chave estável de nome ou quantidade de uma lista do RDO
function chaveDoItemDaListaDoRdo(tipoDoCampo, tipoDaLista, nomeDoItem) {
  return tipoDoCampo + "|" + tipoDaLista + "|" +
    encodeURIComponent(normalizarTextoDoColaborador(nomeDoItem));
}

// Chave estável de um campo da atividade, pela posição dela
function chaveDaAtividadeDoRdo(posicaoDaAtividade, campoDaAtividade) {
  return "atividade|" + posicaoDaAtividade + "|" + campoDaAtividade;
}

// Atualiza floco, campo e contêiner depois de congelar ou descongelar
function atualizarVisualDoCampoCongeladoDoRdo(chaveDoCampo) {
  var congelado = campoDoRdoEstaCongelado(chaveDoCampo);
  document.querySelectorAll(".botao-congelar-campo-do-rdo")
    .forEach(function (botao) {
      if (botao.dataset.chaveCongelada != chaveDoCampo) return;
      botao.classList.toggle("congelado", congelado);
      botao.setAttribute("aria-pressed", congelado);
      var nomeDoCampo = botao.getAttribute("aria-label")
        .replace(/^(Descongelar|Congelar) /, "")
        .replace(/ para o próximo RDO$/, "");
      var explicacao = congelado
        ? "Descongelar " + nomeDoCampo
        : "Congelar " + nomeDoCampo + " para o próximo RDO";
      botao.title = explicacao;
      botao.setAttribute("aria-label", explicacao);
      var contenedor = botao.closest(".campo-congelavel-do-rdo");
      if (contenedor) {
        contenedor.classList.toggle("campo-congelado-do-rdo", congelado);
      }
    });
  document.querySelectorAll("[data-campo-congelavel]")
    .forEach(function (campo) {
      if (campo.dataset.campoCongelavel != chaveDoCampo) return;
      campo.classList.toggle("campo-congelado-do-rdo", congelado);
      var contenedor = campo.closest(".campo-congelavel-do-rdo");
      if (contenedor) {
        contenedor.classList.toggle("campo-congelado-do-rdo", congelado);
      }
    });
}

// Valor que está na tela para guardar ao congelar ou ao editar
function valorAtualDoCampoCongelavelDoRdo(chaveDoCampo) {
  if (chaveDoCampo.indexOf("condicao-do-tempo|") == 0) {
    var periodo = chaveDoCampo.split("|")[1];
    var marcada = document.querySelector(
      '.condicao-do-tempo-do-rdo[data-periodo="' + periodo + '"]:checked');
    return marcada ? marcada.dataset.condicao : "";
  }
  var campo = Array.from(document.querySelectorAll(
    "[data-campo-congelavel]")).filter(function (item) {
      return item.dataset.campoCongelavel == chaveDoCampo;
    })[0];
  return campo ? campo.value : valorCongeladoDoCampoDoRdo(chaveDoCampo);
}

// Congela o valor atual; clicar de novo descongela sem apagar a tela
function alternarCongelamentoDoCampoDoRdo(botao) {
  var chaveDoCampo = botao.dataset.chaveCongelada;
  var campos = carregarCamposCongeladosDoRdo();
  if (Object.prototype.hasOwnProperty.call(campos, chaveDoCampo)) {
    delete campos[chaveDoCampo];
    if (!salvarCamposCongeladosDoRdo(campos)) {
      alert("Não coube no aparelho para descongelar este campo.");
    }
    atualizarVisualDoCampoCongeladoDoRdo(chaveDoCampo);
    return;
  }
  var linhaDaLista = botao.closest(".linha-da-lista-do-rdo");
  if (linhaDaLista) {
    var nomeDoItem = linhaDaLista.querySelector(
      ".nome-do-item-do-rdo").value.trim();
    if (!nomeDoItem) {
      alert("Dê um nome a esta linha antes de congelar.");
      return;
    }
    chaveDoCampo = chaveDoItemDaListaDoRdo(
      chaveDoCampo.split("|")[0], linhaDaLista.dataset.lista, nomeDoItem);
    botao.dataset.chaveCongelada = chaveDoCampo;
    var campoDaLinha = linhaDaLista.querySelector(
      chaveDoCampo.indexOf("nome|") == 0
        ? ".nome-do-item-do-rdo" : ".quantidade-do-item-do-rdo");
    campoDaLinha.dataset.campoCongelavel = chaveDoCampo;
  }
  var valor = valorAtualDoCampoCongelavelDoRdo(chaveDoCampo);
  if (chaveDoCampo.indexOf("quantidade|") == 0 && linhaDaLista) {
    campos[chaveDoCampo] = { valor: valor, nome: nomeDoItem };
  } else {
    campos[chaveDoCampo] = valor;
  }
  if (!salvarCamposCongeladosDoRdo(campos)) {
    alert("Não coube no aparelho para congelar este campo.");
  }
  atualizarVisualDoCampoCongeladoDoRdo(chaveDoCampo);
}

// Editar um campo congelado atualiza o valor guardado
function sincronizarCampoCongeladoDoRdo(campo) {
  if (campo.type == "radio") return;
  var chaveDoCampo = campo.dataset.campoCongelavel;
  if (!chaveDoCampo) return;
  var campos = carregarCamposCongeladosDoRdo();
  if (!Object.prototype.hasOwnProperty.call(campos, chaveDoCampo)) return;
  if (chaveDoCampo.indexOf("quantidade|") == 0) {
    var linhaDaLista = campo.closest(".linha-da-lista-do-rdo");
    var nomeDoItem = linhaDaLista ? linhaDaLista.querySelector(
      ".nome-do-item-do-rdo").value.trim() : "";
    campos[chaveDoCampo] = { valor: campo.value, nome: nomeDoItem };
  } else {
    campos[chaveDoCampo] = campo.value;
  }
  salvarCamposCongeladosDoRdo(campos);
}

// Renomear a linha move o nome congelado e reaponta a quantidade
function atualizarChavesCongeladasDaLinhaDoRdo(campoDoNome) {
  var linhaDaLista = campoDoNome.closest(".linha-da-lista-do-rdo");
  if (!linhaDaLista) return;
  var tipoDaLista = linhaDaLista.dataset.lista;
  var nomeNovo = campoDoNome.value.trim();
  var chaveAntigaDoNome = campoDoNome.dataset.campoCongelavel;
  var chaveNovaDoNome = chaveDoItemDaListaDoRdo(
    "nome", tipoDaLista, nomeNovo);
  var campos = carregarCamposCongeladosDoRdo();
  if (Object.prototype.hasOwnProperty.call(campos, chaveAntigaDoNome) &&
      chaveAntigaDoNome != chaveNovaDoNome) {
    delete campos[chaveAntigaDoNome];
    if (nomeNovo) campos[chaveNovaDoNome] = nomeNovo;
    salvarCamposCongeladosDoRdo(campos);
  } else if (Object.prototype.hasOwnProperty.call(
      campos, chaveNovaDoNome)) {
    campos[chaveNovaDoNome] = nomeNovo;
    salvarCamposCongeladosDoRdo(campos);
  }
  campoDoNome.dataset.campoCongelavel = chaveNovaDoNome;
  var botoes = linhaDaLista.querySelectorAll(
    ".botao-congelar-campo-do-rdo");
  if (botoes[0]) botoes[0].dataset.chaveCongelada = chaveNovaDoNome;
  var campoDaQuantidade = linhaDaLista.querySelector(
    ".quantidade-do-item-do-rdo");
  var chaveNovaDaQuantidade = chaveDoItemDaListaDoRdo(
    "quantidade", tipoDaLista, nomeNovo);
  campoDaQuantidade.dataset.campoCongelavel = chaveNovaDaQuantidade;
  if (botoes[1]) botoes[1].dataset.chaveCongelada = chaveNovaDaQuantidade;
  atualizarVisualDoCampoCongeladoDoRdo(chaveNovaDoNome);
  atualizarVisualDoCampoCongeladoDoRdo(chaveNovaDaQuantidade);
}

// Liga a sincronização dos campos congelados já desenhados
function prepararCamposCongeladosDoRdo(raiz) {
  var alcance = raiz || document;
  alcance.querySelectorAll("[data-campo-congelavel]")
    .forEach(function (campo) {
      if (campo.type == "radio" ||
          campo.dataset.congelamentoPreparado) return;
      campo.dataset.congelamentoPreparado = "sim";
      function aoEditar() {
        if (campo.classList.contains("nome-do-item-do-rdo")) {
          atualizarChavesCongeladasDaLinhaDoRdo(campo);
        } else {
          sincronizarCampoCongeladoDoRdo(campo);
        }
      }
      campo.addEventListener("input", aoEditar);
      campo.addEventListener("change", aoEditar);
    });
  alcance.querySelectorAll(".condicao-do-tempo-do-rdo")
    .forEach(function (marcacao) {
      if (marcacao.dataset.congelamentoPreparado) return;
      marcacao.dataset.congelamentoPreparado = "sim";
      marcacao.addEventListener("change", function () {
        var chaveDoCampo = "condicao-do-tempo|" + marcacao.dataset.periodo;
        var campos = carregarCamposCongeladosDoRdo();
        if (!Object.prototype.hasOwnProperty.call(campos, chaveDoCampo)) {
          return;
        }
        campos[chaveDoCampo] = marcacao.dataset.condicao;
        salvarCamposCongeladosDoRdo(campos);
      });
    });
}

// Antes de registrar, guarda a última edição de cada campo congelado
function sincronizarCamposCongeladosDoRdo() {
  document.querySelectorAll("[data-campo-congelavel]")
    .forEach(function (campo) {
      if (campo.classList.contains("nome-do-item-do-rdo")) {
        atualizarChavesCongeladasDaLinhaDoRdo(campo);
      } else {
        sincronizarCampoCongeladoDoRdo(campo);
      }
    });
  ["manha", "tarde", "noiteAnterior"].forEach(function (periodo) {
    var chaveDoCampo = "condicao-do-tempo|" + periodo;
    var campos = carregarCamposCongeladosDoRdo();
    if (!Object.prototype.hasOwnProperty.call(campos, chaveDoCampo)) return;
    campos[chaveDoCampo] = valorAtualDoCampoCongelavelDoRdo(chaveDoCampo);
    salvarCamposCongeladosDoRdo(campos);
  });
}

// Campo com sugestões e floco de neve, no padrão da folha do RDO
function campoComSugestoesCongelavelDoRdo(classeDoCampo, idDoCampo, rotulo,
    textoDeExemplo, fonte, funcaoAoMudar, valorInicial, chaveDoCampo,
    nomeDoCampo) {
  chaveDoCampo = chaveDoCampo || idDoCampo;
  var valor = valorCongeladoDoCampoDoRdo(chaveDoCampo, valorInicial || "");
  var html = campoComSugestoesDaAdministracao(
    classeDoCampo + " " + classesDoCampoCongelavelDoRdo(chaveDoCampo),
    idDoCampo, rotulo, textoDeExemplo, fonte, funcaoAoMudar, valor, true);
  html = html.replace('<input id="' + idDoCampo + '"',
    '<input class="' +
    (campoDoRdoEstaCongelado(chaveDoCampo)
      ? "campo-congelado-do-rdo" : "") + '"' +
    atributoDoCampoCongelavelDoRdo(chaveDoCampo) +
    ' id="' + idDoCampo + '"');
  return html.slice(0, -8) +
    botaoDeCongelarCampoDoRdo(chaveDoCampo, nomeDoCampo) + "</label>";
}

// Campo de seleção com floco de neve, no padrão da folha do RDO
function campoDeSelecaoCongelavelDoRdo(classeDoCampo, idDoCampo, rotulo,
    opcoes, nomeDoCampo) {
  var valor = valorCongeladoDoCampoDoRdo(idDoCampo, "");
  var html = campoDeSelecaoDaEngenharia(
    classeDoCampo + " " + classesDoCampoCongelavelDoRdo(idDoCampo),
    idDoCampo, rotulo, opcoes, valor);
  html = html.replace('<select id="' + idDoCampo + '">',
    '<select class="' +
    (campoDoRdoEstaCongelado(idDoCampo)
      ? "campo-congelado-do-rdo" : "") + '"' +
    atributoDoCampoCongelavelDoRdo(idDoCampo) +
    ' id="' + idDoCampo + '">');
  return html.slice(0, -8) +
    botaoDeCongelarCampoDoRdo(idDoCampo, nomeDoCampo) + "</label>";
}

// Cadastra a equipe digitada sem redesenhar nem apagar o formulário
function adicionarEquipeDoRdo(idDoCampo) {
  var campo = document.getElementById(idDoCampo);
  if (!campo) return;
  var nome = (campo.value || "").trim() || prompt("Nome da nova equipe:");
  if (!nome) return;
  nome = nome.trim();
  if (equipeCadastradaDoRdo(nome)) {
    alert("Essa equipe já está na lista.");
    return;
  }
  var equipes = carregarEquipesDoRdo();
  equipes.push(nome);
  salvarEquipesDoRdo(equipes);
  campo.value = nome;
  fecharSugestoesDoColaborador(idDoCampo);
  alert(nome + " entrou na lista de equipes.");
}

// Remove a equipe digitada da lista, sem apagar RDOs já registrados
function removerEquipeDoRdo(idDoCampo) {
  var campo = document.getElementById(idDoCampo);
  if (!campo) return;
  var nome = equipeCadastradaDoRdo((campo.value || "").trim());
  if (!nome) {
    alert("Digite ou escolha uma equipe cadastrada para remover.");
    return;
  }
  var equipes = carregarEquipesDoRdo();
  if (equipes.length == 1) {
    alert("Precisa ficar pelo menos uma equipe na lista.");
    return;
  }
  if (!confirm("Remover " + nome + " da lista de equipes?")) return;
  salvarEquipesDoRdo(equipes.filter(function (equipe) {
    return equipe != nome;
  }));
  fecharSugestoesDoColaborador(idDoCampo);
}

// Soma as quantidades de uma lista do RDO
function totalDaListaDoRdo(lista) {
  return (lista || []).reduce(function (total, item) {
    return total + (Number(item.quantidade) || 0);
  }, 0);
}

// Efetivo total do dia, mão de obra indireta mais direta
function totalDoEfetivoDoRdo(relatorio) {
  return totalDaListaDoRdo(relatorio.efetivoIndireto) +
    totalDaListaDoRdo(relatorio.efetivoDireto);
}

// Número do RDO, com sequência para registros antigos
function numeroDoRdoDoRegistro(relatorio, posicao) {
  return Number(relatorio.numeroDoRdo) || (posicao + 1);
}

// Próximo número da sequência de RDOs
function proximoNumeroDoRdo() {
  return relatoriosDiariosDaObra().reduce(function (maior, relatorio, posicao) {
    return Math.max(maior, numeroDoRdoDoRegistro(relatorio, posicao));
  }, 0) + 1;
}

// Dias decorridos da assinatura do contrato até o RDO
function diasDecorridosDoRdo(relatorio) {
  if (!relatorio.dataAssinaturaContrato || !relatorio.data) return "";
  var inicio = new Date(relatorio.dataAssinaturaContrato + "T12:00:00");
  var fim = new Date(relatorio.data + "T12:00:00");
  if (isNaN(inicio) || isNaN(fim)) return "";
  return Math.max(0, Math.round((fim - inicio) / 86400000));
}

// Funções e equipamentos que já vêm na lista para ajustar
var funcoesIndiretasPadraoDoRdo = ["Gerente de Projetos",
  "Engenheiro Eletricista", "Engenheiro Civil", "Administrador",
  "Assistente Administrativo", "Assistente Técnico",
  "Técnico de Segurança do Trabalho", "Almoxarife", "Topógrafo", "Zelador"];
var funcoesDiretasPadraoDoRdo = ["Encarregado Civil", "Oficial Armador",
  "Carpinteiro", "Pedreiro", "Pintor", "Servente",
  "Montador Eletromecânico", "Eletricista", "Operador de Máquinas"];
var equipamentosPadraoDoRdo = ["Caminhão Caçamba", "Caminhão Munck",
  "Container Escritório", "Container Almoxarifado", "Container WC",
  "Escavadeira", "Retroescavadeira", "Betoneira", "Gerador", "Guindaste",
  "Plataforma Elevatória", "Ônibus", "Pick-up", "Veículo Leve",
  "Estação Total", "Tendas", "Vibrador de Concreto", "Compactador"];

// Lista padrão do formulário, nomes sem quantidade
function listaInicialDoRdo(nomesPadrao, campoDoNome) {
  return nomesPadrao.map(function (nome) {
    var item = { quantidade: "" };
    item[campoDoNome] = nome;
    return item;
  });
}

// Itens do RDO em ordem alfabética, vazios por último
function ordenarItensDoRdo(itens, campoDoNome) {
  return (itens || []).slice().sort(function (primeiro, segundo) {
    var nomePrimeiro = String(primeiro[campoDoNome] || "").trim();
    var nomeSegundo = String(segundo[campoDoNome] || "").trim();
    if (!nomePrimeiro) return nomeSegundo ? 1 : 0;
    if (!nomeSegundo) return -1;
    var a = normalizarTextoDoColaborador(nomePrimeiro);
    var b = normalizarTextoDoColaborador(nomeSegundo);
    return a < b ? -1 : a > b ? 1 : 0;
  });
}

// Grade alfabética descendo pelas colunas, sem buraco no fim
function organizarGradeDaListaDoRdo(grade) {
  var linhas = Array.from(grade.querySelectorAll(".linha-da-lista-do-rdo"));
  if (!linhas.length || !grade.clientWidth) return;
  var ordenadas = linhas.slice().sort(function (primeira, segunda) {
    var nomePrimeira = primeira.querySelector(".nome-do-item-do-rdo").value.trim();
    var nomeSegunda = segunda.querySelector(".nome-do-item-do-rdo").value.trim();
    if (!nomePrimeira) return nomeSegunda ? 1 : 0;
    if (!nomeSegunda) return -1;
    var a = normalizarTextoDoColaborador(nomePrimeira);
    var b = normalizarTextoDoColaborador(nomeSegunda);
    return a < b ? -1 : a > b ? 1 : 0;
  });
  var larguraMinima = 360;
  var espaco = parseFloat(getComputedStyle(grade).columnGap) || 0;
  var colunas = Math.max(1, Math.min(ordenadas.length,
    Math.floor((grade.clientWidth + espaco) / (larguraMinima + espaco))));
  // Colunas equilibradas: alturas diferem no máximo um item
  var itensPorColuna = Math.floor(ordenadas.length / colunas);
  var colunasComItemAMais = ordenadas.length % colunas;
  var fileiras = itensPorColuna + (colunasComItemAMais ? 1 : 0);
  var inicioDeCadaColuna = [];
  var inicio = 0;
  for (var coluna = 0; coluna < colunas; coluna++) {
    inicioDeCadaColuna.push(inicio);
    inicio += itensPorColuna + (coluna < colunasComItemAMais ? 1 : 0);
  }
  grade.style.setProperty("--colunas-da-lista-do-rdo", colunas);
  grade.dataset.larguraOrganizada = grade.clientWidth;
  for (var fileira = 0; fileira < fileiras; fileira++) {
    // Última fileira pode ter menos itens: o último estica até a borda,
    // sem deslocar o início dos campos das suas colunas
    var itensNaFileira = fileira < itensPorColuna
      ? colunas : colunasComItemAMais;
    for (var colunaDaFileira = 0;
        colunaDaFileira < itensNaFileira; colunaDaFileira++) {
      var linha = ordenadas[inicioDeCadaColuna[colunaDaFileira] + fileira];
      linha.style.gridColumn = "";
      if (itensNaFileira < colunas &&
          colunaDaFileira == itensNaFileira - 1) {
        linha.style.gridColumn =
          "span " + (colunas - itensNaFileira + 1);
      }
      grade.appendChild(linha);
    }
  }
}

// Reorganiza as listas quando a largura da tela muda
function organizarListasDoRdo() {
  document.querySelectorAll(".grade-da-lista-do-rdo").forEach(function (grade) {
    organizarGradeDaListaDoRdo(grade);
    if (grade.dataset.observada || typeof ResizeObserver == "undefined") return;
    grade.dataset.observada = "sim";
    new ResizeObserver(function () {
      if (Math.abs(grade.clientWidth -
          Number(grade.dataset.larguraOrganizada || 0)) > 1) {
        organizarGradeDaListaDoRdo(grade);
      }
    }).observe(grade);
  });
}

// Nome do que a linha representa, para o botão de remover
function nomeDoTipoDaListaDoRdo(tipoDaLista) {
  return tipoDaLista == "equipamentos" ? "este equipamento" : "esta função";
}

// Junta nomes e quantidades congelados às linhas padrão da lista
function aplicarCamposCongeladosNaListaDoRdo(tipoDaLista, itens,
    campoDoNome) {
  var campos = carregarCamposCongeladosDoRdo();
  var resultado = (itens || []).map(function (item) {
    var copia = Object.assign({}, item);
    var nome = copia[campoDoNome] || "";
    var chaveDoNome = chaveDoItemDaListaDoRdo("nome", tipoDaLista, nome);
    if (Object.prototype.hasOwnProperty.call(campos, chaveDoNome)) {
      copia[campoDoNome] = valorCongeladoDoCampoDoRdo(chaveDoNome, nome);
    }
    var chaveDaQuantidade = chaveDoItemDaListaDoRdo(
      "quantidade", tipoDaLista, copia[campoDoNome]);
    if (Object.prototype.hasOwnProperty.call(campos, chaveDaQuantidade)) {
      copia.quantidade = valorCongeladoDoCampoDoRdo(
        chaveDaQuantidade, copia.quantidade);
    }
    return copia;
  });
  Object.keys(campos).forEach(function (chaveDoCampo) {
    var partes = chaveDoCampo.split("|");
    if (partes.length != 3 || partes[1] != tipoDaLista ||
        (partes[0] != "nome" && partes[0] != "quantidade")) return;
    var valor = campos[chaveDoCampo];
    var nome = partes[0] == "nome"
      ? valorCongeladoDoCampoDoRdo(chaveDoCampo)
      : valor && typeof valor == "object" ? valor.nome || "" : "";
    if (!String(nome).trim()) return;
    var existente = resultado.filter(function (item) {
      return normalizarTextoDoColaborador(item[campoDoNome]) ==
        normalizarTextoDoColaborador(nome);
    })[0];
    if (existente) return;
    var itemNovo = { quantidade: valorCongeladoDoCampoDoRdo(
      chaveDoItemDaListaDoRdo("quantidade", tipoDaLista, nome), "") };
    itemNovo[campoDoNome] = nome;
    resultado.push(itemNovo);
  });
  return resultado;
}

// Linha editável de função ou equipamento, com quantidade
function linhaDaListaDoRdo(tipoDaLista, item, campoDoNome) {
  var nome = item[campoDoNome] || "";
  var tipoDoItem = nomeDoTipoDaListaDoRdo(tipoDaLista);
  var chaveDoNome = chaveDoItemDaListaDoRdo("nome", tipoDaLista, nome);
  var chaveDaQuantidade = chaveDoItemDaListaDoRdo(
    "quantidade", tipoDaLista, nome);
  var quantidade = valorCongeladoDoCampoDoRdo(
    chaveDaQuantidade, item.quantidade);
  return '<div class="linha-da-lista-do-rdo" data-lista="' + tipoDaLista + '">' +
    '<input type="checkbox" class="selecao-da-linha-do-rdo" ' +
    'title="Selecionar ' + tipoDoItem + '" aria-label="Selecionar ' +
    tipoDoItem + '" onchange="marcarSelecaoDaLinhaDoRdo(this)">' +
    '<input class="nome-do-item-do-rdo' +
    (campoDoRdoEstaCongelado(chaveDoNome)
      ? " campo-congelado-do-rdo" : "") +
    '" autocomplete="off" value="' +
    escaparTexto(nome).replace(/"/g, "&quot;") + '"' +
    atributoDoCampoCongelavelDoRdo(chaveDoNome) +
    ' placeholder="Nome" aria-label="Nome">' +
    botaoDeCongelarCampoDoRdo(chaveDoNome,
      tipoDaLista == "equipamentos"
        ? "o nome deste equipamento" : "o nome desta função") +
    '<input class="quantidade-do-item-do-rdo' +
    (campoDoRdoEstaCongelado(chaveDaQuantidade)
      ? " campo-congelado-do-rdo" : "") +
    '" type="number" min="0" step="1" ' +
    'autocomplete="off" value="' +
    (quantidade === "" || quantidade === null ||
      quantidade === undefined ? "" : Number(quantidade) || 0) + '"' +
    atributoDoCampoCongelavelDoRdo(chaveDaQuantidade) +
    ' oninput="atualizarTotaisDoFormularioDoRdo()" ' +
    'aria-label="Quantidade">' +
    botaoDeCongelarCampoDoRdo(chaveDaQuantidade,
      tipoDaLista == "equipamentos"
        ? "a quantidade deste equipamento"
        : "a quantidade desta função") + '</div>';
}

// Bloco editável de efetivo ou equipamentos, como na planilha
function blocoDaListaDoRdo(titulo, tipoDaLista, itens, campoDoNome,
    rotuloDoBotao, rotuloDoTotal) {
  itens = aplicarCamposCongeladosNaListaDoRdo(
    tipoDaLista, itens, campoDoNome);
  return '<section class="secao-da-folha-do-rdo bloco-do-formulario-do-rdo">' +
    faixaDaFolhaDoRdo(titulo) +
    '<div class="subfaixa-da-folha-do-rdo"><span>Contratada</span>' +
    '<span>Qtd.</span></div>' +
    '<div class="grade-da-lista-do-rdo" id="lista-' + tipoDaLista + '-do-rdo">' +
    ordenarItensDoRdo(itens, campoDoNome).map(function (item) {
      return linhaDaListaDoRdo(tipoDaLista, item, campoDoNome);
    }).join("") + '</div>' +
    '<div class="total-da-folha-do-rdo"><span>' +
    (rotuloDoTotal || "Total") + '</span><strong id="total-' +
    tipoDaLista + '-do-rdo">' +
    (itens.some(function (item) {
      return item.quantidade !== "" && item.quantidade !== null &&
        item.quantidade !== undefined;
    }) ? totalDaListaDoRdo(itens) : "") +
    '</strong></div>' +
    '<div class="acoes-da-lista-do-rdo">' +
    '<button type="button" class="botao-oval botao-adicionar-linha-do-rdo" ' +
    'onclick="adicionarLinhaDaListaDoRdo(\'' + tipoDaLista + '\', \'' +
    campoDoNome + '\')">' + rotuloDoBotao + '</button>' +
    '<button type="button" class="botao-apagar" ' +
    'onclick="apagarSelecionadasDoRdo(\'' + tipoDaLista +
    '\')">Apagar selecionadas</button></div></section>';
}

// Adiciona linha em branco sem redesenhar o formulário
function adicionarLinhaDaListaDoRdo(tipoDaLista, campoDoNome) {
  var lista = document.getElementById("lista-" + tipoDaLista + "-do-rdo");
  if (!lista) return;
  var item = { quantidade: "" };
  item[campoDoNome] = "";
  lista.insertAdjacentHTML("beforeend",
    linhaDaListaDoRdo(tipoDaLista, item, campoDoNome));
  var linhaNova = lista.lastElementChild;
  prepararCamposCongeladosDoRdo(linhaNova);
  organizarGradeDaListaDoRdo(lista);
  linhaNova.querySelector(".nome-do-item-do-rdo").focus();
}

// Marcar a caixinha só destaca a linha, não apaga nada
function marcarSelecaoDaLinhaDoRdo(caixinha) {
  var linha = caixinha.closest(
    ".linha-da-lista-do-rdo, .linha-de-atividade-do-rdo");
  if (linha) linha.classList.toggle("selecionada", caixinha.checked);
}

// Nome das linhas de cada lista, para a confirmação
function nomeDasLinhasDoRdo(tipoDaLista, quantidade) {
  if (tipoDaLista == "atividades") {
    return quantidade == 1 ? "1 atividade" : quantidade + " atividades";
  }
  if (tipoDaLista == "equipamentos") {
    return quantidade == 1 ? "1 equipamento" : quantidade + " equipamentos";
  }
  return quantidade == 1 ? "1 função" : quantidade + " funções";
}

// Apaga as linhas marcadas da lista, com confirmação
function apagarSelecionadasDoRdo(tipoDaLista) {
  var seletor = tipoDaLista == "atividades" ?
    ".linha-de-atividade-do-rdo" :
    '.linha-da-lista-do-rdo[data-lista="' + tipoDaLista + '"]';
  var marcadas = Array.from(document.querySelectorAll(seletor))
    .filter(function (linha) {
      var caixinha = linha.querySelector(".selecao-da-linha-do-rdo");
      return caixinha && caixinha.checked;
    });
  if (!marcadas.length) {
    alert("Selecione pelo menos uma linha para apagar.");
    return;
  }
  if (!confirm("Apagar " + nomeDasLinhasDoRdo(tipoDaLista, marcadas.length) +
      " selecionada" + (marcadas.length == 1 ? "" : "s") + "?")) return;
  marcadas.forEach(function (linha) { linha.remove(); });
  organizarListasDoRdo();
  atualizarTotaisDoFormularioDoRdo();
}

// Lê uma lista editável do formulário, só com nome preenchido
function lerListaDoFormularioDoRdo(tipoDaLista, campoDoNome) {
  return Array.from(document.querySelectorAll(
    '.linha-da-lista-do-rdo[data-lista="' + tipoDaLista + '"]'))
    .map(function (linha) {
      var item = { quantidade: parseFloat(
        linha.querySelector(".quantidade-do-item-do-rdo").value) || 0 };
      item[campoDoNome] =
        linha.querySelector(".nome-do-item-do-rdo").value.trim();
      return item;
    }).filter(function (item) { return item[campoDoNome]; });
}

// Totais, chuva, dia da semana e datas acompanham a digitação
function atualizarTotaisDoFormularioDoRdo() {
  var totais = {};
  var preenchidos = {};
  [["efetivo-indireto", "efetivoIndireto"],
   ["efetivo-direto", "efetivoDireto"],
   ["equipamentos", "equipamentos"]].forEach(function (par) {
    totais[par[1]] = totalDaListaDoRdo(
      lerListaDoFormularioDoRdo(par[0], "nome"));
    preenchidos[par[1]] = Array.from(document.querySelectorAll(
      '.linha-da-lista-do-rdo[data-lista="' + par[0] +
      '"] .quantidade-do-item-do-rdo')).some(function (campo) {
        return campo.value.trim() !== "";
      });
    var campoDoTotal = document.getElementById("total-" + par[0] + "-do-rdo");
    if (campoDoTotal) {
      campoDoTotal.textContent = preenchidos[par[1]] ? totais[par[1]] : "";
    }
  });
  var resumo = {
    "resumo-indireta-do-rdo":
      preenchidos.efetivoIndireto ? totais.efetivoIndireto : "",
    "resumo-direta-do-rdo":
      preenchidos.efetivoDireto ? totais.efetivoDireto : "",
    "resumo-total-do-rdo": preenchidos.efetivoIndireto ||
      preenchidos.efetivoDireto
        ? totais.efetivoIndireto + totais.efetivoDireto : "",
    "resumo-equipamentos-do-rdo":
      preenchidos.equipamentos ? totais.equipamentos : ""
  };
  Object.keys(resumo).forEach(function (idDoCampo) {
    var campoDoResumo = document.getElementById(idDoCampo);
    if (campoDoResumo) campoDoResumo.textContent = resumo[idDoCampo];
  });
  var campoDaChuva = document.getElementById("campo-chuva-do-rdo");
  if (campoDaChuva) {
    var idsDaChuva = ["campo-chuva-noite-anterior-do-rdo",
      "campo-chuva-manha-do-rdo", "campo-chuva-tarde-do-rdo"];
    var digitouChuva = idsDaChuva.some(function (idDoCampo) {
      var campo = document.getElementById(idDoCampo);
      return campo && campo.value.trim() !== "";
    });
    var chuvaDoDia = idsDaChuva.reduce(function (total, idDoCampo) {
      return total + numeroDoCampoDaAdministracao(idDoCampo);
    }, 0);
    campoDaChuva.value = digitouChuva
      ? Math.round(chuvaDoDia * 10) / 10 : "";
  }
  var dataDoRdo = textoDoCampoDaSeguranca("campo-data-do-rdo");
  var campoDoDiaDaSemana =
    document.getElementById("campo-dia-da-semana-do-rdo");
  if (campoDoDiaDaSemana) {
    campoDoDiaDaSemana.value = diaDaSemanaDoRdo(dataDoRdo);
  }
  var campoDosDias = document.getElementById("dias-decorridos-do-rdo");
  if (campoDosDias) {
    var dias = diasDecorridosDoRdo({
      data: dataDoRdo,
      dataAssinaturaContrato:
        textoDoCampoDaSeguranca("campo-assinatura-contrato-do-rdo")
    });
    campoDosDias.value = dias === "" ? "" : dias + " dias";
  }
}

var contadorDeAtividadesDoRdo = 0;

// Próxima posição livre de atividade, sem repetir chave congelada
function proximaPosicaoDeAtividadeDoRdo() {
  var maior = 0;
  document.querySelectorAll(".linha-de-atividade-do-rdo")
    .forEach(function (linha) {
      maior = Math.max(maior,
        Number(linha.dataset.posicaoDaAtividade) || 0);
    });
  return maior + 1;
}

// Linha de atividade nova, zerada salvo nos campos congelados
function linhaDeAtividadeDoRdo(atividade, posicaoDaAtividade) {
  contadorDeAtividadesDoRdo += 1;
  var numero = contadorDeAtividadesDoRdo;
  atividade = atividade || {};
  posicaoDaAtividade = posicaoDaAtividade ||
    proximaPosicaoDeAtividadeDoRdo();
  var chaveDaEquipe = chaveDaAtividadeDoRdo(posicaoDaAtividade, "equipe");
  var chaveDoServico = chaveDaAtividadeDoRdo(posicaoDaAtividade, "servico");
  var chaveDoAvanco = chaveDaAtividadeDoRdo(
    posicaoDaAtividade, "percentualDeAvanco");
  var chaveDaDescricao = chaveDaAtividadeDoRdo(
    posicaoDaAtividade, "descricao");
  var avancoPadrao = percentualDeAvancoRegistradoDaAtividade(atividade);
  var avanco = valorCongeladoDoCampoDoRdo(chaveDoAvanco,
    avancoPadrao === null ? "" : avancoPadrao);
  var descricao = valorCongeladoDoCampoDoRdo(
    chaveDaDescricao, atividade.descricao || "");
  return '<div class="linha-de-atividade-do-rdo" ' +
    'data-posicao-da-atividade="' + posicaoDaAtividade + '">' +
    '<input type="checkbox" class="selecao-da-linha-do-rdo" ' +
    'title="Selecionar esta atividade" ' +
    'aria-label="Selecionar esta atividade" ' +
    'onchange="marcarSelecaoDaLinhaDoRdo(this)">' +
    '<div class="campo-da-atividade-do-rdo campo-da-equipe-do-rdo">' +
    campoComSugestoesCongelavelDoRdo("campo-interno-da-equipe-do-rdo",
      "campo-equipe-da-atividade-" + numero, "Equipe",
      "Escolha ou digite a equipe", "equipesDoRdo", "", "",
      chaveDaEquipe, "a equipe desta atividade") +
    '<div class="botoes-da-equipe-do-rdo">' +
    '<button type="button" class="botao-oval botao-da-equipe-do-rdo" ' +
    'onclick="adicionarEquipeDoRdo(\'campo-equipe-da-atividade-' +
    numero + '\')">＋ Adicionar equipe</button>' +
    '<button type="button" class="botao-oval botao-da-equipe-do-rdo" ' +
    'onclick="removerEquipeDoRdo(\'campo-equipe-da-atividade-' +
    numero + '\')">－ Remover equipe</button></div></div>' +
    campoComSugestoesCongelavelDoRdo(
      "campo-da-atividade-do-rdo campo-do-servico-da-atividade-do-rdo",
      "campo-servico-da-atividade-" + numero, "Serviço / etapa",
      "Mesmo nome da etapa do cronograma", "servicosDoRdo", "",
      atividade.servico || "", chaveDoServico,
      "o serviço desta atividade") +
    '<label class="campo-da-atividade-do-rdo ' +
    'campo-do-avanco-da-atividade-do-rdo ' +
    classesDoCampoCongelavelDoRdo(chaveDoAvanco) + '">% de Avanço' +
    '<input class="percentual-de-avanco-da-atividade-do-rdo' +
    (campoDoRdoEstaCongelado(chaveDoAvanco)
      ? " campo-congelado-do-rdo" : "") +
    '" type="number" min="0" max="100" step="any" autocomplete="off" ' +
    'placeholder="Ex.: 10" value="' +
    escaparTexto(avanco).replace(/"/g, "&quot;") + '"' +
    atributoDoCampoCongelavelDoRdo(chaveDoAvanco) + '>' +
    botaoDeCongelarCampoDoRdo(chaveDoAvanco,
      "o % de avanço desta atividade") + '</label>' +
    '<label class="campo-da-atividade-do-rdo ' +
    'descricao-da-atividade-do-rdo ' +
    classesDoCampoCongelavelDoRdo(chaveDaDescricao) + '">' +
    'Descrição da atividade<input class="texto-da-atividade-do-rdo' +
    (campoDoRdoEstaCongelado(chaveDaDescricao)
      ? " campo-congelado-do-rdo" : "") +
    '" autocomplete="off" value="' +
    escaparTexto(descricao).replace(/"/g, "&quot;") + '"' +
    atributoDoCampoCongelavelDoRdo(chaveDaDescricao) +
    ' placeholder="O que foi realizado por esta equipe">' +
    botaoDeCongelarCampoDoRdo(chaveDaDescricao,
      "a descrição desta atividade") + '</label></div>';
}

// Atividades iniciais, incluindo posições com algum campo congelado
function linhasDeAtividadesIniciaisDoRdo() {
  var maiorPosicao = 1;
  Object.keys(carregarCamposCongeladosDoRdo()).forEach(function (chave) {
    var partes = chave.split("|");
    if (partes[0] == "atividade") {
      maiorPosicao = Math.max(maiorPosicao, Number(partes[1]) || 1);
    }
  });
  var linhas = "";
  for (var posicao = 1; posicao <= maiorPosicao; posicao++) {
    linhas += linhaDeAtividadeDoRdo({}, posicao);
  }
  return linhas;
}

// Adiciona outra atividade sem perder o formulário
function adicionarAtividadeDoRdo() {
  var lista = document.getElementById("lista-de-atividades-do-rdo");
  if (!lista) return;
  lista.insertAdjacentHTML("beforeend", linhaDeAtividadeDoRdo({}));
  prepararCamposCongeladosDoRdo(lista.lastElementChild);
}

// Lê as atividades digitadas, só com algum campo preenchido
function lerAtividadesDoFormularioDoRdo() {
  return Array.from(document.querySelectorAll(".linha-de-atividade-do-rdo"))
    .map(function (linha) {
      var campos = linha.querySelectorAll("input:not(.selecao-da-linha-do-rdo)");
      return { equipe: campos[0].value.trim(),
        servico: campos[1].value.trim(),
        percentualDeAvanco: Math.min(Math.max(
          parseFloat(campos[2].value) || 0, 0), 100),
        descricao: campos[3].value.trim() };
    }).filter(function (atividade) {
      return atividade.equipe || atividade.servico ||
        atividade.percentualDeAvanco || atividade.descricao;
    }).sort(function (primeira, segunda) {
      var equipeA = normalizarTextoDoColaborador(primeira.equipe);
      var equipeB = normalizarTextoDoColaborador(segunda.equipe);
      if (equipeA != equipeB) return equipeA < equipeB ? -1 : 1;
      var servicoA = normalizarTextoDoColaborador(
        primeira.servico || primeira.descricao);
      var servicoB = normalizarTextoDoColaborador(
        segunda.servico || segunda.descricao);
      return servicoA < servicoB ? -1 : servicoA > servicoB ? 1 : 0;
    });
}

// PROCX da obra: traz o cabeçalho do último RDO dela
function preencherCabecalhoDoRdoPelaObra() {
  var obra = textoDoCampoDaSeguranca("campo-obra-do-rdo");
  if (!obra) return;
  var relatorios = relatoriosDiariosDaObra();
  for (var posicao = relatorios.length - 1; posicao >= 0; posicao--) {
    var relatorio = relatorios[posicao];
    if (normalizarTextoDoColaborador(relatorio.obra) !=
        normalizarTextoDoColaborador(obra)) continue;
    var pares = [["campo-cliente-do-rdo", relatorio.cliente],
      ["campo-local-do-rdo", relatorio.local],
      ["campo-contrato-do-rdo", relatorio.contrato],
      ["campo-assinatura-contrato-do-rdo", relatorio.dataAssinaturaContrato],
      ["campo-conclusao-contratual-do-rdo", relatorio.dataConclusaoContratual],
      ["campo-ordem-inicio-do-rdo", relatorio.dataOrdemInicio],
      ["campo-mobilizacao-do-rdo", relatorio.dataMobilizacao],
      ["campo-gestor-contratual-do-rdo", relatorio.gestorContratual],
      ["campo-engenheiro-residente-do-rdo", relatorio.engenheiroResidente],
      ["campo-gestor-cliente-do-rdo", relatorio.gestorCliente],
      ["campo-representantes-cliente-do-rdo", relatorio.representantesCliente]];
    pares.forEach(function (par) {
      var campo = document.getElementById(par[0]);
      if (campo && par[1] && !campoDoRdoEstaCongelado(par[0])) {
        campo.value = par[1];
      }
    });
    atualizarTotaisDoFormularioDoRdo();
    return;
  }
}

// Campo simples do cabeçalho, zerado salvo se estiver congelado
function campoDoCabecalhoDoRdo(classe, idDoCampo, rotulo, valor, tipo) {
  var valorMostrado = valorCongeladoDoCampoDoRdo(idDoCampo, valor || "");
  return '<label class="' + classe + " " +
    classesDoCampoCongelavelDoRdo(idDoCampo) +
    (tipo == "date" ? " campo-de-data-congelavel-do-rdo" : "") +
    '">' + rotulo +
    '<input class="' +
    (campoDoRdoEstaCongelado(idDoCampo)
      ? "campo-congelado-do-rdo" : "") + '" id="' + idDoCampo +
    '" type="' + (tipo || "text") + '" autocomplete="off" value="' +
    escaparTexto(valorMostrado).replace(/"/g, "&quot;") + '"' +
    atributoDoCampoCongelavelDoRdo(idDoCampo) +
    (tipo == "date" ? ' onchange="atualizarTotaisDoFormularioDoRdo()"' : "") +
    '>' + botaoDeCongelarCampoDoRdo(idDoCampo,
      "o campo " + rotulo.replace(/:$/, "").toLowerCase()) + '</label>';
}

// Colunas da tabela de RDOs
function colunasDoRdo() {
  return [
    { campo: "numeroDoRdo", nome: "Nº do RDO",
      valorDoFiltro: function (linha) {
        return numeroDoRdoDoRegistro(linha.registro, linha.posicao);
      },
      valorDaOrdenacao: function (linha) {
        return numeroDoRdoDoRegistro(linha.registro, linha.posicao);
      } },
    colunaDeDataDaSeguranca("data", "Data"),
    colunaDeTextoDaSeguranca("obra", "Obra"),
    colunaDeTextoDaSeguranca("cliente", "Cliente"),
    { campo: "equipesDoRdo", nome: "Equipe(s)",
      valorDoFiltro: function (linha) {
        return equipesDoRdo(linha.registro).join("; ");
      },
      valorDaOrdenacao: function (linha) {
        var equipes = equipesDoRdo(linha.registro);
        return equipes.length ? equipes[0] : "";
      } },
    { campo: "servicosDoRdo", nome: "Serviço(s)",
      valorDoFiltro: function (linha) {
        return atividadesDoRdo(linha.registro).map(function (atividade) {
          return atividade.servico;
        }).filter(Boolean).join("; ");
      },
      valorDaOrdenacao: function (linha) {
        var atividades = atividadesDoRdo(linha.registro);
        return atividades.length ? atividades[0].servico : "";
      } },
    { campo: "percentualDeAvancoTotalDoRdo", nome: "% de Avanço",
      valorDoFiltro: function (linha) {
        return percentualDeAvancoTotalDoRdo(linha.registro);
      },
      valorDaOrdenacao: function (linha) {
        return percentualDeAvancoTotalDoRdo(linha.registro);
      } },
    { campo: "efetivoTotalDoRdo", nome: "Efetivo",
      valorDoFiltro: function (linha) {
        return totalDoEfetivoDoRdo(linha.registro);
      },
      valorDaOrdenacao: function (linha) {
        return totalDoEfetivoDoRdo(linha.registro);
      } },
    { campo: "equipamentosTotalDoRdo", nome: "Equipamentos",
      valorDoFiltro: function (linha) {
        return totalDaListaDoRdo(linha.registro.equipamentos);
      },
      valorDaOrdenacao: function (linha) {
        return totalDaListaDoRdo(linha.registro.equipamentos);
      } },
    colunaDeTextoDaSeguranca("conferidoPor", "Quem conferiu"),
    colunaDeNumeroDaSeguranca("chuvaMm", "Chuva (mm)"),
    colunaDeTextoDaSeguranca("situacaoDoDia", "Situação do dia"),
    { campo: "fotoDoDia", nome: "Fotos",
      valorDoFiltro: function (linha) {
        var total = fotosDoRegistro(linha.registro).length;
        return total ? total + (total == 1 ? " foto" : " fotos") : "Sem foto";
      },
      valorDaOrdenacao: function (linha) {
        return fotosDoRegistro(linha.registro).length;
      } }
  ];
}

// Soma agrupando as atividades de todos os RDOs
function somarAtividadesDoRdo(campo, valorDaAtividade) {
  var somas = {};
  relatoriosDiariosDaObra().forEach(function (relatorio) {
    atividadesDoRdo(relatorio).forEach(function (atividade) {
      var nome = String(atividade[campo] || "").trim();
      if (!nome) return;
      somas[nome] = (somas[nome] || 0) + valorDaAtividade(atividade);
    });
  });
  return Object.keys(somas).map(function (nome) {
    return { nome: nome, valor: somas[nome] };
  }).filter(function (item) { return item.valor != 0; })
    .sort(function (a, b) { return b.valor - a.valor; });
}

// Painel do RDO: resumo do dia a dia registrado
function desenharPainelDoRdo() {
  var relatorios = relatoriosDiariosDaObra();
  var mesAtual = dataDeHoje().slice(0, 7);
  var doMes = relatorios.filter(function (relatorio) {
    return String(relatorio.data || "").slice(0, 7) == mesAtual;
  });
  var grafico = gruposPorPeriodoDaAdministracao(
    relatorios, "data", "periodoDoGraficoDoRdo", [
      { nome: "% de Avanço", classeDaColuna: "coluna-de-entrada",
        classeDaLegenda: "cor-entrada", cor: "#2f9e6e",
        valorDoRegistro: function (relatorio) {
          return percentualDeAvancoTotalDoRdo(relatorio);
        } },
      { nome: "Chuva (mm)", classeDaColuna: "coluna-de-transferencia",
        classeDaLegenda: "cor-transferencia", cor: "#2f7df6",
        valorDoRegistro: function (relatorio) {
          return Number(relatorio.chuvaMm) || 0;
        } }
    ]);
  return desenharResumoDaSeguranca([
      { rotulo: "RDOs registrados", valor: relatorios.length },
      { rotulo: "RDOs no mês", valor: doMes.length },
      { rotulo: "Dias parados no mês", valor: doMes.filter(function (r) {
          return r.situacaoDoDia == "Parado"; }).length },
      { rotulo: "Chuva no mês (mm)", valor: Math.round(doMes.reduce(
          function (total, r) { return total + (Number(r.chuvaMm) || 0); },
          0) * 10) / 10 }
    ]) + '<div class="grade-do-painel">' +
    cartaoDeBarrasDaAdministracao("Atividades por equipe",
      somarAtividadesDoRdo("equipe", function () { return 1; }),
      "barra-de-transferencia", "Nenhum RDO registrado ainda.", false) +
    cartaoDeBarrasDaAdministracao("% de Avanço por serviço",
      somarAtividadesDoRdo("servico", function (a) {
        return percentualDeAvancoDaAtividade(a);
      }).map(function (item) {
        return { nome: item.nome,
          valor: percentualDeAvancoArredondado(Math.min(item.valor, 100)) };
      }), "barra-de-entrada", "Nenhum serviço registrado ainda.", false) +
    desenharGraficoPorPeriodoDaAdministracao("Avanço e chuva por período",
      grafico, "periodoDoGraficoDoRdo", "trocarPeriodoDoGraficoDoRdo",
      false) + "</div>";
}

function trocarPeriodoDoGraficoDoRdo(periodo) {
  estado.periodoDoGraficoDoRdo = periodo;
  desenharTela();
}

// Faixa azul de seção da folha do RDO, como na planilha modelo
function faixaDaFolhaDoRdo(titulo) {
  return '<div class="faixa-da-folha-do-rdo">' + titulo + '</div>';
}

// Dia da semana da data do RDO, por extenso
function diaDaSemanaDoRdo(data) {
  var dia = new Date(String(data || "") + "T12:00:00");
  if (isNaN(dia)) return "";
  var nome = dia.toLocaleDateString("pt-BR", { weekday: "long" });
  return nome.charAt(0).toUpperCase() + nome.slice(1);
}

// Célula numérica editável da folha do RDO
function campoNumericoDaFolhaDoRdo(idDoCampo, rotulo, valor, passo) {
  var valorMostrado = valorCongeladoDoCampoDoRdo(idDoCampo, valor);
  return '<label class="celula-da-folha-do-rdo ' +
    classesDoCampoCongelavelDoRdo(idDoCampo) +
    ' campo-numerico-congelavel-do-rdo">' + rotulo +
    '<input class="' +
    (campoDoRdoEstaCongelado(idDoCampo)
      ? "campo-congelado-do-rdo" : "") + '" id="' + idDoCampo +
    '" type="number" min="0" step="' + (passo || "1") +
    '" autocomplete="off" value="' +
    (valorMostrado === "" || valorMostrado === null ||
      valorMostrado === undefined ? "" : Number(valorMostrado) || 0) + '"' +
    atributoDoCampoCongelavelDoRdo(idDoCampo) +
    ' oninput="atualizarTotaisDoFormularioDoRdo()">' +
    botaoDeCongelarCampoDoRdo(idDoCampo,
      "o campo " + rotulo.toLowerCase()) + '</label>';
}

// Célula de texto editável da folha do RDO
function campoDeTextoDaFolhaDoRdo(idDoCampo, rotulo, valor, exemplo) {
  var valorMostrado = valorCongeladoDoCampoDoRdo(idDoCampo, valor || "");
  return '<label class="celula-da-folha-do-rdo ' +
    classesDoCampoCongelavelDoRdo(idDoCampo) + '">' + rotulo +
    '<input class="' +
    (campoDoRdoEstaCongelado(idDoCampo)
      ? "campo-congelado-do-rdo" : "") + '" id="' + idDoCampo +
    '" autocomplete="off" value="' +
    escaparTexto(valorMostrado).replace(/"/g, "&quot;") + '"' +
    atributoDoCampoCongelavelDoRdo(idDoCampo) +
    ' placeholder="' + exemplo + '">' +
    botaoDeCongelarCampoDoRdo(idDoCampo,
      "o campo " + rotulo.toLowerCase()) + '</label>';
}

// Condições do tempo por período, como na planilha modelo
function condicoesDoTempoDaFolhaDoRdo() {
  var periodos = [["manha", "Manhã"], ["tarde", "Tarde"],
    ["noiteAnterior", "Noite anterior"]];
  var condicoes = ["Bom", "Reflexo da chuva", "Chuva pesada"];
  return '<div class="tabela-do-tempo-do-rdo">' +
    '<div class="linha-do-tempo-do-rdo cabecalho-do-tempo-do-rdo">' +
    '<span>Condição</span>' + periodos.map(function (periodo) {
      var chaveDoCampo = "condicao-do-tempo|" + periodo[0];
      return '<span class="periodo-do-tempo-do-rdo ' +
        classesDoCampoCongelavelDoRdo(chaveDoCampo) + '">' + periodo[1] +
        botaoDeCongelarCampoDoRdo(chaveDoCampo,
          "a condição do tempo de " + periodo[1].toLowerCase()) +
        '</span>';
    }).join("") + '</div>' + condicoes.map(function (condicao) {
      return '<div class="linha-do-tempo-do-rdo"><span>' + condicao +
        '</span>' + periodos.map(function (periodo) {
          var chaveDoCampo = "condicao-do-tempo|" + periodo[0];
          var marcada = valorCongeladoDoCampoDoRdo(chaveDoCampo, "") ==
            condicao;
          return '<span><input type="radio" ' +
            'class="condicao-do-tempo-do-rdo' +
            (campoDoRdoEstaCongelado(chaveDoCampo)
              ? " campo-congelado-do-rdo" : "") +
            '" name="condicao-do-tempo-' + periodo[0] +
            '" data-periodo="' + periodo[0] +
            '" data-condicao="' + condicao + '"' +
            atributoDoCampoCongelavelDoRdo(chaveDoCampo) +
            (marcada ? " checked" : "") +
            ' aria-label="' + condicao + ' — ' + periodo[1] +
            '"></span>';
        }).join("") + '</div>';
    }).join("") + '</div>';
}

// Lê a condição marcada de cada período do dia
function lerCondicoesDoTempoDoRdo() {
  var condicoes = { manha: "", tarde: "", noiteAnterior: "" };
  document.querySelectorAll(".condicao-do-tempo-do-rdo:checked")
    .forEach(function (marcada) {
      condicoes[marcada.dataset.periodo] = marcada.dataset.condicao;
    });
  return condicoes;
}

// Condições do tempo em texto, para o documento impresso
function textoDasCondicoesDoTempoDoRdo(relatorio) {
  var condicoes = relatorio.condicoesDoTempo || {};
  var partes = [];
  if (condicoes.manha) partes.push("Manhã: " + condicoes.manha);
  if (condicoes.tarde) partes.push("Tarde: " + condicoes.tarde);
  if (condicoes.noiteAnterior) {
    partes.push("Noite anterior: " + condicoes.noiteAnterior);
  }
  return partes.join(" · ");
}

// Linha do resumo do efetivo, atualizada ao digitar
function linhaDoResumoDoEfetivoDoRdo(rotulo, idDoCampo, valor) {
  return '<div class="linha-do-resumo-do-rdo"><span>' + rotulo +
    '</span><strong id="' + idDoCampo + '">' + valor + '</strong></div>';
}

// Tela do RDO como folha editável, igual à planilha modelo
function desenharTelaDoRdo() {
  fotosPendentesDoRdo = [];
  var dias = diasDecorridosDoRdo({ data: dataDeHoje(),
    dataAssinaturaContrato: "" });
  var efetivoIndireto = listaInicialDoRdo(
    funcoesIndiretasPadraoDoRdo, "funcao");
  var efetivoDireto = listaInicialDoRdo(
    funcoesDiretasPadraoDoRdo, "funcao");
  var equipamentos = listaInicialDoRdo(
    equipamentosPadraoDoRdo, "equipamento");
  return cabecalhoDaEngenharia("RDO — Relatório Diário de Obra",
      "gerarDashboardDoRdoEmPdf") + desenharPainelDoRdo() +
    '<div class="formulario-de-entrada formulario-da-seguranca ' +
    'formulario-do-rdo folha-do-rdo-na-tela">' +
    '<div class="titulo-da-folha-do-rdo">RELATÓRIO DIÁRIO DE OBRA</div>' +
    '<div class="cabecalho-da-folha-do-rdo">' +
    '<div class="coluna-da-folha-do-rdo">' +
    campoComSugestoesCongelavelDoRdo("celula-da-folha-do-rdo",
      "campo-cliente-do-rdo", "CLIENTE:", "Quem contratou a obra",
      "clientesDoRdo", "", "", "", "o cliente") +
    campoComSugestoesCongelavelDoRdo("celula-da-folha-do-rdo",
      "campo-local-do-rdo", "LOCAL:", "Cidade / local da obra",
      "locaisDoRdo", "", "", "", "o local") +
    campoComSugestoesCongelavelDoRdo("celula-da-folha-do-rdo",
      "campo-obra-do-rdo", "OBRA:", "Nome único da obra", "obrasDoRdo",
      "preencherCabecalhoDoRdoPelaObra()", "", "", "a obra") +
    campoComSugestoesCongelavelDoRdo("celula-da-folha-do-rdo",
      "campo-contrato-do-rdo", "CONTRATO Nº:", "Número do contrato",
      "contratosDoRdo", "", "", "", "o contrato") +
    '</div><div class="coluna-da-folha-do-rdo">' +
    '<label class="celula-da-folha-do-rdo">R.D.O. Nº:<input value="' +
      proximoNumeroDoRdo() + '" readonly></label>' +
    '<label class="celula-da-folha-do-rdo">DATA:' +
      '<input id="campo-data-do-rdo" type="date" value="' + dataDeHoje() +
      '" onchange="atualizarTotaisDoFormularioDoRdo()"></label>' +
    '<label class="celula-da-folha-do-rdo">DIA DA SEMANA:' +
      '<input id="campo-dia-da-semana-do-rdo" readonly value="' +
      diaDaSemanaDoRdo(dataDeHoje()) + '"></label>' +
    '<label class="celula-da-folha-do-rdo">FOLHA:' +
      '<input value="1/2" readonly></label>' +
    '</div></div>' +
    '<div class="topo-da-folha-do-rdo">' +
    '<div class="coluna-da-folha-do-rdo">' +
    '<section class="secao-da-folha-do-rdo">' +
    faixaDaFolhaDoRdo("Informações contratuais") +
    campoDoCabecalhoDoRdo("celula-da-folha-do-rdo",
      "campo-assinatura-contrato-do-rdo",
      "Data de assinatura do contrato", "",
      "date") +
    campoDoCabecalhoDoRdo("celula-da-folha-do-rdo",
      "campo-conclusao-contratual-do-rdo",
      "Data da conclusão contratual", "",
      "date") +
    campoDoCabecalhoDoRdo("celula-da-folha-do-rdo",
      "campo-ordem-inicio-do-rdo",
      "Data da ordem de início definitiva", "",
      "date") +
    campoDoCabecalhoDoRdo("celula-da-folha-do-rdo",
      "campo-mobilizacao-do-rdo", "Data da mobilização",
      "", "date") +
    '<label class="celula-da-folha-do-rdo">Dias decorridos:' +
      '<input id="dias-decorridos-do-rdo" readonly value="' +
      (dias === "" ? "" : dias + " dias") + '"></label></section>' +
    '<section class="secao-da-folha-do-rdo secao-que-cresce-do-rdo">' +
    faixaDaFolhaDoRdo("Representantes") +
    campoComSugestoesCongelavelDoRdo("celula-da-folha-do-rdo",
      "campo-gestor-contratual-do-rdo", "Gestor contratual - contratada",
      "Nome do gestor", "representantesDoRdo", "",
      "", "", "o gestor contratual") +
    campoComSugestoesCongelavelDoRdo("celula-da-folha-do-rdo",
      "campo-engenheiro-residente-do-rdo",
      "Engenheiro residente - contratada", "Nome do engenheiro",
      "representantesDoRdo", "", "", "", "o engenheiro residente") +
    campoComSugestoesCongelavelDoRdo("celula-da-folha-do-rdo",
      "campo-gestor-cliente-do-rdo", "Gestor contratual - contratante",
      "Nome do gestor do cliente", "representantesDoRdo", "",
      "", "", "o gestor contratual do cliente") +
    campoComSugestoesCongelavelDoRdo("celula-da-folha-do-rdo",
      "campo-representantes-cliente-do-rdo",
      "Representantes - contratante", "Nomes dos representantes",
      "representantesDoRdo", "", "", "",
      "os representantes do cliente") +
    '</section></div>' +
    '<div class="coluna-da-folha-do-rdo">' +
    '<section class="secao-da-folha-do-rdo">' +
    faixaDaFolhaDoRdo("Pluviometria") +
    campoNumericoDaFolhaDoRdo("campo-chuva-noite-anterior-do-rdo",
      "Noite anterior (mm)", "", "any") +
    campoNumericoDaFolhaDoRdo("campo-chuva-manha-do-rdo",
      "Das 07:00 às 12:00 (mm)", "", "any") +
    campoNumericoDaFolhaDoRdo("campo-chuva-tarde-do-rdo",
      "Das 12:00 às 16:00 ou 17:00 (mm)", "", "any") +
    '<label class="celula-da-folha-do-rdo celula-de-total-do-rdo">' +
      'Chuva do dia (mm)<input id="campo-chuva-do-rdo" type="number" ' +
      'min="0" step="any" value="" readonly></label>' +
    campoDeSelecaoCongelavelDoRdo("celula-da-folha-do-rdo",
      "campo-situacao-do-rdo", "Situação do dia",
      ["", "Trabalhado", "Parcial", "Parado"],
      "a situação do dia") +
    '</section>' +
    '<section class="secao-da-folha-do-rdo">' +
    faixaDaFolhaDoRdo("Informe de acidentes de trabalho") +
    campoNumericoDaFolhaDoRdo("campo-acidentes-com-afastamento-do-rdo",
      "Acidentes com afastamento", "") +
    campoNumericoDaFolhaDoRdo("campo-acidentes-sem-afastamento-do-rdo",
      "Acidentes sem afastamento", "") +
    '</section>' +
    '<section class="secao-da-folha-do-rdo secao-que-cresce-do-rdo">' +
    faixaDaFolhaDoRdo("Horário de trabalho") +
    campoDeTextoDaFolhaDoRdo("campo-horario-segunda-a-quinta-do-rdo",
      "Segunda a quinta", "", "Ex.: 07:00 às 17:00") +
    campoDeTextoDaFolhaDoRdo("campo-horario-sexta-feira-do-rdo",
      "Sexta-feira", "", "Ex.: 07:00 às 16:00") +
    '</section></div>' +
    '<div class="coluna-da-folha-do-rdo">' +
    '<section class="secao-da-folha-do-rdo">' +
    faixaDaFolhaDoRdo("Condições do tempo") +
    condicoesDoTempoDaFolhaDoRdo() + '</section>' +
    '<section class="secao-da-folha-do-rdo secao-que-cresce-do-rdo">' +
    faixaDaFolhaDoRdo("Resumo efetivo") +
    linhaDoResumoDoEfetivoDoRdo("Mão de obra indireta",
      "resumo-indireta-do-rdo", "") +
    linhaDoResumoDoEfetivoDoRdo("Mão de obra direta",
      "resumo-direta-do-rdo", "") +
    linhaDoResumoDoEfetivoDoRdo("Total geral dia (indir. + dir.)",
      "resumo-total-do-rdo", "") +
    linhaDoResumoDoEfetivoDoRdo("Equipamentos",
      "resumo-equipamentos-do-rdo", "") +
    campoComSugestoesCongelavelDoRdo("celula-da-folha-do-rdo",
      "campo-conferido-do-rdo", "Quem conferiu", "Quem conferiu o dia",
      "conferentesDoRdo", "", "", "", "quem conferiu") +
    '</section></div></div>' +
    blocoDaListaDoRdo("Efetivo do dia — mão de obra indireta",
      "efetivo-indireto", efetivoIndireto, "funcao",
      "＋ Adicionar função", "Total mão de obra indireta") +
    blocoDaListaDoRdo("Efetivo do dia — mão de obra direta",
      "efetivo-direto", efetivoDireto, "funcao",
      "＋ Adicionar função", "Total mão de obra direta") +
    blocoDaListaDoRdo("Efetivo — equipamentos", "equipamentos",
      equipamentos, "equipamento", "＋ Adicionar equipamento",
      "Total equipamentos") +
    '<div class="divisor-da-folha-do-rdo"><span>RELATÓRIO DIÁRIO DE ' +
    'OBRA</span><span>FOLHA 2/2</span></div>' +
    '<section class="secao-da-folha-do-rdo bloco-do-formulario-do-rdo">' +
    faixaDaFolhaDoRdo("Descrição das atividades realizadas") +
    '<div id="lista-de-atividades-do-rdo">' + linhasDeAtividadesIniciaisDoRdo() +
    '</div><div class="acoes-da-lista-do-rdo">' +
    '<button type="button" class="botao-oval botao-adicionar-linha-do-rdo" ' +
    'onclick="adicionarAtividadeDoRdo()">＋ Adicionar atividade</button>' +
    '<button type="button" class="botao-apagar" ' +
    'onclick="apagarSelecionadasDoRdo(\'atividades\')">' +
    'Apagar selecionadas</button></div></section>' +
    '<div class="observacoes-da-folha-do-rdo">' +
    '<section class="secao-da-folha-do-rdo ' +
    classesDoCampoCongelavelDoRdo(
      "campo-observacoes-contratada-do-rdo") + '">' +
    faixaDaFolhaDoRdo("Observações - contratada") +
    '<textarea class="' +
    (campoDoRdoEstaCongelado("campo-observacoes-contratada-do-rdo")
      ? "campo-congelado-do-rdo" : "") +
    '" id="campo-observacoes-contratada-do-rdo" rows="4" ' +
    'autocomplete="off"' +
    atributoDoCampoCongelavelDoRdo(
      "campo-observacoes-contratada-do-rdo") +
    ' placeholder="Observações do dia">' +
    escaparTexto(valorCongeladoDoCampoDoRdo(
      "campo-observacoes-contratada-do-rdo", "")) +
    '</textarea>' + botaoDeCongelarCampoDoRdo(
      "campo-observacoes-contratada-do-rdo",
      "as observações da contratada") + '</section>' +
    '<section class="secao-da-folha-do-rdo ' +
    classesDoCampoCongelavelDoRdo(
      "campo-observacoes-cliente-do-rdo") + '">' +
    faixaDaFolhaDoRdo("Observações - contratante") +
    '<textarea class="' +
    (campoDoRdoEstaCongelado("campo-observacoes-cliente-do-rdo")
      ? "campo-congelado-do-rdo" : "") +
    '" id="campo-observacoes-cliente-do-rdo" rows="4" ' +
    'autocomplete="off"' +
    atributoDoCampoCongelavelDoRdo(
      "campo-observacoes-cliente-do-rdo") +
    ' placeholder="Observações do cliente">' +
    escaparTexto(valorCongeladoDoCampoDoRdo(
      "campo-observacoes-cliente-do-rdo", "")) +
    '</textarea>' + botaoDeCongelarCampoDoRdo(
      "campo-observacoes-cliente-do-rdo",
      "as observações da contratante") + '</section></div>' +
    '<label class="celula-da-folha-do-rdo celula-inteira-do-rdo ' +
    classesDoCampoCongelavelDoRdo("campo-pendencia-do-rdo") + '">' +
    'Pendência<input class="' +
    (campoDoRdoEstaCongelado("campo-pendencia-do-rdo")
      ? "campo-congelado-do-rdo" : "") +
    '" id="campo-pendencia-do-rdo" autocomplete="off" value="' +
    escaparTexto(valorCongeladoDoCampoDoRdo(
      "campo-pendencia-do-rdo", "")).replace(/"/g, "&quot;") + '"' +
    atributoDoCampoCongelavelDoRdo("campo-pendencia-do-rdo") +
    ' placeholder="O que ficou pendente">' +
    botaoDeCongelarCampoDoRdo("campo-pendencia-do-rdo",
      "a pendência") + '</label>' +
    '<section class="secao-da-folha-do-rdo">' +
    faixaDaFolhaDoRdo("Registro fotográfico principais atividades") +
    '<div class="grade-de-fotos-da-folha-do-rdo">' +
    campoDeFotoDaEngenharia("rdo", "Fotos do dia") +
    '</div></section>' +
    '<div class="acoes-do-registrar-rdo">' +
    '<button class="botao-registrar botao-registrar-no-fim" ' +
    'id="botao-registrar-e-exportar-rdo" ' +
    'onclick="registrarEExportarRdoParaExcel()">' +
    'Registrar RDO e exportar para Excel</button>' +
    '</div>' +
    "</div>" +
    "<p>O RDO alimenta sozinho o Cronograma, o Controle Pluviométrico " +
    "e a galeria de Fotos.</p>" + desenharTabelaDoRdo();
}

// Registra o RDO e exporta a mesma folha para Excel
async function registrarEExportarRdoParaExcel() {
  var folhaPreenchida = lerFolhaDoRdoPreenchida();
  if (!registrarRdo()) return;
  var botao = document.getElementById(
    "botao-registrar-e-exportar-rdo");
  if (botao) {
    botao.disabled = true;
    botao.textContent = "Gerando Excel...";
  }
  try {
    await exportarRdoPreenchidoParaExcel(folhaPreenchida,
      "RDO registrado, mas não consegui gerar o Excel neste navegador.");
  } finally {
    if (botao) {
      botao.disabled = false;
      botao.textContent = "Registrar RDO e exportar para Excel";
    }
  }
}

// Registra o RDO completo, com as fotos já reduzidas
function registrarRdo() {
  sincronizarCamposCongeladosDoRdo();
  var data = textoDoCampoDaSeguranca("campo-data-do-rdo");
  var atividades = lerAtividadesDoFormularioDoRdo();
  if (!data || !atividades.length) {
    alert("Informe a data e pelo menos uma atividade do RDO.");
    return false;
  }
  var primeira = atividades[0];
  var relatorios = relatoriosDiariosDaObra();
  relatorios.push({
    numeroDoRdo: proximoNumeroDoRdo(), data: data,
    cliente: textoDoCampoDaSeguranca("campo-cliente-do-rdo"),
    local: textoDoCampoDaSeguranca("campo-local-do-rdo"),
    obra: textoDoCampoDaSeguranca("campo-obra-do-rdo"),
    contrato: textoDoCampoDaSeguranca("campo-contrato-do-rdo"),
    dataAssinaturaContrato:
      textoDoCampoDaSeguranca("campo-assinatura-contrato-do-rdo"),
    dataConclusaoContratual:
      textoDoCampoDaSeguranca("campo-conclusao-contratual-do-rdo"),
    dataOrdemInicio: textoDoCampoDaSeguranca("campo-ordem-inicio-do-rdo"),
    dataMobilizacao: textoDoCampoDaSeguranca("campo-mobilizacao-do-rdo"),
    gestorContratual: textoDoCampoDaSeguranca("campo-gestor-contratual-do-rdo"),
    engenheiroResidente:
      textoDoCampoDaSeguranca("campo-engenheiro-residente-do-rdo"),
    gestorCliente: textoDoCampoDaSeguranca("campo-gestor-cliente-do-rdo"),
    representantesCliente:
      textoDoCampoDaSeguranca("campo-representantes-cliente-do-rdo"),
    efetivoIndireto: lerListaDoFormularioDoRdo("efetivo-indireto", "funcao"),
    efetivoDireto: lerListaDoFormularioDoRdo("efetivo-direto", "funcao"),
    equipamentos: lerListaDoFormularioDoRdo("equipamentos", "equipamento"),
    atividades: atividades,
    equipe: primeira.equipe, frente: primeira.equipe,
    servico: primeira.servico,
    percentualDeAvanco: primeira.percentualDeAvanco,
    conferidoPor: textoDoCampoDaSeguranca("campo-conferido-do-rdo"),
    pendencia: textoDoCampoDaSeguranca("campo-pendencia-do-rdo"),
    observacoesContratada:
      textoDoCampoDaSeguranca("campo-observacoes-contratada-do-rdo"),
    observacoesCliente:
      textoDoCampoDaSeguranca("campo-observacoes-cliente-do-rdo"),
    chuvaMm: numeroDoCampoDaAdministracao("campo-chuva-do-rdo"),
    chuvaNoiteAnteriorMm:
      numeroDoCampoDaAdministracao("campo-chuva-noite-anterior-do-rdo"),
    chuvaManhaMm:
      numeroDoCampoDaAdministracao("campo-chuva-manha-do-rdo"),
    chuvaTardeMm:
      numeroDoCampoDaAdministracao("campo-chuva-tarde-do-rdo"),
    condicoesDoTempo: lerCondicoesDoTempoDoRdo(),
    acidentesComAfastamento: numeroDoCampoDaAdministracao(
      "campo-acidentes-com-afastamento-do-rdo"),
    acidentesSemAfastamento: numeroDoCampoDaAdministracao(
      "campo-acidentes-sem-afastamento-do-rdo"),
    horarioSegundaAQuinta:
      textoDoCampoDaSeguranca("campo-horario-segunda-a-quinta-do-rdo"),
    horarioSextaFeira:
      textoDoCampoDaSeguranca("campo-horario-sexta-feira-do-rdo"),
    situacaoDoDia: textoDoCampoDaSeguranca("campo-situacao-do-rdo"),
    fotos: imagensDasFotosPendentes(fotosPendentesDoRdo),
    nomesDasFotos: nomesDasFotosPendentes(fotosPendentesDoRdo),
    foto: imagensDasFotosPendentes(fotosPendentesDoRdo)[0] || "",
    nomeDaFoto: nomesDasFotosPendentes(fotosPendentesDoRdo)[0] || "",
    // Assinaturas saíram da tela; registros antigos mantêm os dados
    responsavelContratada: "", responsavelCliente: "",
    visto: "", vistoCliente: "",
    dataEHora: new Date().toISOString()
  });
  try {
    salvarRegistrosDaAdministracao("relatoriosDiariosDaObra", relatorios);
  } catch (erro) {
    alert("Não coube no aparelho. Tente fotos menores ou menos fotos.");
    return false;
  }
  fotosPendentesDoRdo = [];
  desenharTela();
  return true;
}

// Tabela editável dos RDOs, com gerar documento dos selecionados
function desenharTabelaDoRdo() {
  return desenharTabelaDaSeguranca({
    titulo: "RDOs registrados", tabela: "rdosObra",
    registros: relatoriosDiariosDaObra(), colunas: colunasDoRdo(),
    classeDeSelecao: "selecao-do-rdo", idDoBotaoGerar: "botao-gerar-do-rdo",
    rotuloDoBotaoGerar: "Gerar RDO",
    aoGerar: "gerarDocumentosDoRdoSelecionados()",
    rotuloDaPlanilhaEmBranco: "Planilha em branco em Excel",
    aoGerarPlanilhaEmBranco: "baixarPlanilhaEmBrancoDoRdoEmExcel()",
    aoApagar: "apagarRegistrosDaSeguranca('selecao-do-rdo', " +
      "'relatoriosDiariosDaObra', 'um RDO', 'RDOs')",
    mensagemVazia: "Nenhum RDO registrado ainda.",
    celulas: function (relatorio, posicao) {
      var editar = "editarRegistroDaSeguranca(this, 'relatoriosDiariosDaObra')";
      var atividades = atividadesDoRdo(relatorio);
      function textoDaColuna(campo) {
        return atividades.map(function (a) { return a[campo]; })
          .filter(Boolean).join("; ");
      }
      var percentualTotal = percentualDeAvancoTotalDoRdo(relatorio);
      return '<td class="celula-de-quantidade">' +
        numeroDoRdoDoRegistro(relatorio, posicao) + "</td>" +
        celulaDeDataDaSeguranca(relatorio, posicao, "data", editar) +
        celulaDeTextoDaSeguranca(relatorio, posicao, "obra", editar) +
        celulaDeTextoDaSeguranca(relatorio, posicao, "cliente", editar) +
        "<td>" + escaparTexto(textoDaColuna("equipe")) + "</td>" +
        "<td>" + escaparTexto(textoDaColuna("servico")) + "</td>" +
        '<td class="celula-de-quantidade">' +
        formatarPercentualDeAvanco(percentualTotal) + "</td>" +
        '<td class="celula-de-quantidade">' +
        totalDoEfetivoDoRdo(relatorio) + "</td>" +
        '<td class="celula-de-quantidade">' +
        totalDaListaDoRdo(relatorio.equipamentos) + "</td>" +
        celulaDeTextoDaSeguranca(relatorio, posicao, "conferidoPor", editar) +
        celulaDeNumeroDaSeguranca(relatorio, posicao, "chuvaMm", editar) +
        celulaDeSelecaoDaSeguranca(relatorio, posicao, "situacaoDoDia",
          ["Trabalhado", "Parcial", "Parado"], editar) +
        "<td>" + celulaDasFotosDoRegistro(relatorio,
          "Foto do RDO") + "</td>";
    }
  });
}

// Linha pontilhada para preencher à mão no documento em branco
function linhaPontilhadaDoRdo() {
  return '<span class="linha-pontilhada-do-rdo"></span>';
}

// Valor do documento, ou pontilhado quando em branco
function valorImpressoDoRdo(valor, emBranco) {
  if (emBranco || valor === undefined || valor === null || valor === "") {
    return linhaPontilhadaDoRdo();
  }
  return escaparTexto(valor);
}

// Tabela impressa de efetivo ou equipamentos, com total
function tabelaImpressaDaListaDoRdo(titulo, lista, campoDoNome, emBranco,
    dividirEmDuasColunas) {
  var itens = emBranco
    ? lista.map(function (item) {
        var copia = { quantidade: "" };
        copia[campoDoNome] = item[campoDoNome];
        return copia;
      })
    : (lista || []).filter(function (item) {
        return item[campoDoNome];
      });
  if (!itens.length) {
    itens = [{ quantidade: "" }, { quantidade: "" }, { quantidade: "" }];
    itens.forEach(function (item) { item[campoDoNome] = ""; });
  }
  var itensOrdenados = ordenarItensDoRdo(itens, campoDoNome);
  function celulasDoItem(item) {
    if (!item) return "<td></td>" +
      '<td class="quantidade-impressa-do-rdo"></td>';
    return "<td>" + valorImpressoDoRdo(item[campoDoNome], false) +
      '</td><td class="quantidade-impressa-do-rdo">' +
      (emBranco ? linhaPontilhadaDoRdo()
        : (Number(item.quantidade) || 0)) + "</td>";
  }
  var linhas = "";
  if (dividirEmDuasColunas) {
    var metade = Math.ceil(itensOrdenados.length / 2);
    for (var posicao = 0; posicao < metade; posicao++) {
      linhas += "<tr>" + celulasDoItem(itensOrdenados[posicao]) +
        celulasDoItem(itensOrdenados[posicao + metade]) + "</tr>";
    }
  } else {
    linhas = itensOrdenados.map(function (item) {
      return "<tr>" + celulasDoItem(item) + "</tr>";
    }).join("");
  }
  var totalDeColunas = dividirEmDuasColunas ? 4 : 2;
  return '<table class="tabela-impressa-do-rdo' +
    (dividirEmDuasColunas ? " tabela-em-duas-colunas-do-rdo" : "") +
    '"><thead><tr><th colspan="' + totalDeColunas + '">' +
    titulo + "</th></tr></thead><tbody>" + linhas +
    '<tr class="total-impresso-do-rdo"><td colspan="' +
    (totalDeColunas - 1) + '">Total</td>' +
    '<td class="quantidade-impressa-do-rdo">' +
    (emBranco ? linhaPontilhadaDoRdo() : totalDaListaDoRdo(lista)) +
    "</td></tr></tbody></table>";
}

// Atividades impressas, agrupadas pela equipe
function atividadesImpressasDoRdo(relatorio, emBranco) {
  if (emBranco) {
    return [1, 2, 3].map(function () {
      return '<h3 class="equipe-impressa-do-rdo">' +
        linhaPontilhadaDoRdo() + "</h3>" +
        '<p class="linha-de-atividade-impressa-do-rdo">' +
        linhaPontilhadaDoRdo() + "</p>" +
        '<p class="linha-de-atividade-impressa-do-rdo">' +
        linhaPontilhadaDoRdo() + "</p>";
    }).join("");
  }
  var atividades = atividadesDoRdo(relatorio);
  if (!atividades.length) return '<p class="linha-de-atividade-impressa-do-rdo">' +
    linhaPontilhadaDoRdo() + "</p>";
  var equipes = [];
  atividades.forEach(function (atividade) {
    var equipe = atividade.equipe || "Atividades";
    if (equipes.indexOf(equipe) == -1) equipes.push(equipe);
  });
  equipes.sort(function (primeira, segunda) {
    var a = normalizarTextoDoColaborador(primeira);
    var b = normalizarTextoDoColaborador(segunda);
    return a < b ? -1 : a > b ? 1 : 0;
  });
  return equipes.map(function (equipe) {
    return '<h3 class="equipe-impressa-do-rdo">' + escaparTexto(equipe) +
      "</h3><ul class=\"atividades-impressas-do-rdo\">" +
      atividades.filter(function (a) {
        return (a.equipe || "Atividades") == equipe;
      }).sort(function (primeira, segunda) {
        var a = normalizarTextoDoColaborador(
          primeira.servico || primeira.descricao);
        var b = normalizarTextoDoColaborador(
          segunda.servico || segunda.descricao);
        return a < b ? -1 : a > b ? 1 : 0;
      }).map(function (atividade) {
        var texto = atividade.descricao || atividade.servico || "";
        var percentual = percentualDeAvancoRegistradoDaAtividade(atividade);
        var quantidadeAntiga = Number(atividade.quantidade) || 0;
        return "<li>" + escaparTexto(texto) +
          (percentual ? " — % de avanço: " +
              formatarPercentualDeAvanco(percentual)
            : quantidadeAntiga
              ? " — quantidade executada: " + quantidadeAntiga : "") +
          "</li>";
      }).join("") + "</ul>";
  }).join("");
}

// Fotos do registro fotográfico: RDO e concreto do mesmo dia
function fotosImpressasDoRdo(relatorio, emBranco) {
  if (emBranco) {
    return [1, 2].map(function () {
      return '<figure class="foto-impressa-do-rdo"><div class="caixa-da-foto-do-rdo"></div>' +
        "<figcaption>" + linhaPontilhadaDoRdo() + "</figcaption></figure>";
    }).join("");
  }
  var fotos = fotosGuardadasDoRegistro(relatorio).map(
    function (foto, indiceDaFoto) {
      return { foto: imagemDaFotoGuardada(foto),
        legenda: nomeDaFotoGuardada(relatorio, foto, indiceDaFoto,
          relatorio.servico || "Principal atividade do dia") };
    });
  carregarRegistrosDaAdministracao("concretagensRegistradas")
    .forEach(function (concretagem) {
      if (concretagem.data == relatorio.data) {
        fotosGuardadasDoRegistro(concretagem).forEach(
          function (foto, indiceDaFoto) {
            fotos.push({ foto: imagemDaFotoGuardada(foto),
              legenda: nomeDaFotoGuardada(concretagem, foto, indiceDaFoto,
                "Concretagem — " +
                  (concretagem.estrutura || concretagem.local || "")) });
          });
      }
    });
  if (!fotos.length) {
    return '<figure class="foto-impressa-do-rdo"><div class="caixa-da-foto-do-rdo"></div>' +
      "<figcaption>Sem foto registrada</figcaption></figure>";
  }
  return fotos.map(function (item) {
    return '<figure class="foto-impressa-do-rdo"><img src="' + item.foto +
      '" alt="Foto da atividade"><figcaption>' +
      escaparTexto(item.legenda) + "</figcaption></figure>";
  }).join("");
}

// Documento do RDO no modelo, preenchido ou em branco
function documentoDoRdo(relatorio, posicao, emBranco) {
  relatorio = relatorio || {};
  var dias = diasDecorridosDoRdo(relatorio);
  function campo(rotulo, valor) {
    return "<tr><th>" + rotulo + "</th><td>" +
      valorImpressoDoRdo(valor, emBranco) + "</td></tr>";
  }
  function dataImpressa(valor) {
    return emBranco || !valor ? linhaPontilhadaDoRdo()
      : escaparTexto(formatarData(valor));
  }
  var efetivoIndireto = emBranco
    ? listaInicialDoRdo(funcoesIndiretasPadraoDoRdo, "funcao")
      : relatorio.efetivoIndireto;
  var efetivoDireto = emBranco
    ? listaInicialDoRdo(funcoesDiretasPadraoDoRdo, "funcao")
      : relatorio.efetivoDireto;
  var equipamentos = emBranco
    ? listaInicialDoRdo(equipamentosPadraoDoRdo, "equipamento")
      : relatorio.equipamentos;
  return '<article class="documento-do-rdo">' +
    '<header class="cabecalho-impresso-do-rdo"><h1>RELATÓRIO DIÁRIO DE OBRA</h1>' +
    '<div class="numero-impresso-do-rdo">RDO Nº ' +
    (emBranco ? linhaPontilhadaDoRdo()
      : numeroDoRdoDoRegistro(relatorio, posicao || 0)) +
    "<br>Data: " + dataImpressa(relatorio.data) + "</div></header>" +
    '<table class="dados-impressos-do-rdo"><tbody>' +
    campo("Cliente", relatorio.cliente) +
    campo("Local", relatorio.local) +
    campo("Obra", relatorio.obra) +
    campo("Contrato nº", relatorio.contrato) +
    "</tbody></table>" +
    '<h2 class="faixa-impressa-do-rdo">Informações contratuais</h2>' +
    '<table class="dados-impressos-do-rdo"><tbody>' +
    "<tr><th>Data de assinatura do contrato</th><td>" +
      dataImpressa(relatorio.dataAssinaturaContrato) + "</td></tr>" +
    "<tr><th>Data da conclusão contratual</th><td>" +
      dataImpressa(relatorio.dataConclusaoContratual) + "</td></tr>" +
    "<tr><th>Data da ordem de início definitiva</th><td>" +
      dataImpressa(relatorio.dataOrdemInicio) + "</td></tr>" +
    "<tr><th>Data da mobilização</th><td>" +
      dataImpressa(relatorio.dataMobilizacao) + "</td></tr>" +
    "<tr><th>Dias decorridos</th><td>" +
      (emBranco || dias === "" ? linhaPontilhadaDoRdo() : dias + " dias") +
      "</td></tr></tbody></table>" +
    '<h2 class="faixa-impressa-do-rdo">Representantes</h2>' +
    '<table class="dados-impressos-do-rdo"><tbody>' +
    campo("Gestor contratual", relatorio.gestorContratual) +
    campo("Engenheiro residente", relatorio.engenheiroResidente) +
    campo("Gestor do cliente", relatorio.gestorCliente) +
    campo("Representantes do cliente", relatorio.representantesCliente) +
    "</tbody></table>" +
    '<h2 class="faixa-impressa-do-rdo">Pluviometria, tempo e acidentes</h2>' +
    '<table class="dados-impressos-do-rdo"><tbody>' +
    campo("Pluviometria — noite anterior",
      relatorio.chuvaNoiteAnteriorMm === undefined ? ""
        : (Number(relatorio.chuvaNoiteAnteriorMm) || 0) + " mm") +
    campo("Pluviometria — das 07:00 às 12:00",
      relatorio.chuvaManhaMm === undefined ? ""
        : (Number(relatorio.chuvaManhaMm) || 0) + " mm") +
    campo("Pluviometria — das 12:00 às 16:00 ou 17:00",
      relatorio.chuvaTardeMm === undefined ? ""
        : (Number(relatorio.chuvaTardeMm) || 0) + " mm") +
    campo("Condições do tempo", textoDasCondicoesDoTempoDoRdo(relatorio)) +
    campo("Acidentes com afastamento",
      relatorio.acidentesComAfastamento === undefined ? ""
        : Number(relatorio.acidentesComAfastamento) || 0) +
    campo("Acidentes sem afastamento",
      relatorio.acidentesSemAfastamento === undefined ? ""
        : Number(relatorio.acidentesSemAfastamento) || 0) +
    campo("Horário — segunda a quinta", relatorio.horarioSegundaAQuinta) +
    campo("Horário — sexta-feira", relatorio.horarioSextaFeira) +
    "</tbody></table>" +
    '<h2 class="faixa-impressa-do-rdo">Efetivo do dia</h2>' +
    '<div class="duas-colunas-impressas-do-rdo">' +
    tabelaImpressaDaListaDoRdo("Mão de obra indireta",
      efetivoIndireto, "funcao", emBranco) +
    tabelaImpressaDaListaDoRdo("Mão de obra direta",
      efetivoDireto, "funcao", emBranco) + "</div>" +
    '<p class="total-geral-impresso-do-rdo">Total do efetivo: ' +
    (emBranco ? linhaPontilhadaDoRdo() : totalDoEfetivoDoRdo(relatorio)) +
    "</p>" +
    '<h2 class="faixa-impressa-do-rdo">Efetivo — equipamentos</h2>' +
    tabelaImpressaDaListaDoRdo("Equipamentos", equipamentos,
      "equipamento", emBranco, true) +
    '<h2 class="faixa-impressa-do-rdo">Descrição das atividades realizadas</h2>' +
    atividadesImpressasDoRdo(relatorio, emBranco) +
    '<p class="clima-impresso-do-rdo">Chuva do dia: ' +
    (emBranco ? linhaPontilhadaDoRdo()
      : (Number(relatorio.chuvaMm) || 0) + " mm") +
    " · Situação do dia: " +
    valorImpressoDoRdo(relatorio.situacaoDoDia, emBranco) +
    " · Quem conferiu: " +
    valorImpressoDoRdo(relatorio.conferidoPor, emBranco) + "</p>" +
    '<h2 class="faixa-impressa-do-rdo">Observações</h2>' +
    '<h3 class="equipe-impressa-do-rdo">Observações da contratada</h3>' +
    '<div class="observacao-impressa-do-rdo">' +
    (emBranco ? linhaPontilhadaDoRdo() + linhaPontilhadaDoRdo()
      : textoImpressoComQuebras(relatorio.observacoesContratada ||
          relatorio.pendencia || "")) + "</div>" +
    '<h3 class="equipe-impressa-do-rdo">Observações do cliente</h3>' +
    '<div class="observacao-impressa-do-rdo">' +
    (emBranco ? linhaPontilhadaDoRdo() + linhaPontilhadaDoRdo()
      : textoImpressoComQuebras(relatorio.observacoesCliente || "")) +
    "</div>" +
    '<h2 class="faixa-impressa-do-rdo">Registro fotográfico das principais atividades</h2>' +
    '<div class="fotos-impressas-do-rdo">' +
    fotosImpressasDoRdo(relatorio, emBranco) + "</div></article>";
}

// Imprime o RDO em A4 em pé, sem depender da orientação anterior
function imprimirFolhasDoRdo(paginas) {
  imprimirFolhasDaSeguranca("RDO — Relatório Diário de Obra", paginas,
    "impressao-do-rdo",
    "@page{size:A4 portrait;margin:6.5mm}" +
    "html,body{height:auto;min-height:0;margin:0;padding:0}");
}

// Imprime o RDO de cada registro selecionado na tabela
function gerarDocumentosDoRdoSelecionados() {
  var relatorios = relatoriosDiariosDaObra();
  var posicoes = Array.from(
    document.querySelectorAll(".selecao-do-rdo:checked"))
    .map(function (caixa) { return parseInt(caixa.value); })
    .filter(function (posicao) { return relatorios[posicao]; });
  if (!posicoes.length) return;
  imprimirFolhasDoRdo(posicoes.map(function (posicao) {
    return documentoDoRdo(relatorios[posicao], posicao, false);
  }));
}

// Linha pontilhada larga para preencher à mão
function linhaLargaEmBrancoDoRdo() {
  return '<span class="linha-larga-em-branco-do-rdo"></span>';
}

// Grupo de itens do RDO em branco, nome e quantidade pontilhada
function grupoDeItensEmBrancoDoRdo(titulo, nomes, totalDeLinhas) {
  var linhas = "";
  for (var posicao = 0; posicao < totalDeLinhas; posicao++) {
    linhas += "<tr><td>" +
      (nomes[posicao] ? escaparTexto(nomes[posicao])
        : linhaLargaEmBrancoDoRdo()) +
      '</td><td class="quantidade-em-branco-do-rdo">' +
      linhaLargaEmBrancoDoRdo() + "</td></tr>";
  }
  return '<table class="grupo-em-branco-do-rdo">' +
    (titulo ? '<thead><tr><th>' + titulo + "</th>" +
      '<th class="quantidade-em-branco-do-rdo">Qtd.</th></tr></thead>' : "") +
    "<tbody>" + linhas + "</tbody></table>";
}

// Cabeçalho do RDO em branco, sem logo, como na planilha modelo
function cabecalhoEmBrancoDoRdo(numeroDaFolha) {
  return '<div class="espaco-do-logo-em-branco-do-rdo"></div>' +
    '<div class="titulo-em-branco-do-rdo">RELATÓRIO DIÁRIO DE OBRA</div>' +
    '<table class="cabecalho-em-branco-do-rdo"><tbody>' +
    '<tr><td class="rotulo-esquerdo-em-branco-do-rdo">' +
    "<strong>CLIENTE:</strong></td><td>" + linhaLargaEmBrancoDoRdo() +
    '</td><td class="rotulo-direito-em-branco-do-rdo">' +
    "<strong>R.D.O. Nº:</strong></td><td>" + linhaLargaEmBrancoDoRdo() +
    "</td></tr>" +
    '<tr><td class="rotulo-esquerdo-em-branco-do-rdo">' +
    "<strong>LOCAL:</strong></td><td>" + linhaLargaEmBrancoDoRdo() +
    '</td><td class="rotulo-direito-em-branco-do-rdo">' +
    "<strong>DATA:</strong></td><td>" + linhaLargaEmBrancoDoRdo() +
    "</td></tr>" +
    '<tr><td class="rotulo-esquerdo-em-branco-do-rdo">' +
    "<strong>OBRA:</strong></td><td>" + linhaLargaEmBrancoDoRdo() +
    '</td><td class="rotulo-direito-em-branco-do-rdo">' +
    "<strong>DIA DA SEMANA:</strong></td><td>" +
    linhaLargaEmBrancoDoRdo() + "</td></tr>" +
    '<tr><td class="rotulo-esquerdo-em-branco-do-rdo">' +
    "<strong>CONTRATO Nº:</strong></td><td>" + linhaLargaEmBrancoDoRdo() +
    '</td><td class="rotulo-direito-em-branco-do-rdo">' +
    "<strong>FOLHA:</strong></td><td>" + numeroDaFolha + "/2</td></tr>" +
    "</tbody></table>";
}

// Faixa de seção do RDO em branco, azul como na planilha modelo
function faixaEmBrancoDoRdo(titulo) {
  return '<div class="faixa-em-branco-do-rdo">' + titulo + "</div>";
}

// Tabela simples de rótulo e linha pontilhada do RDO em branco
function tabelaDeRotulosEmBrancoDoRdo(rotulos) {
  return '<table class="rotulos-em-branco-do-rdo"><tbody>' +
    rotulos.map(function (rotulo) {
      return "<tr><td>" + rotulo + "</td><td>" +
        linhaLargaEmBrancoDoRdo() + "</td></tr>";
    }).join("") + "</tbody></table>";
}

// Primeira folha do RDO em branco, no layout da planilha modelo
function primeiraFolhaEmBrancoDoRdo() {
  var indiretas = funcoesIndiretasPadraoDoRdo;
  var diretas = funcoesDiretasPadraoDoRdo;
  var equipamentos = equipamentosPadraoDoRdo;
  var condicoesDoTempo = ["Bom", "Reflexo da chuva", "Chuva pesada"]
    .map(function (condicao) {
      return "<tr><td>" + condicao + "</td><td>☐</td><td>☐</td><td>☐</td></tr>";
    }).join("");
  return '<article class="folha-em-branco-do-rdo">' +
    cabecalhoEmBrancoDoRdo(1) +
    '<div class="tres-blocos-em-branco-do-rdo">' +
    '<div class="bloco-contratual-em-branco-do-rdo">' +
    faixaEmBrancoDoRdo("INFORMAÇÕES CONTRATUAIS") +
    tabelaDeRotulosEmBrancoDoRdo([
      "Data de assinatura do contrato:", "Data da conclusão contratual:",
      "Data da ordem de início definitiva:", "Data da mobilização:",
      "Dias decorridos:"]) +
    faixaEmBrancoDoRdo("REPRESENTANTES") +
    tabelaDeRotulosEmBrancoDoRdo([
      "Gestor contratual — contratada:",
      "Engenheiro residente — contratada:",
      "Gestor contratual — cliente:", "Representantes — cliente:"]) +
    "</div>" +
    '<div class="bloco-da-chuva-em-branco-do-rdo">' +
    faixaEmBrancoDoRdo("PLUVIOMETRIA") +
    tabelaDeRotulosEmBrancoDoRdo([
      "Noite anterior (mm):", "Das 07:00 às 12:00 (mm):",
      "Das 12:00 às 17:00 (mm):"]) +
    faixaEmBrancoDoRdo("INFORME DE ACIDENTES DE TRABALHO") +
    tabelaDeRotulosEmBrancoDoRdo([
      "Acidentes com afastamento:", "Acidentes sem afastamento:"]) +
    tabelaDeRotulosEmBrancoDoRdo([
      "Horário segunda a quinta:", "Horário sexta-feira:"]) +
    "</div>" +
    '<div class="bloco-do-tempo-em-branco-do-rdo">' +
    '<table class="tempo-em-branco-do-rdo"><thead><tr>' +
    '<th class="faixa-em-branco-do-rdo">CONDIÇÕES DO TEMPO</th>' +
    '<th class="faixa-em-branco-do-rdo">Manhã</th>' +
    '<th class="faixa-em-branco-do-rdo">Tarde</th>' +
    '<th class="faixa-em-branco-do-rdo">Noite anterior</th>' +
    "</tr></thead><tbody>" + condicoesDoTempo + "</tbody></table>" +
    faixaEmBrancoDoRdo("RESUMO EFETIVO") +
    tabelaDeRotulosEmBrancoDoRdo([
      "Mão de obra indireta:", "Mão de obra direta:",
      "Total geral do dia (indireta + direta):",
      "Total geral (subcontratadas):"]) +
    "</div></div>" +
    faixaEmBrancoDoRdo("EFETIVO DO DIA — MÃO DE OBRA INDIRETA") +
    '<div class="dois-blocos-em-branco-do-rdo blocos-indiretos-em-branco-do-rdo">' +
    "<div>" + faixaEmBrancoDoRdo("CONTRATADA") +
    '<div class="grupos-em-branco-do-rdo tres-grupos-em-branco-do-rdo grupos-indiretos-em-branco-do-rdo">' +
    grupoDeItensEmBrancoDoRdo("", indiretas.slice(0, 4), 4) +
    grupoDeItensEmBrancoDoRdo("", indiretas.slice(4, 8), 4) +
    grupoDeItensEmBrancoDoRdo("", indiretas.slice(8), 4) +
    "</div></div>" +
    "<div>" + faixaEmBrancoDoRdo("SUBCONTRATADAS") +
    '<div class="grupos-em-branco-do-rdo dois-grupos-em-branco-do-rdo grupos-indiretos-em-branco-do-rdo">' +
    grupoDeItensEmBrancoDoRdo("", [], 4) +
    grupoDeItensEmBrancoDoRdo("", [], 4) +
    "</div></div></div>" +
    '<table class="total-em-branco-do-rdo"><tbody><tr>' +
    "<td><strong>TOTAL MÃO DE OBRA INDIRETA — CONTRATADA</strong></td>" +
    "<td>" + linhaLargaEmBrancoDoRdo() + "</td>" +
    "<td><strong>TOTAL MÃO DE OBRA INDIRETA — SUBCONTRATADAS</strong></td>" +
    "<td>" + linhaLargaEmBrancoDoRdo() + "</td></tr></tbody></table>" +
    faixaEmBrancoDoRdo("EFETIVO DO DIA — MÃO DE OBRA DIRETA") +
    faixaEmBrancoDoRdo("CONTRATADA") +
    '<div class="grupos-em-branco-do-rdo cinco-grupos-em-branco-do-rdo grupos-diretos-em-branco-do-rdo">' +
    grupoDeItensEmBrancoDoRdo("INSTALAÇÃO CANTEIRO",
      ["Encarregado Civil", "Carpinteiro", "Pedreiro", "Servente",
        "Montador Eletromecânico"], 10) +
    grupoDeItensEmBrancoDoRdo("OBRAS CIVIS", diretas, 10) +
    grupoDeItensEmBrancoDoRdo("MONT. ELETROMECÂNICA",
      ["Encarregado de Elétrica", "Encarregado Eletromecânico",
        "Auxiliar de Montagem", "Montador Eletromecânico",
        "Eletricista"], 10) +
    grupoDeItensEmBrancoDoRdo("INSTALAÇÕES ELÉTRICAS",
      ["Eletricista", "Auxiliar de Eletricista"], 10) +
    grupoDeItensEmBrancoDoRdo("SUBCONTRATADAS", [], 10) +
    "</div>" +
    '<table class="total-em-branco-do-rdo"><tbody><tr>' +
    "<td><strong>TOTAL MÃO DE OBRA DIRETA — CONTRATADA</strong></td>" +
    "<td>" + linhaLargaEmBrancoDoRdo() + "</td>" +
    "<td><strong>TOTAL MÃO DE OBRA DIRETA — SUBCONTRATADAS</strong></td>" +
    "<td>" + linhaLargaEmBrancoDoRdo() + "</td></tr></tbody></table>" +
    faixaEmBrancoDoRdo("EFETIVO — EQUIPAMENTOS") +
    '<div class="dois-blocos-em-branco-do-rdo blocos-de-equipamentos-em-branco-do-rdo">' +
    "<div>" + faixaEmBrancoDoRdo("EQUIPAMENTOS — CONTRATADA") +
    '<div class="grupos-em-branco-do-rdo tres-grupos-em-branco-do-rdo grupos-de-equipamentos-em-branco-do-rdo">' +
    grupoDeItensEmBrancoDoRdo("OBRAS CIVIS E APOIO",
      equipamentos.slice(0, 6), 7) +
    grupoDeItensEmBrancoDoRdo("MONT. ELETROMECÂNICA",
      equipamentos.slice(6, 12), 7) +
    grupoDeItensEmBrancoDoRdo("INST. ELÉTRICAS",
      equipamentos.slice(12), 7) +
    "</div></div>" +
    "<div>" + faixaEmBrancoDoRdo("EQUIPAMENTOS — SUBCONTRATADAS") +
    '<div class="grupos-em-branco-do-rdo dois-grupos-em-branco-do-rdo grupos-de-equipamentos-em-branco-do-rdo">' +
    grupoDeItensEmBrancoDoRdo("TERRAPLENAGEM", [], 7) +
    grupoDeItensEmBrancoDoRdo("VIGILÂNCIA PATRIMONIAL", [], 7) +
    "</div></div></div>" +
    '<table class="total-em-branco-do-rdo"><tbody><tr>' +
    "<td><strong>TOTAL EQUIPAMENTOS — CONTRATADA</strong></td>" +
    "<td>" + linhaLargaEmBrancoDoRdo() + "</td>" +
    "<td><strong>TOTAL EQUIPAMENTOS — SUBCONTRATADAS</strong></td>" +
    "<td>" + linhaLargaEmBrancoDoRdo() + "</td></tr></tbody></table>" +
    '<table class="total-geral-em-branco-do-rdo"><tbody><tr>' +
    "<td><strong>TOTAL EQUIPAMENTOS CONTRATADA + SUBCONTRATADAS</strong></td>" +
    "<td>" + linhaLargaEmBrancoDoRdo() + "</td></tr></tbody></table>" +
    "</article>";
}

// Segunda folha do RDO em branco, no layout da planilha modelo
function segundaFolhaEmBrancoDoRdo() {
  var colunasDeAtividades = [1, 2, 3].map(function () {
    var linhas = "";
    for (var posicao = 0; posicao < 4; posicao++) {
      linhas += "<tr><td>" + linhaLargaEmBrancoDoRdo() + "</td></tr>";
    }
    return '<table class="atividades-em-branco-do-rdo"><thead><tr><th>' +
      linhaLargaEmBrancoDoRdo() + "</th></tr></thead><tbody>" +
      linhas + "</tbody></table>";
  }).join("");
  var blocosDeAtividades = [1, 2, 3].map(function () {
    return '<div class="grupos-em-branco-do-rdo tres-grupos-em-branco-do-rdo bloco-de-atividades-em-branco-do-rdo">' +
      colunasDeAtividades + "</div>";
  }).join("");
  var linhasDeObservacao = "";
  for (var linha = 0; linha < 3; linha++) {
    linhasDeObservacao += "<tr><td>" + linhaLargaEmBrancoDoRdo() +
      "</td></tr>";
  }
  var fotosEmBranco = [1, 2, 3, 4, 5, 6].map(function () {
    return '<figure class="foto-em-branco-do-rdo">' +
      '<div class="caixa-em-branco-do-rdo"></div><figcaption>' +
      linhaLargaEmBrancoDoRdo() + "</figcaption></figure>";
  }).join("");
  return '<article class="folha-em-branco-do-rdo">' +
    cabecalhoEmBrancoDoRdo(2) +
    faixaEmBrancoDoRdo("DESCRIÇÃO DAS ATIVIDADES REALIZADAS") +
    blocosDeAtividades +
    faixaEmBrancoDoRdo("OBSERVAÇÕES — CONTRATADA") +
    '<table class="observacoes-em-branco-do-rdo"><tbody>' +
    linhasDeObservacao + "</tbody></table>" +
    faixaEmBrancoDoRdo("OBSERVAÇÕES — CLIENTE") +
    '<table class="observacoes-em-branco-do-rdo"><tbody>' +
    linhasDeObservacao + "</tbody></table>" +
    faixaEmBrancoDoRdo("REGISTRO FOTOGRÁFICO — PRINCIPAIS ATIVIDADES") +
    '<div class="fotos-em-branco-do-rdo">' + fotosEmBranco + "</div>" +
    faixaEmBrancoDoRdo("ASSINATURAS") +
    '<table class="assinaturas-em-branco-do-rdo"><tbody>' +
    '<tr><td><div class="linha-com-rotulo-em-branco-do-rdo">' +
    "<strong>RESPONSÁVEL — CONTRATADA:</strong>" +
    linhaLargaEmBrancoDoRdo() + "</div></td>" +
    '<td><div class="linha-com-rotulo-em-branco-do-rdo">' +
    "<strong>RESPONSÁVEL — CLIENTE:</strong>" +
    linhaLargaEmBrancoDoRdo() + "</div></td></tr>" +
    '<tr><td><div class="linha-com-rotulo-em-branco-do-rdo">' +
    "<strong>DATA:</strong>" + linhaLargaEmBrancoDoRdo() +
    "<strong>VISTO:</strong>" + linhaLargaEmBrancoDoRdo() +
    "</div></td>" +
    '<td><div class="linha-com-rotulo-em-branco-do-rdo">' +
    "<strong>DATA:</strong>" + linhaLargaEmBrancoDoRdo() +
    "<strong>VISTO:</strong>" + linhaLargaEmBrancoDoRdo() +
    "</div></td></tr></tbody></table></article>";
}

// Planilha em branco do RDO em Excel, embutida para baixar sem internet
var planilhaEmBrancoDoRdoEmExcel =
  "UEsDBBQABgAIAAAAIQBQIf4m2wEAADMIAAATAAgCW0NvbnRlbnRfVHlwZXNdLnhtbCCiBAIooAACAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACslU1v2kAQhu+V+h+svVb2khyqqsLkkKTHNlJSqdfN" +
  "7oBX7Jd2BgL/vmMbUFUBBpmLbeyd93lndpaZPmy8K9aQ0cZQi7tqIgoIOhobFrX4/faj/CYKJBWMcjFALbaA4mH2+dP0bZsAC44O" +
  "WIuGKH2XEnUDXmEVEwT+Mo/ZK+KfeSGT0ku1AHk/mXyVOgaCQCW1GmI2fYK5Wjkqnjf8unfyboMoHvt1LaoWKiVntSI2KtfB/Acp" +
  "43xuNZioV56lK0wZlMEGgLyrUrZMzK9AxImhkEeZGRxeB91lVXFkZwwbm/ALp36CsOYvY7Li+KesPjiHE4AWfRqwM/aL9ztbA8WL" +
  "yvRTeS6u3Dj5EfPyPcZldV7k2tp3e1B5ZcO+MGf43WKU3e3uxkba/DrhAR/ETQyyu4630MkMAJG2DvDWZe9Eh8iNymBeiY/H4uYG" +
  "/tUe8GH6pka5exhf953QAFdTdi85JpT7p0vIHkvYaHBV+z+Wo0usAJksHI7+iQ7nVRgDyv5+wYYfSH3EUDbK6ceGD9qNW0nvdc/x" +
  "9Qop+j/eSUvgu6KO38WDaKs3XOIjHu5H1+JKDzyBdh0VM1wP308UzdHlZY11IPKEHJ0ttCPYgDnClt3In/0FAAD//wMAUEsDBBQA" +
  "BgAIAAAAIQC1VTAj9AAAAEwCAAALAAgCX3JlbHMvLnJlbHMgogQCKKAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArJJNT8MwDIbvSPyHyPfV3ZAQQkt3QUi7IVR+gEncD7WNoyQb3b8nHBBUGoMD" +
  "R3+9fvzK2908jerIIfbiNKyLEhQ7I7Z3rYaX+nF1ByomcpZGcazhxBF21fXV9plHSnkodr2PKqu4qKFLyd8jRtPxRLEQzy5XGgkT" +
  "pRyGFj2ZgVrGTVneYviuAdVCU+2thrC3N6Dqk8+bf9eWpukNP4g5TOzSmRXIc2Jn2a58yGwh9fkaVVNoOWmwYp5yOiJ5X2RswPNE" +
  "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" +
  "7WADABgAAAB4bC93b3Jrc2hlZXRzL3NoZWV0MS54bWy0ndlyHEfSpe/HbN6BhosxtRlFoqqAAsAR9VvUvu/7HQRCEkwkoR+Elp6x" +
  "effxzAz3cE8/RYJqoq27BX3lGRnLyVMRkV6ZP/zX3x/ev/jz9uHT3f3HtyeVV6cnL24/3ty/u/v4y9uT9arz/eXJi0+P1x/fXb+/" +
  "/3j79uTft59O/uvH//k/fvjr/uG3T7/e3j6+oBI+fnp78uvj4+9vXr/+dPPr7YfrT6/uf7/9SJ/8fP/w4fqR/vXhl9effn+4vX6X" +
  "H/Th/evq6Wn99Yfru48nRQlvHp5Sxv3PP9/d3Lbub/74cPvxsSjk4fb99SPV/9Ovd79/4tL+fvek8t49XP9FbeX6qCq2ik+kvMqZ" +
  "q9+Hu5uH+0/3Pz++urn/8Lqomm/l1esr084PN09p6Ifrh9/++P17Kvh3atxPd+/vHv+dN/fkxYebN/1fPt4/XP/0nkbk78rZ9c2L" +
  "vx/ov1X6X01V+Nqf6elVvr6RknxPPqmYytnrh9s/7zJppaKq/6wXK+dSVjUVVvuHhdWlsKy7Ht78cffu7cn/rV3Uz+pX7Yvv683Q" +
  "+v7svNX+/rKS/Wu9enF+cVmvNs6a/+/kxx9yBc8efvzh8fqn5v37+4cXD7/89Pak0zk9rZ7WT09e//jDa4l5d0dCzbrgxcPtz29P" +
  "QuVNY1KpV7KgPGZzd/vXJ/X3i0+/3v/Vfbh7N7r7eEuXFV2QdJrl7fvbm8dbqmXl5MWfdMjbk9+vf7lt0AX12yzr5Nu/Tl78n/v7" +
  "D8ub60wUV3X1r5PsGnz/9uTyXMFldu2Orv99/8djVoXikOyi/un+/reM9Olkp1lr81NnDbi+ebz787Z5+57KaoRKNbOG/85bVfyb" +
  "tDs7nPtAt6+Tm8Hs4cW725+v/3j/uLj/q3d798uvj9Qsqluu5Dfv/t26/XRDFzed/lX1POuom/v31EX0/y8+3GUuRZfA9d/5P/+6" +
  "e/f469uTs1dnVRqhCoW/uPnj0+P9h23xQd7PciApJz+Q/hkPrL26qJxe1S4+fxyJJD+OGizHPemEV/FA+udXnbBCo140kdoaj6w+" +
  "qaoVbmP2h/RO5ey0/oW+qXAjsz/4wM/2ZuWMK0l/fF2/ZKNdjMTXtq8qY5jad/6qenleOf9SC6vcwuwP6dSnHcpNreqmnl+c1nLJ" +
  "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" +
  "yiXEuIQIlxDfEqJbQpoqYTWVUJpKKE0llKYSSlMJVU+qqSSrplRTSVZdqaaSrNpSTSVZ9aWaSrJqTDWVZNWZairJqjXVVJJVb6qp" +
  "JKvmVFO1rDXVjx0f3/lJ5sdXOFxRzzFVFEyIgQkRMCH+JUS/hNiXEPkS4l5C1EuIeQkRLyHeJUS7hFiXEOkS4lxClEuIcQkRLiG+" +
  "JUS3hDRVwmoqoTSVUJpKKE0lVDWpsz/Jqih19idZVaXO/iSrstTZn2RVlzr7k6wKU2d/klVl6uxPsipNnf1JVrWpsz/Jqjh19ifZ" +
  "Th1rqpoK/ZFnf20KdTj7yyFWHEyIggkxMCECJsS/hOiXEPsSIl9C3EuIegkxLyHiJcS7hGiXEOsSIl1CnEuIcgkxLiHCJcS3hOiW" +
  "kKZKWE0llKYSSlMJVUvq7E+y6kmtqSSrptSaSrLqSq2pJKu21JpKsupLrakkq8bUmkqy6kytqSSr1tSaSrLqTa2pJKvm1JqqZaWp" +
  "dmxGnfxbTX6+/r3tGfUF9msqgfs7Ag8MHho8Mnhs8MTgqcEzg+cGLwxeGrwyeG3wxuCtwTuD9wYfDD4afDL4bPDFIE0lh3P6qnRX" +
  "6Z5S1YQ1lf01FYU1lWVVFdZUllVZWFNZVnVhTWVZFYY1lWVVGdZUllVpWFNZVrVhTWVZFYc1lWU7daypair0x32Lb2enTaH2a6oF" +
  "Dk2Vs60omBADEyJgQvxLiH4JsS8h8iXEvYSolxDzEiJeQrxLiHYJsS4h0iXEuYQolxDjEiJcQnxLiG4JaaqE1VRCaSqhNJVQmkqo" +
  "alJNJVkVpZpKsqpKNZVkVZZqKsmqLtVUklVhqqkke61UnWFNZVtQa1hTWVa9YU1lWTWHNdWStaaqWdE/tKn+39//7a//++t/bL6D" +
  "Y7/M9uGf/vLnv/6P//yXf8LJNqk69FaOr2JkQoRMiI8J0TEhNiZExoS4mBAVE2JiQkRMiIcJ0TAhFiZEwoQ4mBAFE2JgQgRMiH8J" +
  "0S8h9iVEvoT0VsLqLaGdI+v/xiZ6S7JqCeeCllVPOBe0rJrCuaBl1RXOBS2rtnAuaFn1hXNBy6oxnAtaVp2p3pL9q9ZUb0lWvane" +
  "kqyaU73VstZbNTnaeuvj/JEh176+dS4Yv13793/729/+9d9fvyj4e35Le2dnM8L6jgtv/zz3GnY2+GWByJkQNxOiZkLMTIiYCfEy" +
  "IVomxMqESJkQJxOiZEKMTIiQCfExITrOkEV325/Y2OD6/wlkzIfjYkJUTIiJCRExIR4mpMISVoUJpcKEqiSTWlIVJltQT6rCJKum" +
  "VIXl3q6lV+7uqjDZrtpSFSZZ9aUqTLJqTFWYZFdnuHjUnKkKk6xaUxUmWfWmKkyyak5VWNuTVmE1UvrfosI2s63veLJdhTX4vq+w" +
  "hLiZEDUTYmZCxEyIlwnRMiFWJkTKhDiZECUTYmRChEyIjwnRscEPfYU1+HGByJgPx8WEqJgQExMiYkI8TEiFJawKE0qFCaXChFJh" +
  "QlWTOnuUrIpSZ4+S7VRZ93ZVWO7uqjDZgtpSFSZZ9aUqTLJqTFWYZDtn1rdbVZhk1ZqqMMmqN1VhklVzqsJa9lOJO/yS985OzZr+" +
  "t6iwzdDrDnfW6iqswWEVlhA3E6JmQsxMiJgJ8TIhWibEyoRImRAnE6JkQoxMiJAJ8TEhOibExoTImBAXE6JiQkxMiIgJ8TAhFZaw" +
  "KkwoFSaUChNKhQlVTarCJKuiVIVJVlWpCpOsylIXwCSrutQFMMmqMHUBTLKqTF2ql6xKU5fqJava1KV6yao4dalesos677jJVVZY" +
  "nTv2FTbfNiZOGH/9WWJ3nWtzgrrziTNULoz9X/7lv/6y8+6nP//zf1Gpf13PG1tuaKyEqJgQExMiYkI8TIiGCbEwIRImxMGEKJgQ" +
  "AxMiYEL8S4h+CbEvIfIlxL2EqJcQ8xIiXkK8S4h2CWmshNVYQmksoTSWUBpLqGpSjSVZFaUaS7KqSjWWZFWWaizJqi7VWJJVYaqx" +
  "JKvKVGNJVqWpxpKsalONJVkVpxpLsqs6n62xauz0Vyy6fucN0Xd2NmOu77jVTbe2avD1xPb1cj4OJkTBhBiYEAET4l9C9EuIfQmR" +
  "LyHuJUS9hJiXEPES4l1CtEuIdQmRLiHOJUS5hBiXEOES4ltCdEtIUyWsphJKUwmlqYSqJXWFS7LqSV3hkqyaUle4JKuu1OmhZNWW" +
  "Oj2UrPpSp4eSVWPq9FCy6kydHkpWranTQ8mqN3V6KFk1p04PW3a9eDR17qyns187dzraudPRzp2Odu50tHOno507He3c6WjnTkc7" +
  "dzraudPRzp2Odu50tHOno507r3TrRLvGen9k52/GiN/xZdKu8xtcL2FxRBJyQBJyPBJyOBJyNBJyMBJyLBJyKBJyJBJyIBJyHBLy" +
  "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" +
  "5HqBH9a7iGFZPhzJEuJYQhRLiGEJESwhfiVEr4Q0U8JqJqE0k1CaSSjNJFQ1qWaS7CpKt6+ZGmjZbmdXM8kW1JVqJsmqLdVMklVf" +
  "qpkkuxrzvvvBo1WZnqozTA3YdtUapgYsq94wNWBZNYepgWWvv34zd5wa+LlGdH9xM334U934/3fdjeX1D9ZdpLgk1k0Zftye2Vxy" +
  "/Y2vBaLlPGX8eU1iZUKkTIiTCVEyIUYmRMiE+JgQHRNiY0JkTIiLDa43fUDFBvlf0rf3JnLmFnEzIWomxMyEiJkQLxOiZUKsTEih" +
  "JaxCE0qhCaXQhFJoQtWcKjTJdu50919e5fnEycq393913LzRD9380WpUT1elero61dNVqp6uVvV01aqnq1c9XcXq6apRT1ePerqK" +
  "1NPVpJ6uKvV0damnq0w97Wyyjqt5zrdcfbXZUrrxe2PoP+cMKmYmRMyEeJkQLRNiZUIMTIiACfEvIfolxL6EyJcQ9xKiXoP9GHqD" +
  "/2gMXbaIivlnMDEhIibEw4RomBALEyJhQiotYVWaUCpNKJUmVMXhazSWVXX4Go3s/lqjzX/tH46h259So2rZJi9Bnaplm2TVqlq2" +
  "SbbzahhDtyyVJltQj+qEUrJqUp1QSlZdqhNKya422Rj6zzUI+maVhp6bQdOaH12/BPh+XKOhaxtd7YfVFzhcEMshV1xNiKoJMTUh" +
  "oiak5RLiZEKUTIiRCREyIT4mRMeE2DjD8YLYDMcLYvlwVEyIiQkRMSEeJkTDhFiYEAkTUmkJq9KEdo50Cx8qTbJUmlDVpFZpkl1F" +
  "2boglju7lmSyBXWl+kuyakv1l2TVl+ovya7GbF0Qkyz9JVSlqf6SrGpT/SVZFaf6S7KrOnpBrIZI33JJ1oZUh2bKyVWcS4hyCTEu" +
  "IcIlpJkSoltCbEuIbAlxLSGqJcS0hIiWEM9mODbTDMdmyocjWUIcS4hiCTEsIYIlxK+E6JWQZkpYzSSUZhJKMwlVS2qxJVn1pBZb" +
  "ua9rsZU7u5pJtquuVDNJVm2pZpKs+lLNJNnVmK1mkizNJFSlqWaSrGpTzSRZFaeaSbKrOtZM7994WP11+9vD6gvs10wC93cEHhg8" +
  "NHhk8NjgicFTg2cGzw1eGLw0eLXAoZnaax+aSXbIrW3zzuC9wQeDjwafDD4bfDFIM8mzZ1jd6K7SPaWqCWsm2+4qyrhmkp1NM9kW" +
  "1BWaybJqC81kWfWFZrLsaszYTJa90S2oNDSTbUG1oZksq+LQTJZd1dFmqiHSN1wzvW9Dqv2aaYFDM+U4K8olxLiECJeQZkqIbgmx" +
  "LSGyJcS1hKiWENMSIlpCPJvh2EwzHJspH45kCXEsIYolxLCECJYQvxKiV0KaKWE1k1CaSSjNJJRmEqqaVDNJdhVlq5lyZ1czyRbU" +
  "lWomyaot1UySVV+qmSS7GrPVTJKlmYSqNNVMklVtqpkkq+JUM0l2VUebqYZI37KZ2pDq0Ew5uYpzCVEuIcYlRLiENFNCdEuIbQmR" +
  "LSGuJUS1hJiWENES4tkMx2aa4dhM+XAkS4hjCVEsIYYlRLCE+JUQvRLSTAmrmYTSTEJpJqFqCWdzllVPOJuTfc3ZXKPdzq5mkueg" +
  "rlQzSVZtqWaSrPpSzSTZ1ZitZpIszSRUpalmkqxqU80kWRWnmkmyqzraTDVE+pbN1IZUh2bKyVWcS4hyCTEuIcIlxLeE6JYQ2xIi" +
  "W0JcS4hqCTEtIaIlxLMZjs00w7GZ8uFIlhDHEqJYQgxLiGAJ8SsheiWkmRJWMwmlmYTSTELVkmomyaon1Uy5r6uZcmdXM8l21ZVq" +
  "JsmqLdVMklVfqpkkuxqz1UySpZmEqjTVTJJVbaqZJKviVDNJdlVHm6mGSPtm+jsftP3S27Jwx9C//Pn192DRq02jDhWUI6rIlRC3" +
  "EqJWQsxKiFgJ8SohWiXEqoRIlRCnEqJUQoxKiFAzHCtohmMF5cOxKSEyJcSlhKiUEJMSIlJCPEpIBSWsChLaOTJ8CGdZtaQqSLar" +
  "nlQF5b6uCsqdXRUk21VXqoIkq7ZUBUlWfakKkuxqzFYFSZYKEqrSVAVJVrWpCpKsilMVJNlVHa2gmnlt97KrO0b95gpqw7P9+Pn7" +
  "nKhFroS4lRC1EmJWQsRKiFcJ0SohViVEqoQ4lRClEmJUQoSa4TB+3uAwfi4Px6bcJjIlxKWEqJQQkxIiUkI8SkgFJawKEkoFCWUV" +
  "JFQtqQqSrHpSFZT7uipopuP4uW1XXakKkuegtlQFSVZ9qQqS7GrMOH5uWSpItqDSVAVJVrWpCpKsilMVJNlVnQ8ymslX6aSCfuuY" +
  "ebcoajO8tNr3psxf/35No/dT5gKxL6eCkS8h7iVEvYSUVELES4h3CdEuIdYlRLqEOJcQ5Rrsp8wb/P6UMw7OD/607k0UTIiBCREw" +
  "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";


// Lê a folha do RDO do jeito que está preenchida na tela
function lerFolhaDoRdoPreenchida() {
  return {
    numeroDoRdo: proximoNumeroDoRdo(),
    data: textoDoCampoDaSeguranca("campo-data-do-rdo"),
    cliente: textoDoCampoDaSeguranca("campo-cliente-do-rdo"),
    local: textoDoCampoDaSeguranca("campo-local-do-rdo"),
    obra: textoDoCampoDaSeguranca("campo-obra-do-rdo"),
    contrato: textoDoCampoDaSeguranca("campo-contrato-do-rdo"),
    dataAssinaturaContrato:
      textoDoCampoDaSeguranca("campo-assinatura-contrato-do-rdo"),
    dataConclusaoContratual:
      textoDoCampoDaSeguranca("campo-conclusao-contratual-do-rdo"),
    dataOrdemInicio: textoDoCampoDaSeguranca("campo-ordem-inicio-do-rdo"),
    dataMobilizacao: textoDoCampoDaSeguranca("campo-mobilizacao-do-rdo"),
    gestorContratual: textoDoCampoDaSeguranca("campo-gestor-contratual-do-rdo"),
    engenheiroResidente:
      textoDoCampoDaSeguranca("campo-engenheiro-residente-do-rdo"),
    gestorCliente: textoDoCampoDaSeguranca("campo-gestor-cliente-do-rdo"),
    representantesCliente:
      textoDoCampoDaSeguranca("campo-representantes-cliente-do-rdo"),
    efetivoIndireto: lerListaDoFormularioDoRdo("efetivo-indireto", "funcao"),
    efetivoDireto: lerListaDoFormularioDoRdo("efetivo-direto", "funcao"),
    equipamentos: lerListaDoFormularioDoRdo("equipamentos", "equipamento"),
    atividades: lerAtividadesDoFormularioDoRdo(),
    conferidoPor: textoDoCampoDaSeguranca("campo-conferido-do-rdo"),
    pendencia: textoDoCampoDaSeguranca("campo-pendencia-do-rdo"),
    observacoesContratada:
      textoDoCampoDaSeguranca("campo-observacoes-contratada-do-rdo"),
    observacoesCliente:
      textoDoCampoDaSeguranca("campo-observacoes-cliente-do-rdo"),
    chuvaNoiteAnteriorMm:
      numeroDoCampoDaAdministracao("campo-chuva-noite-anterior-do-rdo"),
    chuvaManhaMm: numeroDoCampoDaAdministracao("campo-chuva-manha-do-rdo"),
    chuvaTardeMm: numeroDoCampoDaAdministracao("campo-chuva-tarde-do-rdo"),
    condicoesDoTempo: lerCondicoesDoTempoDoRdo(),
    acidentesComAfastamento: numeroDoCampoDaAdministracao(
      "campo-acidentes-com-afastamento-do-rdo"),
    acidentesSemAfastamento: numeroDoCampoDaAdministracao(
      "campo-acidentes-sem-afastamento-do-rdo"),
    horarioSegundaAQuinta:
      textoDoCampoDaSeguranca("campo-horario-segunda-a-quinta-do-rdo"),
    horarioSextaFeira:
      textoDoCampoDaSeguranca("campo-horario-sexta-feira-do-rdo"),
    situacaoDoDia: textoDoCampoDaSeguranca("campo-situacao-do-rdo"),
    fotos: imagensDasFotosPendentes(fotosPendentesDoRdo),
    nomesDasFotos: nomesDasFotosPendentes(fotosPendentesDoRdo)
  };
}

// Data da folha como número da planilha, para as fórmulas valerem
function dataParaPlanilhaDoRdo(data) {
  var partes = String(data || "").split("-").map(Number);
  if (partes.length != 3 || partes.some(isNaN)) return "";
  return Math.round((Date.UTC(partes[0], partes[1] - 1, partes[2]) -
    Date.UTC(1899, 11, 30)) / 86400000);
}

// Fórmula do modelo com o resultado já calculado, sem chegar zerada
function formulaDaPlanilhaDoRdo(formula, resultado) {
  return { formulaDaPlanilha: formula, resultadoCalculado: resultado };
}

// Chuva com vírgula decimal, como se escreve na planilha
function chuvaParaPlanilhaDoRdo(valor) {
  return String(Number(valor) || 0).replace(".", ",") + "mm/m²";
}

// Quebra um texto longo em linhas do tamanho da planilha
function linhasDeTextoParaPlanilhaDoRdo(texto, tamanhoDaLinha) {
  var linhas = [];
  String(texto || "").split("\n").forEach(function (paragrafo) {
    var resto = paragrafo.trim();
    if (!resto) return;
    while (resto.length > tamanhoDaLinha) {
      var corte = resto.lastIndexOf(" ", tamanhoDaLinha);
      if (corte < 20) corte = tamanhoDaLinha;
      linhas.push(resto.slice(0, corte).trim());
      resto = resto.slice(corte).trim();
    }
    if (resto) linhas.push(resto);
  });
  return linhas;
}

// Células da planilha modelo que recebem os dados da folha
function celulasDaPlanilhaDoRdoPreenchida(folha) {
  var celulas = {};
  function por(referencia, valor) { celulas[referencia] = valor; }
  // Sem logo da empresa, como pedido
  por("B2", ""); por("AJ2", "");
  por("B6", "CLIENTE: " + folha.cliente);
  por("B7", "LOCAL: " + folha.local);
  por("B8", "OBRA: " + folha.obra);
  por("B9", "CONTRATO Nº: " + folha.contrato);
  // Número na célula ligada ao botão giratório do modelo (AX5),
  // para o controle continuar funcionando como na planilha original
  por("AX5", folha.numeroDoRdo);
  por("AP6", formulaDaPlanilhaDoRdo("AX5", folha.numeroDoRdo));
  var dataDoRdoNaPlanilha = dataParaPlanilhaDoRdo(folha.data);
  por("AP7", dataDoRdoNaPlanilha);
  por("AP8", dataDoRdoNaPlanilha === "" ? "" :
    formulaDaPlanilhaDoRdo('LOWER(TEXT(AP7,"DDDD"))',
      diaDaSemanaDoRdo(folha.data).toLowerCase()));
  por("O11", dataParaPlanilhaDoRdo(folha.dataAssinaturaContrato));
  por("O12", dataParaPlanilhaDoRdo(folha.dataConclusaoContratual));
  por("O13", dataParaPlanilhaDoRdo(folha.dataOrdemInicio));
  por("O14", dataParaPlanilhaDoRdo(folha.dataMobilizacao));
  var dias = diasDecorridosDoRdo(folha);
  por("O15", formulaDaPlanilhaDoRdo(
    'IFERROR((AP7-O11)&" dias",0)', dias === "" ? 0 : dias + " dias"));
  // Data das assinaturas acompanhando a data do RDO
  por("D159", dataDoRdoNaPlanilha === "" ? "" :
    formulaDaPlanilhaDoRdo("AP7", dataDoRdoNaPlanilha));
  por("AB159", dataDoRdoNaPlanilha === "" ? "" :
    formulaDaPlanilhaDoRdo("AP7", dataDoRdoNaPlanilha));
  por("L17", folha.gestorContratual);
  por("L18", folha.engenheiroResidente);
  por("L19", folha.gestorCliente);
  por("L20", folha.representantesCliente);
  por("AC11", chuvaParaPlanilhaDoRdo(folha.chuvaNoiteAnteriorMm));
  por("AC12", chuvaParaPlanilhaDoRdo(folha.chuvaManhaMm));
  por("AC13", chuvaParaPlanilhaDoRdo(folha.chuvaTardeMm));
  por("AC15", folha.acidentesComAfastamento);
  por("AC16", folha.acidentesSemAfastamento);
  por("AP15", folha.horarioSegundaAQuinta);
  por("AP16", folha.horarioSextaFeira);
  // Condições do tempo: 1 na condição marcada de cada período
  var colunasDoTempo = { manha: "AP", tarde: "AS", noiteAnterior: "AV" };
  var linhasDoTempo = { "Bom": 11, "Reflexo da chuva": 12,
    "Chuva pesada": 13 };
  Object.keys(colunasDoTempo).forEach(function (periodo) {
    Object.keys(linhasDoTempo).forEach(function (condicao) {
      por(colunasDoTempo[periodo] + linhasDoTempo[condicao],
        folha.condicoesDoTempo[periodo] == condicao ? 1 : "");
    });
  });
  // Efetivo e equipamentos nas células de quantidade do modelo
  var mapaIndireto = { "gerente de projetos": "J25",
    "tecnico de seguranca do trabalho": "T25",
    "tecnico de seg. do trab.": "T25", "engenheiro eletricista": "J26",
    "almoxarife": "T26", "engenheiro civil": "J27", "topografo": "T27",
    "administrador": "J28", "zelador": "T28",
    "assistente administrativo": "J29", "assistente tecnico": "J30" };
  var mapaDireto = { "encarregado civil": "T36", "oficial armador": "T37",
    "carpinteiro": "T38", "pedreiro": "T39", "pintor": "T40",
    "servente": "T41", "montador eletromecanico": "AD39",
    "encarregado de eletrica": "AD36", "encarregado de eletrom.": "AD37",
    "auxiliar de montagem": "AD38", "motorista": "AX36",
    "operador de maquinas": "AX37" };
  // Função com nome escrito na linha dela, onde o modelo vem em branco
  var mapaDiretoComNome = { "eletricista": ["AF36", "AN36"] };
  var mapaEquipamentos = { "caminhao cacamba": "J66",
    "caminhao munck": "T66", "container escritorio": "J67",
    "container escritorios": "J67", "container almoxarifado": "J68",
    "container almoxarifados": "J68", "container wc": "J69",
    "container wcs": "J69", "escavadeira": "J70", "betoneira": "J71",
    "betoneira 400lt": "J71", "gerador": "J72", "gerador 3 kva": "J72",
    "guindaste": "T67", "plataforma elevatoria": "T68", "pta": "T68",
    "onibus": "J74", "pick-up": "J75", "veiculo leve": "J79",
    "estacao total": "J76", "tendas": "J78",
    "vibrador de concreto": "J80", "compactador": "J81",
    "compactador tipo sapo": "J81", "retroescavadeira": "J77" };
  function preencherLista(lista, campoDoNome, mapa, vagasLivres,
      mapaComNome) {
    var vaga = 0;
    (lista || []).forEach(function (item) {
      var chave = normalizarTextoDoColaborador(item[campoDoNome]);
      if (mapaComNome && mapaComNome[chave]) {
        por(mapaComNome[chave][0], item[campoDoNome]);
        por(mapaComNome[chave][1], item.quantidade);
        return;
      }
      if (mapa[chave]) { por(mapa[chave], item.quantidade); return; }
      if (vaga < vagasLivres.length) {
        por(vagasLivres[vaga][0], item[campoDoNome]);
        por(vagasLivres[vaga][1], item.quantidade);
        vaga++;
      }
    });
  }
  preencherLista(folha.efetivoIndireto, "funcao", mapaIndireto,
    [["V25", "AD25"], ["V26", "AD26"], ["V27", "AD27"], ["V28", "AD28"],
     ["V29", "AD29"], ["V30", "AD30"]]);
  preencherLista(folha.efetivoDireto, "funcao", mapaDireto,
    [["B41", "J41"], ["B42", "J42"], ["L42", "T42"], ["L43", "T43"],
     ["L44", "T44"], ["L45", "T45"], ["L46", "T46"], ["L47", "T47"]],
    mapaDiretoComNome);
  preencherLista(folha.equipamentos, "equipamento", mapaEquipamentos,
    [["L69", "T69"], ["L70", "T70"], ["L71", "T71"], ["L72", "T72"],
     ["L73", "T73"], ["L74", "T74"], ["L75", "T75"], ["L76", "T76"]]);
  // Totais do modelo já calculados, para não chegarem zerados
  function numeroDaCelula(referencia) {
    var valor = celulas[referencia];
    if (valor && typeof valor == "object") valor = valor.resultadoCalculado;
    return Number(valor) || 0;
  }
  function somarFaixaDaPlanilha(coluna, linhaInicial, linhaFinal) {
    var total = 0;
    for (var linha = linhaInicial; linha <= linhaFinal; linha++) {
      total += numeroDaCelula(coluna + linha);
    }
    return total;
  }
  function porTotal(referencia, formula, resultado) {
    por(referencia, formulaDaPlanilhaDoRdo(formula, resultado));
    return resultado;
  }
  var totalIndireta = porTotal("AD31",
    "SUM(J25:K30,T25:U30,AD25:AE30)",
    somarFaixaDaPlanilha("J", 25, 30) + somarFaixaDaPlanilha("T", 25, 30) +
    somarFaixaDaPlanilha("AD", 25, 30));
  var totalIndiretaSub = porTotal("AX31",
    "SUM(AN25:AO30,AX25:AY30)", 0);
  var totalCanteiro = porTotal("J35", "SUM(J36:K42)",
    somarFaixaDaPlanilha("J", 36, 42));
  var totalObrasCivis = porTotal("T35", "SUM(T36:U54)",
    somarFaixaDaPlanilha("T", 36, 54));
  var totalMontagem = porTotal("AD35", "SUM(AD36:AE60)",
    somarFaixaDaPlanilha("AD", 36, 60));
  var totalEletricas = porTotal("AN35", "SUM(AN36:AO60)",
    somarFaixaDaPlanilha("AN", 36, 60));
  var totalTerraplenagem = porTotal("AX35", "SUM(AX36:AY46)",
    somarFaixaDaPlanilha("AX", 36, 46));
  var totalDireta = porTotal("AN61",
    "SUM(J35,J43,J48,J55,T35,T54,AD35,AN35)",
    totalCanteiro + numeroDaCelula("J43") + numeroDaCelula("J48") +
    numeroDaCelula("J55") + totalObrasCivis + numeroDaCelula("T54") +
    totalMontagem + totalEletricas);
  var totalDiretaSub = porTotal("AX61", "SUM(AX35,AX47,AX56)",
    totalTerraplenagem + numeroDaCelula("AX47") +
    numeroDaCelula("AX56"));
  var resumoIndireta = porTotal("AP18", "SUM(AD31,AX31)",
    totalIndireta + totalIndiretaSub);
  var resumoDireta = porTotal("AP19", "SUM(AN61,AX61)",
    totalDireta + totalDiretaSub);
  porTotal("AP20", "SUM(AP18:AY19)", resumoIndireta + resumoDireta);
  porTotal("AP21", "AX61", totalDiretaSub);
  var totalEquipamentosCivis = porTotal("J65", "SUM(J66:K81)",
    somarFaixaDaPlanilha("J", 66, 81));
  var totalEquipamentosMontagem = porTotal("T65", "SUM(T66:U81)",
    somarFaixaDaPlanilha("T", 66, 81));
  var totalEquipamentosEletricas = porTotal("AD65", "SUM(AD66:AE81)",
    somarFaixaDaPlanilha("AD", 66, 81));
  var totalEquipamentosTerraplenagem = porTotal("AN65",
    "SUM(AN66:AO81)", somarFaixaDaPlanilha("AN", 66, 81));
  var totalEquipamentosVigilancia = porTotal("AX65", "SUM(AX66:AY81)",
    somarFaixaDaPlanilha("AX", 66, 81));
  var totalEquipamentos = porTotal("AD82", "SUM(J65,T65,AD65)",
    totalEquipamentosCivis + totalEquipamentosMontagem +
    totalEquipamentosEletricas);
  var totalEquipamentosSub = porTotal("AX82", "SUM(AN65,AX65)",
    totalEquipamentosTerraplenagem + totalEquipamentosVigilancia);
  porTotal("AP83", "SUM(AD82,AX82)",
    totalEquipamentos + totalEquipamentosSub);
  // Atividades em faixa inteira, de ponta a ponta da folha
  var linhasDasAtividades = [];
  folha.atividades.forEach(function (atividade) {
    // Equipe em maiúsculas e atividade inteira numa linha só
    var textoDaAtividade = [
      atividade.equipe ? atividade.equipe.toUpperCase() : "",
      atividade.servico,
      atividade.percentualDeAvanco
        ? "% de avanço: " + atividade.percentualDeAvanco + "%" : "",
      atividade.descricao].filter(Boolean).join(" - ");
    linhasDeTextoParaPlanilhaDoRdo(textoDaAtividade, 139)
      .forEach(function (linha, posicaoDaLinha) {
        // Continuação recuada; próxima atividade na linha abaixo dela
        linhasDasAtividades.push(posicaoDaLinha ? "  " + linha : linha);
      });
  });
  linhasDasAtividades.slice(0, 26).forEach(function (linha, posicao) {
    por("B" + (87 + posicao), linha);
  });
  // Observações, com situação, conferente e pendência junto
  var observacoes = linhasDeTextoParaPlanilhaDoRdo(
    folha.observacoesContratada, 132);
  var complementosDasObservacoes = [];
  if (folha.situacaoDoDia) {
    complementosDasObservacoes.push(
      "Situação do dia: " + folha.situacaoDoDia);
  }
  if (folha.conferidoPor) {
    complementosDasObservacoes.push("Quem conferiu: " + folha.conferidoPor);
  }
  if (folha.pendencia) {
    complementosDasObservacoes.push("Pendência: " + folha.pendencia);
  }
  if (complementosDasObservacoes.length) {
    observacoes = observacoes.concat(linhasDeTextoParaPlanilhaDoRdo(
      complementosDasObservacoes.join(" | "), 132));
  }
  observacoes.slice(0, 4).forEach(function (linha, posicao) {
    por("B" + (117 + posicao), linha);
  });
  linhasDeTextoParaPlanilhaDoRdo(folha.observacoesCliente, 132)
    .slice(0, 4).forEach(function (linha, posicao) {
      por("B" + (122 + posicao), linha);
    });
  // Nome de cada foto embaixo do espaço dela
  var descricoesDasFotos = ["B136", "Q136", "AH136", "B146", "Q146", "AH146"];
  folha.fotos.slice(0, 6).forEach(function (foto, posicao) {
    por(descricoesDasFotos[posicao],
      folha.nomesDasFotos[posicao] || "DESCRIÇÃO");
  });
  return celulas;
}

// Escreve um valor numa célula do XML, mantendo o estilo do modelo
function escreverCelulaNaPlanilhaDoRdo(xmlDaPlanilha, referencia, valor) {
  function escapar(texto) {
    return String(texto).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  var numeroDaLinha = referencia.match(/\d+$/)[0];
  var expressaoDaCelula = new RegExp(
    '<c r="' + referencia + '"([^>]*?)(/>|>[\\s\\S]*?</c>)');
  var encontrada = xmlDaPlanilha.match(expressaoDaCelula);
  var estilo = "";
  if (encontrada) {
    var estiloEncontrado = encontrada[1].match(/ s="(\d+)"/);
    if (estiloEncontrado) estilo = ' s="' + estiloEncontrado[1] + '"';
  }
  var novaCelula;
  if (valor && typeof valor == "object" && valor.formulaDaPlanilha) {
    var resultado = valor.resultadoCalculado;
    novaCelula = '<c r="' + referencia + '"' + estilo +
      (typeof resultado == "string" ? ' t="str"' : "") + "><f>" +
      escapar(valor.formulaDaPlanilha) + "</f><v>" +
      escapar(resultado) + "</v></c>";
  } else if (valor === "" || valor === null || valor === undefined) {
    novaCelula = '<c r="' + referencia + '"' + estilo + "/>";
  } else if (typeof valor == "number") {
    novaCelula = '<c r="' + referencia + '"' + estilo + "><v>" +
      valor + "</v></c>";
  } else {
    novaCelula = '<c r="' + referencia + '"' + estilo +
      ' t="inlineStr"><is><t xml:space="preserve">' + escapar(valor) +
      "</t></is></c>";
  }
  if (encontrada) return xmlDaPlanilha.replace(expressaoDaCelula, novaCelula);
  // Célula nova entra na linha dela, na ordem das colunas
  var expressaoDaLinha = new RegExp(
    '(<row r="' + numeroDaLinha + '"[^>]*>)([\\s\\S]*?)(</row>)');
  var linha = xmlDaPlanilha.match(expressaoDaLinha);
  if (!linha) return xmlDaPlanilha;
  function numeroDaColuna(referenciaDaCelula) {
    var letras = referenciaDaCelula.match(/^[A-Z]+/)[0];
    var numero = 0;
    for (var i = 0; i < letras.length; i++) {
      numero = numero * 26 + letras.charCodeAt(i) - 64;
    }
    return numero;
  }
  var celulasDaLinha = linha[2].match(/<c r="[A-Z]+\d+"[^>]*?(?:\/>|>[\s\S]*?<\/c>)/g) || [];
  var posicao = celulasDaLinha.findIndex(function (celula) {
    return numeroDaColuna(celula.match(/r="([A-Z]+\d+)"/)[1]) >
      numeroDaColuna(referencia);
  });
  if (posicao < 0) celulasDaLinha.push(novaCelula);
  else celulasDaLinha.splice(posicao, 0, novaCelula);
  return xmlDaPlanilha.replace(expressaoDaLinha,
    linha[1] + celulasDaLinha.join("") + linha[3]);
}

// Abre o zip da planilha modelo embutida
async function abrirPlanilhaModeloDoRdo() {
  var textoDecodificado = atob(planilhaEmBrancoDoRdoEmExcel);
  var bytes = new Uint8Array(textoDecodificado.length);
  for (var i = 0; i < textoDecodificado.length; i++) {
    bytes[i] = textoDecodificado.charCodeAt(i);
  }
  var visao = new DataView(bytes.buffer);
  var fimDoDiretorio = bytes.length - 22;
  while (fimDoDiretorio > 0 &&
      visao.getUint32(fimDoDiretorio, true) != 0x06054b50) {
    fimDoDiretorio--;
  }
  var quantidade = visao.getUint16(fimDoDiretorio + 10, true);
  var posicao = visao.getUint32(fimDoDiretorio + 16, true);
  var arquivos = [];
  for (var indice = 0; indice < quantidade; indice++) {
    var metodo = visao.getUint16(posicao + 10, true);
    var tamanhoComprimido = visao.getUint32(posicao + 20, true);
    var tamanhoDoNome = visao.getUint16(posicao + 28, true);
    var tamanhoExtra = visao.getUint16(posicao + 30, true);
    var tamanhoDoComentario = visao.getUint16(posicao + 32, true);
    var posicaoLocal = visao.getUint32(posicao + 42, true);
    var nome = new TextDecoder().decode(
      bytes.slice(posicao + 46, posicao + 46 + tamanhoDoNome));
    var inicioDosDados = posicaoLocal + 30 +
      visao.getUint16(posicaoLocal + 26, true) +
      visao.getUint16(posicaoLocal + 28, true);
    var dadosComprimidos = bytes.slice(
      inicioDosDados, inicioDosDados + tamanhoComprimido);
    var dados = dadosComprimidos;
    if (metodo == 8) {
      var fluxo = new Blob([dadosComprimidos]).stream()
        .pipeThrough(new DecompressionStream("deflate-raw"));
      dados = new Uint8Array(await new Response(fluxo).arrayBuffer());
    }
    arquivos.push({ nome: nome, dados: dados });
    posicao += 46 + tamanhoDoNome + tamanhoExtra + tamanhoDoComentario;
  }
  return arquivos;
}

// Fecha o zip da planilha preenchida, sem compressão
function fecharPlanilhaDoRdoEmZip(arquivos) {
  var codificador = new TextEncoder();
  var partes = [];
  var diretorio = [];
  var posicao = 0;
  arquivos.forEach(function (arquivo) {
    var nome = codificador.encode(arquivo.nome);
    var dados = typeof arquivo.dados == "string"
      ? codificador.encode(arquivo.dados) : arquivo.dados;
    var crc = calcularCrc32(dados);
    var cabecalho = new DataView(new ArrayBuffer(30));
    cabecalho.setUint32(0, 0x04034b50, true);
    cabecalho.setUint16(4, 20, true);
    cabecalho.setUint32(14, crc, true);
    cabecalho.setUint32(18, dados.length, true);
    cabecalho.setUint32(22, dados.length, true);
    cabecalho.setUint16(26, nome.length, true);
    partes.push(new Uint8Array(cabecalho.buffer), nome, dados);
    var registro = new DataView(new ArrayBuffer(46));
    registro.setUint32(0, 0x02014b50, true);
    registro.setUint16(4, 20, true);
    registro.setUint16(6, 20, true);
    registro.setUint32(16, crc, true);
    registro.setUint32(20, dados.length, true);
    registro.setUint32(24, dados.length, true);
    registro.setUint16(28, nome.length, true);
    registro.setUint32(42, posicao, true);
    diretorio.push(new Uint8Array(registro.buffer), nome);
    posicao += 30 + nome.length + dados.length;
  });
  var tamanhoDoDiretorio = diretorio.reduce(function (total, parte) {
    return total + parte.length;
  }, 0);
  var fim = new DataView(new ArrayBuffer(22));
  fim.setUint32(0, 0x06054b50, true);
  fim.setUint16(8, arquivos.length, true);
  fim.setUint16(10, arquivos.length, true);
  fim.setUint32(12, tamanhoDoDiretorio, true);
  fim.setUint32(16, posicao, true);
  return new Blob(partes.concat(diretorio, [new Uint8Array(fim.buffer)]),
    { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

// Texto de um arquivo da planilha, venha em bytes ou já em texto
function textoDoArquivoDaPlanilhaDoRdo(arquivo) {
  if (!arquivo) return "";
  return typeof arquivo.dados == "string"
    ? arquivo.dados : new TextDecoder().decode(arquivo.dados);
}

// Fotos da folha dentro dos espaços do registro fotográfico
function fotosNaPlanilhaDoRdo(arquivos, folha) {
  var nomesDasFotos = folha.nomesDasFotos || [];
  function nomeDaFoto(posicao) {
    return nomesDasFotos[posicao] || "foto " + (posicao + 1);
  }
  var fotosDeFora = [];
  var fotos = (folha.fotos || []).map(function (foto, posicao) {
    return { imagem: String(foto || ""), posicao: posicao };
  });
  fotos.slice(6).forEach(function (foto) {
    fotosDeFora.push({ posicao: foto.posicao, nome: nomeDaFoto(foto.posicao) });
  });
  var espacos = [[1, 126, 15, 135], [16, 126, 32, 135], [33, 126, 50, 135],
    [1, 136, 15, 145], [16, 136, 32, 145], [33, 136, 50, 145]];
  var ligacoes = "";
  var ancoras = "";
  var extensoesUsadas = {};
  fotos.slice(0, 6).forEach(function (foto) {
    var posicao = foto.posicao;
    try {
      var partes = foto.imagem.match(
        /^data:image\/(jpeg|jpg|png);base64,([\s\S]+)$/);
      if (!partes) throw new Error("foto sem imagem válida");
      var extensao = partes[1] == "png" ? "png" : "jpg";
      var textoDecodificado = atob(partes[2].replace(/\s/g, ""));
      if (!textoDecodificado.length) throw new Error("foto vazia");
      var bytesDaFoto = new Uint8Array(textoDecodificado.length);
      for (var i = 0; i < textoDecodificado.length; i++) {
        bytesDaFoto[i] = textoDecodificado.charCodeAt(i);
      }
      var nomeDoArquivo = "foto-do-rdo-" + (posicao + 1) + "." + extensao;
      arquivos.push({ nome: "xl/media/" + nomeDoArquivo,
        dados: bytesDaFoto });
      extensoesUsadas[extensao] = true;
      ligacoes += '<Relationship Id="rIdFoto' + (posicao + 1) +
        '" Type="http://schemas.openxmlformats.org/officeDocument/2006/' +
        'relationships/image" Target="../media/' + nomeDoArquivo + '"/>';
      var espaco = espacos[posicao];
      ancoras += "<xdr:twoCellAnchor><xdr:from><xdr:col>" + espaco[0] +
        "</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>" + espaco[1] +
        "</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:to><xdr:col>" +
        espaco[2] + "</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>" +
        espaco[3] + "</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to>" +
        '<xdr:pic><xdr:nvPicPr><xdr:cNvPr id="' + (3000 + posicao) +
        '" name="Foto do RDO ' + (posicao + 1) + '"/><xdr:cNvPicPr>' +
        '<a:picLocks noChangeAspect="1"/></xdr:cNvPicPr></xdr:nvPicPr>' +
        '<xdr:blipFill><a:blip r:embed="rIdFoto' + (posicao + 1) +
        '"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill>' +
        "<xdr:spPr><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"0\" cy=\"0\"/>" +
        '</a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr>' +
        "</xdr:pic><xdr:clientData/></xdr:twoCellAnchor>";
    } catch (erro) {
      // Foto com problema fica de fora, sem derrubar o Excel inteiro
      fotosDeFora.push({ posicao: posicao, nome: nomeDaFoto(posicao) });
    }
  });
  fotosDeFora.sort(function (primeira, segunda) {
    return primeira.posicao - segunda.posicao;
  });
  var nomesDeFora = fotosDeFora.map(function (foto) { return foto.nome; });
  if (!ancoras) return nomesDeFora;
  arquivos.push({ nome: "xl/drawings/_rels/drawing1.xml.rels", dados:
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/' +
    '2006/relationships">' + ligacoes + "</Relationships>" });
  var desenho = arquivos.find(function (arquivo) {
    return arquivo.nome == "xl/drawings/drawing1.xml";
  });
  if (desenho) {
    var xmlDoDesenho = textoDoArquivoDaPlanilhaDoRdo(desenho);
    if (xmlDoDesenho.indexOf("xmlns:r=") < 0) {
      xmlDoDesenho = xmlDoDesenho.replace("<xdr:wsDr ",
        '<xdr:wsDr xmlns:r="http://schemas.openxmlformats.org/' +
        'officeDocument/2006/relationships" ');
    }
    desenho.dados = xmlDoDesenho.replace("</xdr:wsDr>", ancoras + "</xdr:wsDr>");
  }
  var tipos = arquivos.find(function (arquivo) {
    return arquivo.nome == "[Content_Types].xml";
  });
  if (tipos) {
    var xmlDosTipos = textoDoArquivoDaPlanilhaDoRdo(tipos);
    Object.keys(extensoesUsadas).forEach(function (extensao) {
      if (xmlDosTipos.indexOf('Extension="' + extensao + '"') < 0) {
        xmlDosTipos = xmlDosTipos.replace("</Types>",
          '<Default Extension="' + extensao + '" ContentType="image/' +
          (extensao == "png" ? "png" : "jpeg") + '"/></Types>');
      }
    });
    tipos.dados = xmlDosTipos;
  }
  return nomesDeFora;
}

// Atividades e observações à esquerda, com quebra, nas faixas do modelo
function ajustarTextoDasAtividadesEObservacoesNaPlanilhaDoRdo(
    arquivos, xmlDaPlanilha) {
  var arquivoDeEstilos = arquivos.find(function (arquivo) {
    return arquivo.nome == "xl/styles.xml";
  });
  if (!arquivoDeEstilos) return xmlDaPlanilha;
  var xmlDosEstilos = textoDoArquivoDaPlanilhaDoRdo(arquivoDeEstilos);
  var parteDosEstilos = xmlDosEstilos.match(
    /<cellXfs count="(\d+)">([\s\S]*?)<\/cellXfs>/);
  if (!parteDosEstilos) return xmlDaPlanilha;
  var estilos = parteDosEstilos[2].match(
    /<xf\b[^>]*?(?:\/>|>[\s\S]*?<\/xf>)/g) || [];
  var estilosAjustados = {};
  var parteDasFontes = xmlDosEstilos.match(
    /<fonts count="(\d+)"([^>]*)>([\s\S]*?)<\/fonts>/);
  var fontes = parteDasFontes ? parteDasFontes[3].match(
    /<font>[\s\S]*?<\/font>/g) || [] : [];
  var parteDosFormatos = xmlDosEstilos.match(
    /<numFmts count="(\d+)">([\s\S]*?)<\/numFmts>/);
  // Mesmo estilo, com a data em dia/mês/ano
  function estiloDeData(indiceOriginal) {
    var chave = "data" + indiceOriginal;
    if (estilosAjustados[chave] !== undefined) return estilosAjustados[chave];
    var clone = estilos[indiceOriginal];
    if (!clone) return indiceOriginal;
    clone = clone.replace(/numFmtId="\d+"/, 'numFmtId="170"')
      .replace(/\sapplyNumberFormat="[^"]*"/, "");
    clone = /\/>$/.test(clone)
      ? clone.replace(/\/>$/, ' applyNumberFormat="1"/>')
      : clone.replace(/^(<xf\b[^>]*?)>/, '$1 applyNumberFormat="1">');
    estilos.push(clone);
    estilosAjustados[chave] = estilos.length - 1;
    return estilosAjustados[chave];
  }
  // Mesmo estilo, com fonte menor para o total caber na célula
  function estiloDeTotalGrande(indiceOriginal, tamanhoDaFonte) {
    var chave = "total" + tamanhoDaFonte + "-" + indiceOriginal;
    if (estilosAjustados[chave] !== undefined) return estilosAjustados[chave];
    var clone = estilos[indiceOriginal];
    if (!clone || !fontes.length) return indiceOriginal;
    var fonteOriginal = Number((clone.match(/fontId="(\d+)"/) || [])[1]);
    var fonte = fontes[fonteOriginal];
    if (!fonte) return indiceOriginal;
    fontes.push(fonte.replace(/<sz val="[^"]*"\/>/,
      '<sz val="' + tamanhoDaFonte + '"/>'));
    clone = clone.replace(/fontId="\d+"/,
      'fontId="' + (fontes.length - 1) + '"');
    if (!/applyFont=/.test(clone)) {
      clone = /\/>$/.test(clone)
        ? clone.replace(/\/>$/, ' applyFont="1"/>')
        : clone.replace(/^(<xf\b[^>]*?)>/, '$1 applyFont="1">');
    }
    estilos.push(clone);
    estilosAjustados[chave] = estilos.length - 1;
    return estilosAjustados[chave];
  }
  // Mesmo estilo do modelo, só com o texto à esquerda e quebrando a linha
  function estiloAjustado(indiceOriginal) {
    if (estilosAjustados[indiceOriginal] !== undefined) {
      return estilosAjustados[indiceOriginal];
    }
    var clone = estilos[indiceOriginal];
    if (!clone) return indiceOriginal;
    clone = clone.replace(/\sapplyAlignment="[^"]*"/, "");
    var alinhamento = '<alignment horizontal="left" vertical="center" ' +
      'wrapText="1" indent="1"/>';
    if (/\/>$/.test(clone)) {
      clone = clone.replace(/\/>$/,
        ' applyAlignment="1">' + alinhamento + "</xf>");
    } else {
      clone = clone.replace(/^(<xf\b[^>]*?)>/, '$1 applyAlignment="1">');
      if (/<alignment\b[^>]*\/>/.test(clone)) {
        clone = clone.replace(/<alignment\b[^>]*\/>/, alinhamento);
      } else {
        clone = clone.replace(/^(<xf\b[^>]*>)/, "$1" + alinhamento);
      }
    }
    estilos.push(clone);
    estilosAjustados[indiceOriginal] = estilos.length - 1;
    return estilosAjustados[indiceOriginal];
  }
  function indiceDoEstiloDaCelula(referencia) {
    var celula = xmlDaPlanilha.match(
      new RegExp('<c r="' + referencia + '"([^>]*)>'));
    var estilo = celula && celula[1].match(/\ss="(\d+)"/);
    return estilo ? Number(estilo[1]) : null;
  }
  function aplicarEstiloAjustado(referencia, referenciaDoEstilo,
      ajustarEstilo) {
    var indiceOriginal = indiceDoEstiloDaCelula(
      referenciaDoEstilo || referencia);
    if (indiceOriginal === null) return;
    var indiceNovo = (ajustarEstilo || estiloAjustado)(indiceOriginal);
    xmlDaPlanilha = xmlDaPlanilha.replace(
      new RegExp('<c r="' + referencia + '"([^>]*?)(/?)>'),
      function (trecho, atributos, fechamento) {
        return '<c r="' + referencia + '"' +
          atributos.replace(/\ss="\d+"/, "") +
          ' s="' + indiceNovo + '"' + fechamento + ">";
      });
  }
  var colunasDaFaixaDasAtividades = [];
  for (var numeroDaColuna = 2; numeroDaColuna <= 51; numeroDaColuna++) {
    var letrasDaColuna = "";
    var restoDaColuna = numeroDaColuna;
    while (restoDaColuna > 0) {
      restoDaColuna--;
      letrasDaColuna = String.fromCharCode(65 + restoDaColuna % 26) +
        letrasDaColuna;
      restoDaColuna = Math.floor(restoDaColuna / 26);
    }
    colunasDaFaixaDasAtividades.push(letrasDaColuna);
  }
  for (var linha = 87; linha <= 112; linha++) {
    colunasDaFaixaDasAtividades.forEach(function (coluna) {
      aplicarEstiloAjustado(coluna + linha);
    });
  }
  for (var linhaDaObservacao = 117; linhaDaObservacao <= 120;
      linhaDaObservacao++) {
    aplicarEstiloAjustado("B" + linhaDaObservacao);
  }
  for (var linhaDoCliente = 122; linhaDoCliente <= 124; linhaDoCliente++) {
    aplicarEstiloAjustado("B" + linhaDoCliente);
  }
  // Última linha das observações da contratante, no padrão da anterior
  aplicarEstiloAjustado("B125", "B120");
  // Datas contratuais e das assinaturas em dia/mês/ano
  ["O11", "O12", "O13", "O14", "D159", "AB159"].forEach(
    function (referencia) {
      aplicarEstiloAjustado(referencia, null, estiloDeData);
    });
  // Total de quatro dígitos ou mais com fonte menor, sem virar ###
  ["AD31", "AX31", "J35", "T35", "AD35", "AN35", "AX35", "AN61", "AX61",
   "AP18", "AP19", "AP20", "J65", "T65", "AD65", "AN65", "AX65", "AD82",
   "AX82", "AP83"].forEach(function (referencia) {
    var celula = xmlDaPlanilha.match(new RegExp(
      '<c r="' + referencia + '"[^>]*>[\\s\\S]*?<v>([^<]*)</v>'));
    var digitos = celula ? celula[1].replace("-", "").length : 0;
    if (digitos >= 3) {
      aplicarEstiloAjustado(referencia, null, function (indiceOriginal) {
        return estiloDeTotalGrande(indiceOriginal,
          digitos >= 4 ? 8 : 11);
      });
    }
  });
  var xmlNovoDosEstilos = xmlDosEstilos.replace(parteDosEstilos[0],
    '<cellXfs count="' + estilos.length + '">' + estilos.join("") +
    "</cellXfs>");
  if (parteDasFontes) {
    xmlNovoDosEstilos = xmlNovoDosEstilos.replace(parteDasFontes[0],
      '<fonts count="' + fontes.length + '"' + parteDasFontes[2] + ">" +
      fontes.join("") + "</fonts>");
  }
  if (parteDosFormatos &&
      parteDosFormatos[2].indexOf('numFmtId="170"') < 0) {
    xmlNovoDosEstilos = xmlNovoDosEstilos.replace(parteDosFormatos[0],
      '<numFmts count="' + (Number(parteDosFormatos[1]) + 1) + '">' +
      parteDosFormatos[2] +
      '<numFmt numFmtId="170" formatCode="dd/mm/yyyy"/></numFmts>');
  }
  arquivoDeEstilos.dados = xmlNovoDosEstilos;
  // Cada atividade ocupa a largura inteira, de B até AY
  var faixas = [];
  for (var linhaDaFaixa = 87; linhaDaFaixa <= 112; linhaDaFaixa++) {
    faixas.push("B" + linhaDaFaixa + ":AY" + linhaDaFaixa);
  }
  faixas.push("B125:AY125", "V25:AC25", "V26:AC26", "AF36:AM36");
  var faixasNovas = faixas.filter(function (faixa) {
    return xmlDaPlanilha.indexOf('<mergeCell ref="' + faixa + '"/>') < 0;
  });
  if (!faixasNovas.length) return xmlDaPlanilha;
  var xmlDasFaixas = faixasNovas.map(function (faixa) {
    return '<mergeCell ref="' + faixa + '"/>';
  }).join("");
  var parteDasFaixas = xmlDaPlanilha.match(
    /<mergeCells count="(\d+)">([\s\S]*?)<\/mergeCells>/);
  if (parteDasFaixas) {
    return xmlDaPlanilha.replace(parteDasFaixas[0],
      '<mergeCells count="' +
      (Number(parteDasFaixas[1]) + faixasNovas.length) + '">' +
      parteDasFaixas[2] + xmlDasFaixas + "</mergeCells>");
  }
  return xmlDaPlanilha.replace("</sheetData>",
    '</sheetData><mergeCells count="' + faixasNovas.length + '">' +
    xmlDasFaixas + "</mergeCells>");
}

// Exporta a folha preenchida na planilha modelo, em Excel
async function exportarRdoPreenchidoParaExcel(
    folhaPreenchida, mensagemDeErro) {
  var folha = folhaPreenchida || lerFolhaDoRdoPreenchida();
  try {
    var arquivos = await abrirPlanilhaModeloDoRdo();
    arquivos = arquivos.filter(function (arquivo) {
      return arquivo.nome != "xl/calcChain.xml";
    });
    var planilha = arquivos.find(function (arquivo) {
      return arquivo.nome == "xl/worksheets/sheet1.xml";
    });
    var xmlDaPlanilha = new TextDecoder().decode(planilha.dados);
    var celulas = celulasDaPlanilhaDoRdoPreenchida(folha);
    Object.keys(celulas).forEach(function (referencia) {
      xmlDaPlanilha = escreverCelulaNaPlanilhaDoRdo(
        xmlDaPlanilha, referencia, celulas[referencia]);
    });
    xmlDaPlanilha = ajustarTextoDasAtividadesEObservacoesNaPlanilhaDoRdo(
      arquivos, xmlDaPlanilha);
    planilha.dados = xmlDaPlanilha;
    var livro = arquivos.find(function (arquivo) {
      return arquivo.nome == "xl/workbook.xml";
    });
    if (livro) {
      livro.dados = new TextDecoder().decode(livro.dados)
        .replace("<calcPr ", '<calcPr fullCalcOnLoad="1" ');
    }
    // Sem a relação do calcChain removido, para o Excel não
    // reparar o arquivo e jogar as fórmulas fora
    var relacoesDoLivro = arquivos.find(function (arquivo) {
      return arquivo.nome == "xl/_rels/workbook.xml.rels";
    });
    if (relacoesDoLivro) {
      relacoesDoLivro.dados = new TextDecoder()
        .decode(relacoesDoLivro.dados)
        .replace(/<Relationship[^>]*Target="calcChain\.xml"[^>]*\/>/, "");
    }
    var tipos = arquivos.find(function (arquivo) {
      return arquivo.nome == "[Content_Types].xml";
    });
    if (tipos) {
      tipos.dados = new TextDecoder().decode(tipos.dados).replace(
        /<Override PartName="\/xl\/calcChain\.xml"[^>]*\/>/, "");
    }
    var controleDoNumero = arquivos.find(function (arquivo) {
      return arquivo.nome == "xl/ctrlProps/ctrlProp1.xml";
    });
    if (controleDoNumero) {
      controleDoNumero.dados = new TextDecoder()
        .decode(controleDoNumero.dados)
        .replace(/val="\d*"/, 'val="' + (Number(folha.numeroDoRdo) || 0) + '"');
    }
    var fotosDeFora = fotosNaPlanilhaDoRdo(arquivos, folha);
    var ligacao = document.createElement("a");
    ligacao.href = URL.createObjectURL(fecharPlanilhaDoRdoEmZip(arquivos));
    ligacao.download = "rdo-" + folha.numeroDoRdo +
      (folha.data ? "-" + folha.data : "") + ".xlsx";
    ligacao.click();
    URL.revokeObjectURL(ligacao.href);
    if (fotosDeFora.length) {
      alert("Excel do RDO gerado, mas estas fotos ficaram de fora: " +
        fotosDeFora.join(", ") + ".");
    }
    return true;
  } catch (erro) {
    alert(mensagemDeErro ||
      "Não consegui gerar o Excel do RDO neste navegador.");
    return false;
  }
}

// Baixa a planilha em branco do RDO exatamente como foi enviada
function baixarPlanilhaEmBrancoDoRdoEmExcel() {
  var textoDecodificado = atob(planilhaEmBrancoDoRdoEmExcel);
  var partesDoArquivo = [];
  for (var posicao = 0; posicao < textoDecodificado.length; posicao += 8192) {
    var trecho = textoDecodificado.slice(posicao, posicao + 8192);
    var bytesDoTrecho = new Uint8Array(trecho.length);
    for (var indice = 0; indice < trecho.length; indice++) {
      bytesDoTrecho[indice] = trecho.charCodeAt(indice);
    }
    partesDoArquivo.push(bytesDoTrecho);
  }
  var arquivo = new Blob(partesDoArquivo, {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  });
  var ligacao = document.createElement("a");
  ligacao.href = URL.createObjectURL(arquivo);
  ligacao.download = "rdo.xlsx";
  ligacao.click();
  URL.revokeObjectURL(ligacao.href);
}

// Dashboard do RDO em PDF colorido
function gerarDashboardDoRdoEmPdf() {
  var relatorios = relatoriosDiariosDaObra();
  gerarDashboardDaAdministracaoEmPdf({
    titulo: "Dashboard do RDO", ehDinheiro: false,
    cartoes: [
      { rotulo: "RDOs registrados", valor: String(relatorios.length) },
      { rotulo: "Dias parados", valor: String(relatorios.filter(
          function (r) { return r.situacaoDoDia == "Parado"; }).length) },
      { rotulo: "Dias parciais", valor: String(relatorios.filter(
          function (r) { return r.situacaoDoDia == "Parcial"; }).length) },
      { rotulo: "Chuva total (mm)", valor: String(Math.round(
          relatorios.reduce(function (total, r) {
            return total + (Number(r.chuvaMm) || 0); }, 0) * 10) / 10) }
    ],
    paineis: [
      { titulo: "Atividades por equipe", cor: "#2f7df6",
        itens: somarAtividadesDoRdo("equipe", function () { return 1; }) },
      { titulo: "% de Avanço por serviço", cor: "#2f9e6e",
        itens: somarAtividadesDoRdo("servico", function (a) {
          return percentualDeAvancoDaAtividade(a);
        }).map(function (item) {
          return { nome: item.nome,
            valor: percentualDeAvancoArredondado(
              Math.min(item.valor, 100)) };
        }) }
    ],
    grafico: { titulo: "Avanço e chuva por período",
      dados: gruposPorPeriodoDaAdministracao(
        relatorios, "data", "periodoDoGraficoDoRdo", [
          { nome: "% de Avanço", cor: "#2f9e6e",
            valorDoRegistro: function (r) {
              return percentualDeAvancoTotalDoRdo(r);
            } },
          { nome: "Chuva (mm)", cor: "#2f7df6",
            valorDoRegistro: function (r) {
              return Number(r.chuvaMm) || 0; } }
        ]) },
    tituloDaTabela: "RDOs registrados",
    cabecalhosDaTabela: ["Nº", "Data", "Obra", "Equipe(s)", "Serviço(s)",
      "% de Avanço", "Efetivo", "Equipamentos", "Chuva (mm)"],
    linhasDaTabela: relatorios.map(function (r, posicao) {
      var atividades = atividadesDoRdo(r);
      function textos(campo) {
        return atividades.map(function (a) { return a[campo]; })
          .filter(Boolean).join("; ");
      }
      return "<tr><td>" + numeroDoRdoDoRegistro(r, posicao) + "</td><td>" +
        formatarData(r.data) + "</td><td>" + escaparTexto(r.obra || "") +
        "</td><td>" + escaparTexto(textos("equipe")) + "</td><td>" +
        escaparTexto(textos("servico")) + "</td><td>" +
        formatarPercentualDeAvanco(percentualDeAvancoTotalDoRdo(r)) +
        "</td><td>" + totalDoEfetivoDoRdo(r) + "</td><td>" +
        totalDaListaDoRdo(r.equipamentos) + "</td><td>" +
        (Number(r.chuvaMm) || 0) + "</td></tr>";
    })
  });
}

// ===== Controle Pluviométrico: saída automática dos RDOs =====

// Chuva somada por mês, com dias parados e parciais
function mesesDeChuvaDaObra() {
  var porMes = {};
  relatoriosDiariosDaObra().forEach(function (relatorio) {
    var mes = String(relatorio.data || "").slice(0, 7);
    if (!mes) return;
    if (!porMes[mes]) {
      porMes[mes] = { mes: mes, chuvaMm: 0, diasParados: 0,
        diasParciais: 0, diasTrabalhados: 0, registros: 0 };
    }
    porMes[mes].chuvaMm += Number(relatorio.chuvaMm) || 0;
    porMes[mes].registros += 1;
    if (relatorio.situacaoDoDia == "Parado") porMes[mes].diasParados += 1;
    else if (relatorio.situacaoDoDia == "Parcial") porMes[mes].diasParciais += 1;
    else porMes[mes].diasTrabalhados += 1;
  });
  return Object.keys(porMes).sort().map(function (mes) {
    var item = porMes[mes];
    item.chuvaMm = Math.round(item.chuvaMm * 10) / 10;
    item.nomeDoMes = new Date(mes + "-15T12:00:00").toLocaleDateString(
      "pt-BR", { month: "long", year: "numeric" });
    return item;
  });
}

// Colunas da tabela mensal de chuva
function colunasDaChuva() {
  return [
    { campo: "mes", nome: "Mês",
      valorDoFiltro: function (linha) { return linha.registro.nomeDoMes; },
      valorDaOrdenacao: function (linha) { return linha.registro.mes; } },
    colunaDeNumeroDaSeguranca("chuvaMm", "Chuva (mm)"),
    colunaDeNumeroDaSeguranca("diasParados", "Dias parados"),
    colunaDeNumeroDaSeguranca("diasParciais", "Dias parciais"),
    colunaDeNumeroDaSeguranca("diasTrabalhados", "Dias trabalhados"),
    colunaDeNumeroDaSeguranca("registros", "RDOs")
  ];
}

function trocarPeriodoDoGraficoDaChuva(periodo) {
  estado.periodoDoGraficoDaChuva = periodo;
  desenharTela();
}

// Tela da chuva: só mostra o que os RDOs somaram
function desenharTelaDoControlePluviometrico() {
  var meses = mesesDeChuvaDaObra();
  var mesAtual = meses.filter(function (item) {
    return item.mes == dataDeHoje().slice(0, 7);
  })[0] || { chuvaMm: 0, diasParados: 0, diasParciais: 0 };
  var grafico = gruposPorPeriodoDaAdministracao(
    relatoriosDiariosDaObra(), "data", "periodoDoGraficoDaChuva", [
      { nome: "Chuva (mm)", classeDaColuna: "coluna-de-transferencia",
        classeDaLegenda: "cor-transferencia", cor: "#2f7df6",
        valorDoRegistro: function (r) { return Number(r.chuvaMm) || 0; } },
      { nome: "Dias parados", classeDaColuna: "coluna-de-saida",
        classeDaLegenda: "cor-saida", cor: "#d9552c",
        valorDoRegistro: function (r) {
          return r.situacaoDoDia == "Parado" ? 1 : 0; } }
    ]);
  var linhas = meses.map(function (item, posicao) {
    return { registro: item, posicao: posicao };
  });
  return cabecalhoDaEngenharia("Controle Pluviométrico",
      "gerarDashboardDaChuvaEmPdf") +
    desenharResumoDaSeguranca([
      { rotulo: "Chuva no mês (mm)", valor: mesAtual.chuvaMm },
      { rotulo: "Dias parados no mês", valor: mesAtual.diasParados },
      { rotulo: "Dias parciais no mês", valor: mesAtual.diasParciais },
      { rotulo: "Chuva total (mm)", valor: Math.round(meses.reduce(
          function (total, item) { return total + item.chuvaMm; }, 0) * 10) / 10 }
    ]) + '<div class="grade-do-painel">' +
    cartaoDeBarrasDaAdministracao("Chuva por mês (mm)",
      meses.map(function (item) {
        return { nome: item.nomeDoMes, valor: item.chuvaMm };
      }), "barra-de-transferencia",
      "Nenhum RDO com chuva registrado ainda.", false) +
    cartaoDeBarrasDaAdministracao("Dias parados por mês",
      meses.map(function (item) {
        return { nome: item.nomeDoMes, valor: item.diasParados };
      }), "barra-de-saida", "Nenhum dia parado registrado.", false) +
    desenharGraficoPorPeriodoDaAdministracao("Chuva por período", grafico,
      "periodoDoGraficoDaChuva", "trocarPeriodoDoGraficoDaChuva", false) +
    "</div><p>Gerado sozinho da chuva e da situação do dia lançadas " +
    "nos RDOs. Para corrigir, edite o RDO daquele dia.</p>" +
    desenharTabelaDaSeguranca({
      titulo: "Chuva por mês", tabela: "chuvasObra", registros: meses,
      linhasBase: linhas, colunas: colunasDaChuva(),
      classeDeSelecao: "selecao-da-chuva",
      idDoBotaoGerar: "botao-gerar-da-chuva",
      aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDaChuva()",
      aoApagar: "alert('A chuva vem dos RDOs. Apague ou edite o RDO do dia.')",
      mensagemVazia: "Nenhum RDO registrado ainda.",
      celulas: function (item) {
        return "<td>" + escaparTexto(item.nomeDoMes) + "</td>" +
          '<td class="celula-de-quantidade">' + item.chuvaMm + "</td>" +
          '<td class="celula-de-quantidade">' + item.diasParados + "</td>" +
          '<td class="celula-de-quantidade">' + item.diasParciais + "</td>" +
          '<td class="celula-de-quantidade">' + item.diasTrabalhados + "</td>" +
          '<td class="celula-de-quantidade">' + item.registros + "</td>";
      }
    });
}

// Planilha em branco da chuva
function gerarPlanilhaEmBrancoDaChuva() {
  gerarPlanilhaEmBrancoDaSeguranca("Controle Pluviométrico",
    ["Data", "Chuva (mm)", "Situação do dia", "Observação"],
    [2, 2, 3, 6]);
}

// Dashboard da chuva em PDF colorido
function gerarDashboardDaChuvaEmPdf() {
  var meses = mesesDeChuvaDaObra();
  gerarDashboardDaAdministracaoEmPdf({
    titulo: "Dashboard do Controle Pluviométrico", ehDinheiro: false,
    cartoes: [
      { rotulo: "Chuva total (mm)", valor: String(Math.round(meses.reduce(
          function (total, item) { return total + item.chuvaMm; }, 0) * 10) / 10) },
      { rotulo: "Dias parados", valor: String(meses.reduce(
          function (total, item) { return total + item.diasParados; }, 0)) },
      { rotulo: "Dias parciais", valor: String(meses.reduce(
          function (total, item) { return total + item.diasParciais; }, 0)) },
      { rotulo: "Meses registrados", valor: String(meses.length) }
    ],
    paineis: [
      { titulo: "Chuva por mês (mm)", cor: "#2f7df6",
        itens: meses.map(function (item) {
          return { nome: item.nomeDoMes, valor: item.chuvaMm }; }) },
      { titulo: "Dias parados por mês", cor: "#d9552c",
        itens: meses.map(function (item) {
          return { nome: item.nomeDoMes, valor: item.diasParados }; }) }
    ],
    grafico: { titulo: "Chuva por período",
      dados: gruposPorPeriodoDaAdministracao(
        relatoriosDiariosDaObra(), "data", "periodoDoGraficoDaChuva", [
          { nome: "Chuva (mm)", cor: "#2f7df6",
            valorDoRegistro: function (r) {
              return Number(r.chuvaMm) || 0; } }
        ]) },
    tituloDaTabela: "Chuva por mês",
    cabecalhosDaTabela: ["Mês", "Chuva (mm)", "Dias parados",
      "Dias parciais", "Dias trabalhados"],
    linhasDaTabela: meses.map(function (item) {
      return "<tr><td>" + escaparTexto(item.nomeDoMes) + "</td><td>" +
        item.chuvaMm + "</td><td>" + item.diasParados + "</td><td>" +
        item.diasParciais + "</td><td>" + item.diasTrabalhados +
        "</td></tr>";
    })
  });
}

// ===== Fotos: galeria automática dos RDOs e do concreto =====

// Fotos dos RDOs e das concretagens, mais recentes primeiro
function fotosDaObra() {
  var fotos = [];
  relatoriosDiariosDaObra().forEach(function (relatorio, posicao) {
    fotosGuardadasDoRegistro(relatorio).forEach(
      function (foto, indiceDaFoto) {
        var nomeDaFoto = nomeDaFotoGuardada(relatorio, foto, indiceDaFoto,
          relatorio.servico || equipesDoRdo(relatorio)[0] ||
            "Foto do RDO");
        fotos.push({
          data: relatorio.data, equipe: equipesDoRdo(relatorio).join("; "),
          fonte: "rdo",
          posicaoDoRegistro: posicao, indiceDaFoto: indiceDaFoto,
          origem: "RDO", nome: nomeDaFoto, nomeDoArquivo: nomeDaFoto,
          foto: imagemDaFotoGuardada(foto)
        });
      });
  });
  carregarRegistrosDaAdministracao("concretagensRegistradas")
    .forEach(function (concretagem, posicao) {
      fotosGuardadasDoRegistro(concretagem).forEach(
        function (foto, indiceDaFoto) {
          var nomeDaFoto = nomeDaFotoGuardada(concretagem, foto,
            indiceDaFoto, concretagem.estrutura || concretagem.local ||
              "Foto da concretagem");
          fotos.push({
            data: concretagem.data, fonte: "concreto",
            posicaoDoRegistro: posicao, indiceDaFoto: indiceDaFoto,
            origem: "Concreto",
            equipe: concretagem.estrutura || concretagem.local,
            nome: nomeDaFoto, nomeDoArquivo: nomeDaFoto,
            foto: imagemDaFotoGuardada(foto)
          });
        });
    });
  return fotos.sort(function (a, b) {
    return String(b.data || "").localeCompare(String(a.data || ""));
  });
}

// Fotos marcadas no álbum, pela fonte e posição do registro
var fotosSelecionadas = {};

// Chave única da foto, para guardar a seleção
function chaveDaFoto(foto) {
  return foto.fonte + ":" + foto.posicaoDoRegistro + ":" +
    (foto.indiceDaFoto || 0);
}

// Quantas fotos estão selecionadas agora
function totalDeFotosSelecionadas() {
  return Object.keys(fotosSelecionadas).length;
}

// Marca ou desmarca uma foto, entrando no modo de seleção
function alternarSelecaoDaFoto(posicao, evento) {
  if (evento) evento.stopPropagation();
  var foto = fotosDaObra()[posicao];
  if (!foto) return;
  var chave = chaveDaFoto(foto);
  if (fotosSelecionadas[chave]) delete fotosSelecionadas[chave];
  else fotosSelecionadas[chave] = true;
  desenharTela();
}

// Clique na foto: seleciona no modo de seleção, senão abre grande
function clicarNaFoto(posicao) {
  if (Date.now() - fotoSeguradaEm < 400) return;
  if (totalDeFotosSelecionadas()) alternarSelecaoDaFoto(posicao);
  else abrirFotoGrande(posicao);
}

// Segurar a foto entra no modo de seleção, como no celular
var temporizadorDaFotoSegurada = null;
var fotoSeguradaEm = 0;
function comecarSegurarFoto(posicao, evento) {
  if (evento && evento.target.closest("button")) return;
  cancelarSegurarFoto();
  temporizadorDaFotoSegurada = setTimeout(function () {
    fotoSeguradaEm = Date.now();
    alternarSelecaoDaFoto(posicao);
  }, 500);
}
function cancelarSegurarFoto() {
  if (temporizadorDaFotoSegurada) {
    clearTimeout(temporizadorDaFotoSegurada);
    temporizadorDaFotoSegurada = null;
  }
}

// Fotos do dia aberto no álbum, para selecionar o dia inteiro
function fotosDoDiaAberto(fotos) {
  return fotos.filter(function (foto) {
    var partes = partesDaDataDaFoto(foto);
    return partes.ano == estado.anoDaPastaDasFotos &&
      partes.mes == estado.mesDaPastaDasFotos &&
      partes.dia == estado.diaDaPastaDasFotos;
  });
}

// Seleciona todas as fotos do dia aberto de uma vez
function selecionarDiaInteiroDasFotos() {
  fotosDoDiaAberto(fotosDaObra()).forEach(function (foto) {
    fotosSelecionadas[chaveDaFoto(foto)] = true;
  });
  desenharTela();
}

// Sai do modo de seleção sem apagar nada
function limparSelecaoDasFotos() {
  fotosSelecionadas = {};
  desenharTela();
}

// Apaga só a foto dos registros, sem apagar RDO nem concretagem
function apagarFotosSelecionadas() {
  var total = totalDeFotosSelecionadas();
  if (!total) return;
  if (!confirm(total == 1 ? "Apagar a foto selecionada?"
    : "Apagar as " + total + " fotos selecionadas?")) return;
  var chaves = { rdo: "relatoriosDiariosDaObra",
    concreto: "concretagensRegistradas" };
  Object.keys(chaves).forEach(function (fonte) {
    var registros = carregarRegistrosDaAdministracao(chaves[fonte]);
    var mudou = false;
    registros.forEach(function (registro, posicao) {
      var fotosGuardadas = fotosGuardadasDoRegistro(registro);
      var posicoesRestantes = fotosGuardadas.map(
        function (foto, indiceDaFoto) { return indiceDaFoto; })
        .filter(function (indiceDaFoto) {
          return !fotosSelecionadas[
            fonte + ":" + posicao + ":" + indiceDaFoto];
        });
      if (posicoesRestantes.length != fotosGuardadas.length) {
        var restantes = posicoesRestantes.map(function (indiceDaFoto) {
          return fotosGuardadas[indiceDaFoto];
        });
        registro.fotos = restantes.map(imagemDaFotoGuardada);
        if (Array.isArray(registro.nomesDasFotos) ||
            restantes.some(function (foto) {
              return foto && typeof foto == "object" && foto.nomeDoArquivo;
            })) {
          registro.nomesDasFotos = posicoesRestantes.map(
            function (indiceDaFoto) {
              return nomeDaFotoGuardada(registro,
                fotosGuardadas[indiceDaFoto], indiceDaFoto, "");
            });
        }
        registro.foto = registro.fotos[0] || "";
        registro.nomeDaFoto = Array.isArray(registro.nomesDasFotos)
          ? registro.nomesDasFotos[0] || "" : registro.nomeDaFoto || "";
        mudou = true;
      }
    });
    if (mudou) salvarRegistrosDaAdministracao(chaves[fonte], registros);
  });
  fotosSelecionadas = {};
  desenharTela();
}

// Nome para baixar: o da galeria, com extensão da imagem guardada
function nomeDoArquivoParaBaixarFoto(foto) {
  var nome = String(foto.nomeDoArquivo || foto.nome || "foto").trim()
    .replace(/[\\/:*?"<>|]/g, "-")
    .replace(/\.(jpe?g|png|webp|gif|bmp|tiff?|heic|heif|avif)$/i, "")
    .replace(/[. ]+$/, "");
  return (nome || "foto") + ".jpg";
}

// Baixa a foto com o nome que ela já tinha na galeria
function baixarFoto(posicao, evento) {
  if (evento) evento.stopPropagation();
  var foto = fotosDaObra()[posicao];
  if (!foto) return;
  var nomeDoArquivo = nomeDoArquivoParaBaixarFoto(foto);
  var ligacao = document.createElement("a");
  ligacao.href = foto.foto;
  ligacao.download = nomeDoArquivo;
  ligacao.click();
}

// Barra do modo de seleção, com contador e ações
function barraDaSelecaoDasFotos() {
  var total = totalDeFotosSelecionadas();
  return '<div class="barra-da-selecao-das-fotos">' +
    (total ? "<strong>" + total +
      (total == 1 ? " foto selecionada" : " fotos selecionadas") +
      "</strong>" : "<span>Segure ou marque uma foto para selecionar</span>") +
    '<button onclick="selecionarDiaInteiroDasFotos()">' +
    "Selecionar o dia inteiro</button>" +
    (total ? '<button class="botao-apagar-fotos" ' +
      'onclick="apagarFotosSelecionadas()">Apagar selecionadas</button>' +
      '<button onclick="limparSelecaoDasFotos()">Cancelar</button>' : "") +
    "</div>";
}

// Colunas da lista de fotos para exportar
function colunasDasFotos() {
  return [
    colunaDeDataDaSeguranca("data", "Data"),
    colunaDeTextoDaSeguranca("equipe", "Equipe / Estrutura"),
    colunaDeTextoDaSeguranca("origem", "Origem")
  ];
}

// Ano, mês e dia da foto, para montar as pastas do álbum
function partesDaDataDaFoto(foto) {
  var data = String(foto.data || "");
  if (!/^\d{4}-\d{2}-\d{2}/.test(data)) {
    return { ano: "sem-data", mes: "sem-data", dia: "sem-data" };
  }
  return { ano: data.slice(0, 4), mes: data.slice(5, 7) + "-" + data.slice(0, 4),
    dia: data.slice(8, 10) + "-" + data.slice(5, 7) + "-" + data.slice(0, 4) };
}

// Pastas de um nível do álbum, com capa e contagem de fotos
function pastasDasFotos(fotos, nivel) {
  var pastas = {};
  fotos.forEach(function (foto) {
    var nome = partesDaDataDaFoto(foto)[nivel];
    if (!pastas[nome]) pastas[nome] = { nome: nome, fotos: [] };
    pastas[nome].fotos.push(foto);
  });
  return Object.keys(pastas).sort().reverse().map(function (nome) {
    return pastas[nome];
  });
}

// Abre uma pasta do álbum ou volta pelo caminho do topo
function abrirPastaDasFotos(nivel, nome) {
  fotosSelecionadas = {};
  if (nivel == "raiz") {
    estado.anoDaPastaDasFotos = "";
    estado.mesDaPastaDasFotos = "";
    estado.diaDaPastaDasFotos = "";
  } else if (nivel == "ano") {
    estado.anoDaPastaDasFotos = nome;
    estado.mesDaPastaDasFotos = "";
    estado.diaDaPastaDasFotos = "";
  } else if (nivel == "mes") {
    estado.mesDaPastaDasFotos = nome;
    estado.diaDaPastaDasFotos = "";
  } else {
    estado.diaDaPastaDasFotos = nome;
  }
  desenharTela();
}

// Caminho clicável do álbum: fotos > ano > mês > dia
function caminhoDasPastasDasFotos() {
  var partes = ['<button onclick="abrirPastaDasFotos(\'raiz\')">fotos</button>'];
  if (estado.anoDaPastaDasFotos) partes.push(
    '<button onclick="abrirPastaDasFotos(\'ano\', \'' +
    estado.anoDaPastaDasFotos + '\')">' +
    escaparTexto(estado.anoDaPastaDasFotos == "sem-data" ? "Sem data"
      : estado.anoDaPastaDasFotos) + "</button>");
  if (estado.mesDaPastaDasFotos) partes.push(
    '<button onclick="abrirPastaDasFotos(\'mes\', \'' +
    estado.mesDaPastaDasFotos + '\')">' +
    escaparTexto(estado.mesDaPastaDasFotos == "sem-data" ? "Sem data"
      : estado.mesDaPastaDasFotos) + "</button>");
  if (estado.diaDaPastaDasFotos) partes.push("<strong>" +
    escaparTexto(estado.diaDaPastaDasFotos == "sem-data" ? "Sem data"
      : estado.diaDaPastaDasFotos) + "</strong>");
  return '<nav class="caminho-das-pastas">' + partes.join("<span>›</span>") +
    "</nav>";
}

// Cartão de pasta com capa, nome e contagem de fotos
function cartaoDaPastaDasFotos(pasta, nivel) {
  var capa = pasta.fotos[0];
  var total = pasta.fotos.length;
  return '<button class="pasta-de-fotos" onclick="abrirPastaDasFotos(\'' +
    nivel + "\', \'" + pasta.nome + '\')">' +
    (capa ? '<img src="' + capa.foto + '" alt="">' : "") +
    '<span class="icone-da-pasta">🗀</span>' +
    "<strong>" + escaparTexto(pasta.nome == "sem-data" ? "Sem data"
      : pasta.nome) + "</strong><small>" + total +
    (total == 1 ? " foto" : " fotos") + "</small></button>";
}

// Álbum em pastas: anos, meses, dias e as fotos do dia
function desenharAlbumDeFotos(fotos) {
  // Pasta que não existe mais volta para o nível anterior válido
  var doAno = fotos.filter(function (foto) {
    return !estado.anoDaPastaDasFotos ||
      partesDaDataDaFoto(foto).ano == estado.anoDaPastaDasFotos;
  });
  if (estado.anoDaPastaDasFotos && !doAno.length) {
    estado.anoDaPastaDasFotos = "";
    estado.mesDaPastaDasFotos = "";
    estado.diaDaPastaDasFotos = "";
    doAno = fotos;
  }
  var doMes = doAno.filter(function (foto) {
    return !estado.mesDaPastaDasFotos ||
      partesDaDataDaFoto(foto).mes == estado.mesDaPastaDasFotos;
  });
  if (estado.mesDaPastaDasFotos && !doMes.length) {
    estado.mesDaPastaDasFotos = "";
    estado.diaDaPastaDasFotos = "";
    doMes = doAno;
  }
  var doDia = doMes.filter(function (foto) {
    return !estado.diaDaPastaDasFotos ||
      partesDaDataDaFoto(foto).dia == estado.diaDaPastaDasFotos;
  });
  if (estado.diaDaPastaDasFotos && !doDia.length) {
    estado.diaDaPastaDasFotos = "";
    doDia = doMes;
  }
  var conteudo = "";
  if (!estado.anoDaPastaDasFotos) {
    conteudo = '<div class="pastas-de-fotos">' +
      pastasDasFotos(fotos, "ano").map(function (pasta) {
        return cartaoDaPastaDasFotos(pasta, "ano");
      }).join("") + "</div>";
  } else if (!estado.mesDaPastaDasFotos) {
    conteudo = '<div class="pastas-de-fotos">' +
      pastasDasFotos(doAno, "mes").map(function (pasta) {
        return cartaoDaPastaDasFotos(pasta, "mes");
      }).join("") + "</div>";
  } else if (!estado.diaDaPastaDasFotos) {
    conteudo = '<div class="pastas-de-fotos">' +
      pastasDasFotos(doMes, "dia").map(function (pasta) {
        return cartaoDaPastaDasFotos(pasta, "dia");
      }).join("") + "</div>";
  } else {
    conteudo = barraDaSelecaoDasFotos() +
      '<div class="galeria-de-fotos">' + doDia.map(function (foto) {
        var posicao = fotos.indexOf(foto);
        var selecionada = fotosSelecionadas[chaveDaFoto(foto)];
        return '<figure class="foto-da-galeria' +
          (selecionada ? " foto-selecionada" : "") +
          '" onclick="clicarNaFoto(' + posicao + ')"' +
          ' onpointerdown="comecarSegurarFoto(' + posicao + ', event)"' +
          ' onpointerup="cancelarSegurarFoto()"' +
          ' onpointerleave="cancelarSegurarFoto()"' +
          ' oncontextmenu="event.preventDefault();' +
          ' alternarSelecaoDaFoto(' + posicao + ', event)">' +
          '<button class="botao-selecionar-foto" title="Selecionar foto"' +
          ' onclick="alternarSelecaoDaFoto(' + posicao + ', event)">' +
          (selecionada ? "✓" : "") + "</button>" +
          '<button class="botao-baixar-foto" title="Baixar foto"' +
          ' onclick="baixarFoto(' + posicao + ', event)">⬇</button>' +
          '<img src="' + foto.foto + '" alt="' +
          escaparTexto(foto.nome) + '"><figcaption>' +
          "<strong>" + escaparTexto(foto.nome) + "</strong>" +
          "<span>" + escaparTexto(foto.origem) +
          (foto.equipe ? " · " + escaparTexto(foto.equipe) : "") + " · " +
          formatarData(foto.data) + "</span></figcaption></figure>";
      }).join("") + "</div>";
  }
  return caminhoDasPastasDasFotos() + conteudo;
}

// Tela de fotos em pastas por ano, mês e dia
function desenharTelaDeFotos() {
  var fotos = fotosDaObra();
  var porEquipe = somarRegistrosDaAdministracao(fotos, "equipe",
    function () { return 1; });
  var grafico = gruposPorPeriodoDaAdministracao(
    fotos, "data", "periodoDoGraficoDasFotos", [
      { nome: "Fotos de RDO", classeDaColuna: "coluna-de-entrada",
        classeDaLegenda: "cor-entrada", cor: "#2f9e6e",
        valorDoRegistro: function (foto) {
          return foto.origem.indexOf("RDO") == 0 ? 1 : 0; } },
      { nome: "Fotos de concreto", classeDaColuna: "coluna-de-transferencia",
        classeDaLegenda: "cor-transferencia", cor: "#2f7df6",
        valorDoRegistro: function (foto) {
          return foto.origem.indexOf("Concreto") == 0 ? 1 : 0; } }
    ]);
  return cabecalhoDaEngenharia("Fotos", "gerarDashboardDasFotosEmPdf") +
    desenharResumoDaSeguranca([
      { rotulo: "Fotos na galeria", valor: fotos.length },
      { rotulo: "Fotos de RDO", valor: fotos.filter(function (foto) {
          return foto.origem.indexOf("RDO") == 0; }).length },
      { rotulo: "Fotos de concreto", valor: fotos.filter(function (foto) {
          return foto.origem.indexOf("Concreto") == 0; }).length },
      { rotulo: "Equipes com foto", valor: porEquipe.length }
    ]) + '<div class="grade-do-painel">' +
    cartaoDeBarrasDaAdministracao("Fotos por equipe", porEquipe,
      "barra-de-transferencia", "Nenhuma foto registrada ainda.", false) +
    desenharGraficoPorPeriodoDaAdministracao("Fotos por período", grafico,
      "periodoDoGraficoDasFotos", "trocarPeriodoDoGraficoDasFotos", false) +
    "</div><p>Álbum gerado sozinho das fotos dos RDOs e das " +
    "concretagens, organizado em pastas por ano, mês e dia.</p>" +
    (fotos.length ? desenharAlbumDeFotos(fotos)
      : '<div class="album-vazio"><div class="icone-do-album-vazio">▩</div>' +
        "<strong>Álbum vazio por enquanto</strong>" +
        "<span>As fotos anexadas no RDO e na concretagem aparecem aqui " +
        "sozinhas, em pastas por ano, mês e dia.</span></div>");
}

// Troca o período do gráfico de fotos e redesenha a tela
function trocarPeriodoDoGraficoDasFotos(periodo) {
  estado.periodoDoGraficoDasFotos = periodo;
  desenharTela();
}

// Posição da foto aberta no visualizador do álbum
var posicaoDaFotoAberta = 0;

// Abre a foto grande por cima da tela, como num álbum
function abrirFotoGrande(posicao) {
  posicaoDaFotoAberta = posicao;
  desenharFotoGrande();
}

// Desenha o visualizador com a foto da posição atual
function desenharFotoGrande() {
  var fotos = fotosDaObra();
  var foto = fotos[posicaoDaFotoAberta];
  if (!foto) return;
  fecharFotoGrande();
  var visualizador = document.createElement("div");
  visualizador.id = "visualizador-de-foto";
  visualizador.className = "visualizador-de-foto";
  visualizador.innerHTML =
    '<button class="fechar-foto-grande" onclick="fecharFotoGrande()">×</button>' +
    '<button class="baixar-foto-grande" title="Baixar foto"' +
    ' onclick="baixarFoto(posicaoDaFotoAberta, event)">⬇</button>' +
    '<button class="foto-anterior" onclick="passarFotoGrande(-1)">‹</button>' +
    '<figure><img src="' + foto.foto + '" alt="' +
    escaparTexto(foto.nome) + '"><figcaption><strong>' +
    escaparTexto(foto.nome) + "</strong><span>" +
    escaparTexto(foto.origem) +
    (foto.equipe ? " · " + escaparTexto(foto.equipe) : "") + " · " +
    formatarData(foto.data) +
    " · " + (posicaoDaFotoAberta + 1) + " de " + fotos.length +
    "</span></figcaption></figure>" +
    '<button class="proxima-foto" onclick="passarFotoGrande(1)">›</button>';
  visualizador.onclick = function (evento) {
    if (evento.target == visualizador) fecharFotoGrande();
  };
  document.body.appendChild(visualizador);
}

// Passa para a foto anterior ou próxima, voltando ao começo no fim
function passarFotoGrande(passo) {
  var total = fotosDaObra().length;
  if (!total) return;
  posicaoDaFotoAberta = (posicaoDaFotoAberta + passo + total) % total;
  desenharFotoGrande();
}

// Fecha o visualizador da foto grande
function fecharFotoGrande() {
  var visualizador = document.getElementById("visualizador-de-foto");
  if (visualizador) visualizador.remove();
}

// Dashboard das fotos em PDF colorido, com as imagens
function gerarDashboardDasFotosEmPdf() {
  var fotos = fotosDaObra();
  var imagens = fotos.map(function (foto) {
    return '<figure style="display:inline-block;width:46%;margin:1%;' +
      'vertical-align:top"><img src="' + foto.foto +
      '" style="width:100%;border-radius:8px"><figcaption>' +
      escaparTexto(foto.nome) + " · " + escaparTexto(foto.origem) +
      (foto.equipe ? " · " + escaparTexto(foto.equipe) : "") +
      " · " + formatarData(foto.data) +
      "</figcaption></figure>";
  }).join("");
  gerarDashboardDaAdministracaoEmPdf({
    titulo: "Dashboard de Fotos", ehDinheiro: false,
    cartoes: [
      { rotulo: "Fotos na galeria", valor: String(fotos.length) },
      { rotulo: "Fotos de RDO", valor: String(fotos.filter(function (foto) {
          return foto.origem.indexOf("RDO") == 0; }).length) },
      { rotulo: "Fotos de concreto", valor: String(fotos.filter(
          function (foto) {
            return foto.origem.indexOf("Concreto") == 0; }).length) },
      { rotulo: "Equipes com foto", valor: String(
          somarRegistrosDaAdministracao(fotos, "equipe",
            function () { return 1; }).length) }
    ],
    paineis: [
      { titulo: "Fotos por equipe", cor: "#2f7df6",
        itens: somarRegistrosDaAdministracao(fotos, "equipe",
          function () { return 1; }) }
    ],
    grafico: { titulo: "Fotos por período",
      dados: gruposPorPeriodoDaAdministracao(
        fotos, "data", "periodoDoGraficoDasFotos", [
          { nome: "Fotos de RDO", cor: "#2f9e6e",
            valorDoRegistro: function (foto) {
              return foto.origem.indexOf("RDO") == 0 ? 1 : 0; } },
          { nome: "Fotos de concreto", cor: "#2f7df6",
            valorDoRegistro: function (foto) {
              return foto.origem.indexOf("Concreto") == 0 ? 1 : 0; } }
        ]) },
    conteudoFinal: "<h2>Galeria</h2>" + (imagens ||
      "<p>Nenhuma foto registrada ainda.</p>")
  });
}


// ===== Solicitações de compra (guardado, fora da Engenharia) =====

// Status da planilha de controle de suprimentos
function statusDasSolicitacoesDeCompra() {
  return ["Não enviada", "Enviada", "Aprovada", "Entregue", "Cancelada"];
}

// Descrições da aba de dados da planilha de suprimentos
function descricoesPadraoDasSolicitacoes() {
  return ["Materiais de aplicação", "Serviços de terceiros", "Acabamento",
    "Ferramental de canteiro", "Materiais de canteiro", "Aço",
    "Materiais hidráulicos", "Urbanização", "Aquisição",
    "Iluminação e elétrica", "Material escritório e limpeza", "Locação",
    "Manutenção", "Manutenção de canteiro", "Ferramental", "Madeira",
    "Agregados", "Aterramento", "EPI e EPC", "Móveis e utensílios",
    "Mobília", "Cercamento"];
}

// Dias de atraso: só conta se não foi entregue nem cancelada
function diasDeAtrasoDaSolicitacao(solicitacao) {
  if (solicitacao.status == "Entregue" ||
      solicitacao.status == "Cancelada") return 0;
  if (!solicitacao.dataNecessidade ||
      solicitacao.dataNecessidade >= dataDeHoje()) return 0;
  return diasEntreDatasDaEngenharia(solicitacao.dataNecessidade, dataDeHoje());
}

// Valor total solicitado, quantidade vezes valor unitário
function valorDaSolicitacao(solicitacao) {
  return (Number(solicitacao.quantidade) || 0) *
    (Number(solicitacao.valorUnitario) || 0);
}

// Colunas da tabela de solicitações de compra
function colunasDasSolicitacoesDeCompra() {
  return [
    colunaDeTextoDaSeguranca("numeroDaSolicitacao", "SC - Excel"),
    colunaDeTextoDaSeguranca("numeroNoSistema", "SC - Sankhya"),
    colunaDeDataDaSeguranca("data", "Data SC"),
    colunaDeDataDaSeguranca("dataNecessidade", "Data / Necessidade"),
    colunaDeTextoDaSeguranca("descricao", "Descrição"),
    colunaDeTextoDaSeguranca("material", "Material / Item"),
    colunaDeNumeroDaSeguranca("quantidade", "Quantidade"),
    colunaDeTextoDaSeguranca("unidade", "Unidade"),
    colunaDeTextoDaSeguranca("codigo", "Código"),
    colunaDeTextoDaSeguranca("tipoDoMaterial", "Tipo"),
    colunaDeDinheiroDaAdministracao("valorUnitario", "Valor unitário"),
    colunaDeDinheiroDaAdministracao("valorTotalCalculado", "Valor total",
      valorDaSolicitacao),
    colunaDeTextoDaSeguranca("local", "Local / Obra"),
    colunaDeTextoDaSeguranca("status", "Status"),
    { campo: "atrasoCalculado", nome: "Dias de atraso",
      valorDoFiltro: function (linha) {
        return String(diasDeAtrasoDaSolicitacao(linha.registro));
      },
      valorDaOrdenacao: function (linha) {
        return diasDeAtrasoDaSolicitacao(linha.registro);
      } },
    colunaDeDataDaSeguranca("dataEntrega", "Data da entrega"),
    colunaDeTextoDaSeguranca("responsavel", "Solicitante"),
    colunaDeTextoDaSeguranca("observacao", "Observação")
  ];
}

// Painel das solicitações: cartões e gráficos de status e atraso
function desenharPainelDasSolicitacoes() {
  var solicitacoes = carregarRegistrosDaAdministracao("solicitacoesDeCompra");
  var abertas = solicitacoes.filter(function (solicitacao) {
    return solicitacao.status != "Entregue" &&
      solicitacao.status != "Cancelada";
  });
  var atrasadas = solicitacoes.filter(function (solicitacao) {
    return diasDeAtrasoDaSolicitacao(solicitacao) > 0;
  });
  var porStatus = statusDasSolicitacoesDeCompra().map(function (status) {
    return { nome: status, valor: solicitacoes.filter(function (solicitacao) {
      return solicitacao.status == status;
    }).length };
  }).filter(function (item) { return item.valor > 0; });
  var porDescricao = somarRegistrosDaAdministracao(solicitacoes, "descricao",
    function () { return 1; });
  var grafico = gruposPorPeriodoDaAdministracao(
    solicitacoes, "data", "periodoDoGraficoDasSolicitacoes", [
      { nome: "Solicitadas", classeDaColuna: "coluna-de-transferencia",
        classeDaLegenda: "cor-transferencia", cor: "#2f7df6",
        valorDoRegistro: function () { return 1; } },
      { nome: "Entregues", classeDaColuna: "coluna-de-entrada",
        classeDaLegenda: "cor-entrada", cor: "#2f9e6e",
        valorDoRegistro: function (solicitacao) {
          return solicitacao.status == "Entregue" ? 1 : 0;
        } }
    ]);
  return desenharResumoDaSeguranca([
      { rotulo: "Solicitações abertas", valor: abertas.length },
      { rotulo: "Atrasadas", valor: atrasadas.length },
      { rotulo: "Entregues", valor: solicitacoes.filter(
          function (solicitacao) {
            return solicitacao.status == "Entregue";
          }).length },
      { rotulo: "Valor solicitado", valor: formatarDinheiro(
          solicitacoes.reduce(function (total, solicitacao) {
            return total + valorDaSolicitacao(solicitacao);
          }, 0)) }
    ]) +
    '<div class="grade-do-painel">' +
    cartaoDeBarrasDaAdministracao("Solicitações por status", porStatus,
      "barra-de-transferencia", "Nenhuma solicitação registrada ainda.", false) +
    cartaoDeBarrasDaAdministracao("Solicitações por descrição", porDescricao,
      "barra-de-entrada", "Nenhuma solicitação registrada ainda.", false) +
    desenharGraficoPorPeriodoDaAdministracao(
      "Solicitações por período", grafico,
      "periodoDoGraficoDasSolicitacoes",
      "trocarPeriodoDoGraficoDasSolicitacoes", false) + "</div>";
}

function trocarPeriodoDoGraficoDasSolicitacoes(periodo) {
  estado.periodoDoGraficoDasSolicitacoes = periodo;
  desenharTela();
}

// Tela das solicitações de compra
function desenharTelaDeSolicitacoesDeCompra() {
  var opcoesDeUnidade = carregarUnidades().map(function (unidade) {
    return "<option>" + escaparTexto(unidade) + "</option>";
  }).join("");
  var opcoesDeTipo = carregarTipos().map(function (tipo) {
    return "<option>" + escaparTexto(tipo) + "</option>";
  }).join("");
  return cabecalhoDaEngenharia("Solicitações de compra",
      "gerarDashboardDasSolicitacoesEmPdf", true) +
    desenharPainelDasSolicitacoes() +
    '<div class="formulario-de-entrada formulario-da-seguranca">' +
    campoComSugestoesDaAdministracao("campo-descricao",
      "campo-material-da-solicitacao", "Material / Item solicitado",
      "Ex.: Cabo flexível 2,5mm", "materiaisDasSolicitacoes") +
    '<button class="botao-registrar" onclick="registrarSolicitacaoDeCompra()">Registrar solicitação</button>' +
    '<label class="campo-de-dois">SC - Excel<input id="campo-numero-da-solicitacao" placeholder="Automático se deixar vazio"></label>' +
    '<label class="campo-de-dois">SC - Sankhya<input id="campo-numero-no-sistema" placeholder="Número no sistema"></label>' +
    '<label class="campo-de-dois">Data SC<input id="campo-data-da-solicitacao" type="date" value="' + dataDeHoje() + '"></label>' +
    '<label class="campo-de-dois">Data / Necessidade<input id="campo-necessidade-da-solicitacao" type="date" value="' + dataDeHoje() + '"></label>' +
    campoComSugestoesDaAdministracao("campo-de-dois",
      "campo-descricao-da-solicitacao", "Descrição",
      "Ex.: Materiais de aplicação", "descricoesDasSolicitacoes", "", "", true) +
    campoDeSelecaoDaEngenharia("campo-de-dois", "campo-status-da-solicitacao",
      "Status", statusDasSolicitacoesDeCompra(), "Enviada") +
    '<label class="campo-de-dois">Quantidade<input id="campo-quantidade-da-solicitacao" type="number" min="0" step="any" value="1"></label>' +
    '<label class="campo-de-dois">Unidade<select id="campo-unidade-da-solicitacao">' + opcoesDeUnidade + "</select></label>" +
    '<label class="campo-de-dois">Código<input id="campo-codigo-da-solicitacao" placeholder="Código do material"></label>' +
    '<label class="campo-de-dois">Tipo<select id="campo-tipo-da-solicitacao">' + opcoesDeTipo + "</select></label>" +
    '<label class="campo-de-dois">Valor unitário (' + simboloDaMoeda() + ')<input id="campo-valor-da-solicitacao" type="number" min="0" step="any" value="0"></label>' +
    '<label class="campo-de-dois">Data da entrega<input id="campo-entrega-da-solicitacao" type="date"></label>' +
    campoDaObra("campo-local-da-solicitacao", "Local / Obra",
      "Obra que pediu", "campo-de-tres") +
    campoComSugestoesDaAdministracao("campo-de-tres",
      "campo-responsavel-da-solicitacao", "Solicitante",
      "Quem solicitou", "responsaveisDaEngenharia") +
    '<label class="campo-inteiro">Observação<input id="campo-observacao-da-solicitacao" placeholder="Observação da solicitação"></label>' +
    "</div>" +
    "<p>Quando o status vira Entregue, o material entra no estoque do " +
    "almoxarifado uma vez só; voltar o status ou apagar a solicitação " +
    "desfaz a entrada.</p>" +
    desenharTabelaDasSolicitacoes();
}

// Próximo número da SC no Excel, como na planilha
function proximoNumeroDaSolicitacao(solicitacoes) {
  return solicitacoes.reduce(function (maior, solicitacao) {
    return Math.max(maior, parseInt(solicitacao.numeroDaSolicitacao) || 0);
  }, 0) + 1;
}

// Registra a solicitação e já acerta o estoque se estiver entregue
function registrarSolicitacaoDeCompra() {
  var descricao = textoDoCampoDaSeguranca("campo-descricao-da-solicitacao");
  var material = textoDoCampoDaSeguranca("campo-material-da-solicitacao");
  if (!descricao && !material) {
    alert("Informe a descrição ou o material solicitado.");
    return;
  }
  var solicitacoes = carregarRegistrosDaAdministracao("solicitacoesDeCompra");
  var status = textoDoCampoDaSeguranca("campo-status-da-solicitacao");
  var solicitacao = {
    identificadorDaSolicitacao: novoIdentificadorDoLancamento(),
    numeroDaSolicitacao: textoDoCampoDaSeguranca(
      "campo-numero-da-solicitacao") ||
      String(proximoNumeroDaSolicitacao(solicitacoes)),
    numeroNoSistema: textoDoCampoDaSeguranca("campo-numero-no-sistema"),
    data: textoDoCampoDaSeguranca("campo-data-da-solicitacao") || dataDeHoje(),
    dataNecessidade:
      textoDoCampoDaSeguranca("campo-necessidade-da-solicitacao"),
    descricao: descricao, material: material,
    quantidade: numeroDoCampoDaAdministracao(
      "campo-quantidade-da-solicitacao"),
    unidade: textoDoCampoDaSeguranca("campo-unidade-da-solicitacao"),
    codigo: textoDoCampoDaSeguranca("campo-codigo-da-solicitacao"),
    tipoDoMaterial: textoDoCampoDaSeguranca("campo-tipo-da-solicitacao"),
    valorUnitario: numeroDoCampoDaAdministracao("campo-valor-da-solicitacao"),
    local: textoDoCampoDaSeguranca("campo-local-da-solicitacao"),
    status: status,
    dataEntrega: textoDoCampoDaSeguranca("campo-entrega-da-solicitacao") ||
      (status == "Entregue" ? dataDeHoje() : ""),
    responsavel: textoDoCampoDaSeguranca("campo-responsavel-da-solicitacao"),
    observacao: textoDoCampoDaSeguranca("campo-observacao-da-solicitacao"),
    entradaNoEstoque: null,
    dataEHora: new Date().toISOString()
  };
  sincronizarSolicitacaoComEstoque(solicitacao);
  solicitacoes.push(solicitacao);
  salvarRegistrosDaAdministracao("solicitacoesDeCompra", solicitacoes);
  desenharTela();
}

// Item do estoque que corresponde ao material da solicitação
function itemDaSolicitacao(itens, dadosDaEntrada) {
  if (dadosDaEntrada.codigo) {
    var peloCodigo = itens.filter(function (item) {
      return String(item.codigo || "") == String(dadosDaEntrada.codigo);
    })[0];
    if (peloCodigo) return peloCodigo;
  }
  return itens.filter(function (item) {
    return String(item.descricao || "").toLowerCase() ==
      String(dadosDaEntrada.descricao || "").toLowerCase();
  })[0];
}

// Desfaz a entrada que a solicitação tinha lançado no estoque
function desfazerEntradaDaSolicitacao(solicitacao) {
  var entrada = solicitacao.entradaNoEstoque;
  if (!entrada) return;
  var itens = carregarItens();
  var item = itemDaSolicitacao(itens, entrada);
  if (item) {
    item.entrada = Math.max((Number(item.entrada) || 0) -
      (Number(entrada.quantidade) || 0), 0);
    salvarItens(itens);
  }
  var identificador = "solicitacao-" + solicitacao.identificadorDaSolicitacao;
  salvarRegistrosDaSeguranca("movimentosDoEstoque",
    carregarMovimentos().filter(function (movimento) {
      return movimento.identificadorDoLancamento != identificador;
    }));
  solicitacao.entradaNoEstoque = null;
}

// Entregue vira entrada no almoxarifado, uma vez só, sem duplicar
function sincronizarSolicitacaoComEstoque(solicitacao) {
  desfazerEntradaDaSolicitacao(solicitacao);
  var quantidade = Number(solicitacao.quantidade) || 0;
  if (solicitacao.status != "Entregue" || !solicitacao.material ||
      quantidade <= 0) return;
  var dadosDaEntrada = {
    descricao: solicitacao.material, quantidade: quantidade,
    codigo: solicitacao.codigo || "", unidade: solicitacao.unidade || "",
    tipo: solicitacao.tipoDoMaterial || "",
    valorUnitario: Number(solicitacao.valorUnitario) || 0
  };
  var itens = carregarItens();
  var item = itemDaSolicitacao(itens, dadosDaEntrada);
  if (item) {
    item.entrada = (Number(item.entrada) || 0) + quantidade;
    if (dadosDaEntrada.tipo) item.tipo = dadosDaEntrada.tipo;
    if (dadosDaEntrada.unidade) item.unidade = dadosDaEntrada.unidade;
    if (dadosDaEntrada.valorUnitario) {
      item.valorUnitario = dadosDaEntrada.valorUnitario;
    }
    if (dadosDaEntrada.codigo) item.codigo = dadosDaEntrada.codigo;
  } else {
    itens.push({
      descricao: dadosDaEntrada.descricao, tipo: dadosDaEntrada.tipo,
      unidade: dadosDaEntrada.unidade, entrada: quantidade, saida: 0,
      valorUnitario: dadosDaEntrada.valorUnitario,
      codigo: dadosDaEntrada.codigo
    });
  }
  salvarItens(itens);
  registrarMovimento("entrada", dadosDaEntrada.descricao, quantidade, "",
    dadosDaEntrada.unidade, dadosDaEntrada.valorUnitario,
    dadosDaEntrada.tipo, dadosDaEntrada.codigo, "", solicitacao.responsavel,
    "", "solicitacao-" + solicitacao.identificadorDaSolicitacao,
    "Solicitação de compra nº " + solicitacao.numeroDaSolicitacao,
    solicitacao.dataEntrega
      ? solicitacao.dataEntrega + "T12:00:00.000Z" : undefined);
  solicitacao.entradaNoEstoque = dadosDaEntrada;
}

// Editar a solicitação reacerta a entrada no estoque
function editarSolicitacaoDeCompra(campoEditado) {
  var solicitacoes = carregarRegistrosDaAdministracao("solicitacoesDeCompra");
  var solicitacao = solicitacoes[parseInt(campoEditado.dataset.posicao)];
  if (!solicitacao) return;
  var campo = campoEditado.dataset.campo;
  if (campo == "quantidade" || campo == "valorUnitario") {
    solicitacao[campo] = parseFloat(campoEditado.value) || 0;
  } else {
    solicitacao[campo] = campoEditado.value.trim();
  }
  if (campo == "status" && solicitacao.status == "Entregue" &&
      !solicitacao.dataEntrega) {
    solicitacao.dataEntrega = dataDeHoje();
  }
  sincronizarSolicitacaoComEstoque(solicitacao);
  salvarRegistrosDaAdministracao("solicitacoesDeCompra", solicitacoes);
  desenharTela();
}

// Botão da linha: recebe o material e lança no estoque
function receberSolicitacaoNoEstoque(posicao) {
  var solicitacoes = carregarRegistrosDaAdministracao("solicitacoesDeCompra");
  var solicitacao = solicitacoes[posicao];
  if (!solicitacao) return;
  solicitacao.status = "Entregue";
  if (!solicitacao.dataEntrega) solicitacao.dataEntrega = dataDeHoje();
  sincronizarSolicitacaoComEstoque(solicitacao);
  salvarRegistrosDaAdministracao("solicitacoesDeCompra", solicitacoes);
  desenharTela();
}

// Apagar solicitação entregue desfaz a entrada no estoque
function apagarSolicitacoesSelecionadas() {
  var selecionadas = Array.from(
    document.querySelectorAll(".selecao-da-solicitacao:checked"))
    .map(function (caixa) { return parseInt(caixa.value); });
  if (selecionadas.length == 0) {
    alert("Selecione pelo menos uma linha para apagar.");
    return;
  }
  if (!confirm(selecionadas.length == 1
      ? "Apagar uma solicitação?"
      : "Apagar " + selecionadas.length + " solicitações?")) return;
  var solicitacoes = carregarRegistrosDaAdministracao("solicitacoesDeCompra");
  selecionadas.forEach(function (posicao) {
    if (solicitacoes[posicao]) {
      desfazerEntradaDaSolicitacao(solicitacoes[posicao]);
    }
  });
  salvarRegistrosDaAdministracao("solicitacoesDeCompra",
    solicitacoes.filter(function (solicitacao, posicao) {
      return selecionadas.indexOf(posicao) == -1;
    }));
  desenharTela();
}

// Tabela editável das solicitações de compra
function desenharTabelaDasSolicitacoes() {
  var solicitacoes = carregarRegistrosDaAdministracao("solicitacoesDeCompra");
  return desenharTabelaDaSeguranca({
    titulo: "Solicitações registradas", tabela: "solicitacoesCompra",
    registros: solicitacoes, colunas: colunasDasSolicitacoesDeCompra(),
    classeDeSelecao: "selecao-da-solicitacao",
    idDoBotaoGerar: "botao-gerar-da-solicitacao",
    aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDasSolicitacoes()",
    aoApagar: "apagarSolicitacoesSelecionadas()",
    mensagemVazia: "Nenhuma solicitação registrada ainda.",
    acoesDaLinha: function (solicitacao, posicao) {
      return solicitacao.status == "Entregue" ||
          solicitacao.status == "Cancelada" ? ""
        : '<button class="botao-da-linha" onclick="' +
          'receberSolicitacaoNoEstoque(' + posicao +
          ')">Receber no estoque</button>';
    },
    celulas: function (solicitacao, posicao) {
      var editar = "editarSolicitacaoDeCompra(this)";
      var atraso = diasDeAtrasoDaSolicitacao(solicitacao);
      return celulaDeTextoDaSeguranca(solicitacao, posicao,
          "numeroDaSolicitacao", editar) +
        celulaDeTextoDaSeguranca(solicitacao, posicao, "numeroNoSistema", editar) +
        celulaDeDataDaSeguranca(solicitacao, posicao, "data", editar) +
        celulaDeDataDaSeguranca(solicitacao, posicao, "dataNecessidade", editar) +
        celulaDeTextoDaSeguranca(solicitacao, posicao, "descricao", editar) +
        celulaDeTextoDaSeguranca(solicitacao, posicao, "material", editar) +
        celulaDeNumeroDaSeguranca(solicitacao, posicao, "quantidade", editar) +
        celulaDeSelecaoDaSeguranca(solicitacao, posicao, "unidade",
          carregarUnidades(), editar) +
        celulaDeTextoDaSeguranca(solicitacao, posicao, "codigo", editar) +
        celulaDeSelecaoDaSeguranca(solicitacao, posicao, "tipoDoMaterial",
          carregarTipos(), editar) +
        celulaDeDinheiroDaAdministracao(solicitacao, posicao,
          "valorUnitario", editar) +
        celulaCalculadaDaAdministracao(valorDaSolicitacao(solicitacao)) +
        celulaDeTextoDaSeguranca(solicitacao, posicao, "local", editar) +
        celulaDeSelecaoDaSeguranca(solicitacao, posicao, "status",
          statusDasSolicitacoesDeCompra(), editar) +
        '<td class="celula-de-quantidade' +
        (atraso > 0 ? " validade-vencida" : "") + '">' + atraso + "</td>" +
        celulaDeDataDaSeguranca(solicitacao, posicao, "dataEntrega", editar) +
        celulaDeTextoDaSeguranca(solicitacao, posicao, "responsavel", editar) +
        celulaDeTextoDaSeguranca(solicitacao, posicao, "observacao", editar);
    }
  });
}

// Planilha em branco das solicitações de compra
function gerarPlanilhaEmBrancoDasSolicitacoes() {
  gerarPlanilhaEmBrancoDaSeguranca("Solicitações de compra",
    ["SC - Excel", "SC - Sankhya", "Data SC", "Data / Necessidade",
      "Descrição", "Material / Item", "Quantidade", "Local / Obra",
      "Status", "Dias de atraso"],
    [1, 1, 2, 2, 3, 3, 1, 2, 2, 1]);
}

// Dashboard das solicitações em PDF colorido
function gerarDashboardDasSolicitacoesEmPdf() {
  var solicitacoes = carregarRegistrosDaAdministracao("solicitacoesDeCompra");
  gerarDashboardDaAdministracaoEmPdf({
    titulo: "Dashboard das Solicitações de compra", ehDinheiro: false,
    cartoes: [
      { rotulo: "Solicitações abertas", valor: String(solicitacoes.filter(
          function (solicitacao) {
            return solicitacao.status != "Entregue" &&
              solicitacao.status != "Cancelada";
          }).length) },
      { rotulo: "Atrasadas", valor: String(solicitacoes.filter(
          function (solicitacao) {
            return diasDeAtrasoDaSolicitacao(solicitacao) > 0;
          }).length) },
      { rotulo: "Entregues", valor: String(solicitacoes.filter(
          function (solicitacao) {
            return solicitacao.status == "Entregue";
          }).length) },
      { rotulo: "Valor solicitado", valor: formatarDinheiro(
          solicitacoes.reduce(function (total, solicitacao) {
            return total + valorDaSolicitacao(solicitacao);
          }, 0)) }
    ],
    paineis: [
      { titulo: "Solicitações por status", cor: "#2f7df6",
        itens: statusDasSolicitacoesDeCompra().map(function (status) {
          return { nome: status, valor: solicitacoes.filter(
            function (solicitacao) {
              return solicitacao.status == status;
            }).length };
        }).filter(function (item) { return item.valor > 0; }) },
      { titulo: "Solicitações por descrição", cor: "#2f9e6e",
        itens: somarRegistrosDaAdministracao(solicitacoes, "descricao",
          function () { return 1; }) }
    ],
    grafico: { titulo: "Solicitações por período",
      dados: gruposPorPeriodoDaAdministracao(
        solicitacoes, "data", "periodoDoGraficoDasSolicitacoes", [
          { nome: "Solicitadas", cor: "#2f7df6",
            valorDoRegistro: function () { return 1; } },
          { nome: "Entregues", cor: "#2f9e6e",
            valorDoRegistro: function (solicitacao) {
              return solicitacao.status == "Entregue" ? 1 : 0;
            } }
        ]) },
    tituloDaTabela: "Solicitações registradas",
    cabecalhosDaTabela: ["SC - Excel", "SC - Sankhya", "Data SC",
      "Necessidade", "Descrição", "Material / Item", "Quantidade",
      "Local / Obra", "Status", "Dias de atraso"],
    linhasDaTabela: solicitacoes.map(function (solicitacao) {
      return "<tr><td>" + escaparTexto(solicitacao.numeroDaSolicitacao || "") +
        "</td><td>" + escaparTexto(solicitacao.numeroNoSistema || "") +
        "</td><td>" + formatarData(solicitacao.data) + "</td><td>" +
        formatarData(solicitacao.dataNecessidade) + "</td><td>" +
        escaparTexto(solicitacao.descricao || "") + "</td><td>" +
        escaparTexto(solicitacao.material || "") + "</td><td>" +
        (Number(solicitacao.quantidade) || 0) + "</td><td>" +
        escaparTexto(solicitacao.local || "") + "</td><td>" +
        escaparTexto(solicitacao.status || "") + "</td><td>" +
        diasDeAtrasoDaSolicitacao(solicitacao) + "</td></tr>";
    })
  });
}

// ===== Pesquisa geral: topo e barra lateral =====
// Texto seguro para o atributo value="..."
function atributoSeguro(texto) {
  return escaparTexto(texto).replace(/"/g, "&quot;");
}

// As caixas "Pesquisar" do topo e da barra abrem áreas e módulos
(function ligarPesquisaGeral() {
  var destinos = [];
  areas.forEach(function (area) {
    destinos.push(area);
    modulosDaArea(area).forEach(function (modulo) { destinos.push(modulo); });
  });
  var lista = document.createElement("datalist");
  lista.id = "destinos-da-pesquisa";
  destinos.forEach(function (destino) { lista.appendChild(new Option(destino.nome)); });
  document.body.appendChild(lista);
  document.querySelectorAll(".topo input, .pesquisa-da-barra").forEach(function (campo) {
    campo.setAttribute("list", lista.id);
    campo.setAttribute("aria-label", "Pesquisar área ou módulo");
    function abrir(aceitarParte) {
      var texto = normalizarTextoDoColaborador(campo.value);
      if (!texto) return;
      var achado = destinos.filter(function (destino) {
        var nome = normalizarTextoDoColaborador(destino.nome);
        return aceitarParte ? nome.indexOf(texto) != -1 : nome == texto;
      })[0];
      if (!achado) return;
      campo.value = "";
      irParaTela(achado.tela);
    }
    campo.addEventListener("change", function () { abrir(false); });
    campo.addEventListener("keydown", function (evento) {
      if (evento.key == "Enter") abrir(true);
    });
  });
})();
