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
    cronogramaObra: { campo: "fim", crescente: true },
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
  periodoDoGraficoDasFotos: "mes",
  anoDaPastaDasFotos: "", mesDaPastaDasFotos: "", diaDaPastaDasFotos: "",
  painelDasRefeicoesDesatualizado: false
};
var elementoPrincipal = document.getElementById("principal");

// As quatro áreas da obra e os módulos de cada uma,
// vindos das planilhas de referência
var areas = [
  {
    tela: "administracao", nome: "Administração", icone: "▭",
    descricao: "Caixa, recibos e refeições",
    modulos: [
      { tela: "caixa-da-obra", nome: "Caixa da obra", icone: "▤", descricao: "Entradas e saídas por mês" },
      { tela: "recibos", nome: "Recibos", icone: "▧", descricao: "Modelo de recibo para assinar" },
      { tela: "refeicoes", nome: "Refeições", icone: "▩", descricao: "Almoço e café por colaborador" }
    ]
  },
  {
    tela: "engenharia", nome: "Engenharia", icone: "△",
    descricao: "RDO, concreto, cronograma, chuva e fotos",
    modulos: [
      { tela: "rdo", nome: "RDO", icone: "▤", descricao: "Relatório Diário de Obra: o dia da obra" },
      { tela: "concretagem", nome: "Rastreabilidade do Concreto", icone: "▦", descricao: "Concretagem, corpos de prova e rompimentos" },
      { tela: "cronograma", nome: "Cronograma", icone: "▧", descricao: "Gantt com avanço vindo dos RDOs" },
      { tela: "controle-pluviometrico", nome: "Controle Pluviométrico", icone: "▨", descricao: "Chuva e dias parados vindos dos RDOs" },
      { tela: "fotos", nome: "Fotos", icone: "▩", descricao: "Galeria dos RDOs e do concreto" }
    ]
  },
  {
    tela: "seguranca", nome: "Segurança", icone: "⛨",
    descricao: "EPI, ordem de serviço, APR e DDS",
    modulos: [
      { tela: "ficha-de-epi", nome: "Ficha de EPI", icone: "▤", descricao: "Entrega de equipamentos por colaborador" },
      { tela: "requisicao-de-epi", nome: "Requisição de EPI", icone: "▧", descricao: "Papel do TST para buscar EPI no almoxarifado" },
      { tela: "ordem-de-servico", nome: "Ordem de serviço", icone: "▨", descricao: "Riscos e regras da função, assinados pelo colaborador" },
      { tela: "analise-preliminar-de-risco", nome: "Análise Preliminar de Risco (APR)", icone: "▩", descricao: "Riscos e medidas de controle antes da atividade" },
      { tela: "dialogo-diario-de-seguranca", nome: "DDS", icone: "▤", descricao: "Diálogo Diário de Segurança com lista de presença" },
      { tela: "aso", nome: "Controle de ASO", icone: "▧", descricao: "Vencimento dos exames emitidos pela clínica" },
      { tela: "treinamentos", nome: "Treinamentos", icone: "▨", descricao: "Validade e reciclagem dos treinamentos" },
      { tela: "cat", nome: "CAT", icone: "▩", descricao: "Comunicações de acidente de trabalho" },
      { tela: "documentos-da-empresa", nome: "Documentos da empresa", icone: "▦", descricao: "Controle de PGR, PCMSO, LTCAT e PPP" }
    ]
  },
  {
    tela: "almoxarifado", nome: "Almoxarifado", icone: "▦",
    descricao: "Estoque, entrada e saída",
    modulos: [
      { tela: "estoque", nome: "Estoque", icone: "▦", descricao: "Saldo e valor de cada material" },
      { tela: "entrada", nome: "Entrada", icone: "＋", descricao: "Cadastrar material e somar entrada" },
      { tela: "saida", nome: "Saída", icone: "－", descricao: "Retirada de material por colaborador" },
      { tela: "ferramentas", nome: "Ferramentas", icone: "⚒", descricao: "Termo de entrega de ferramentas" },
      { tela: "abastecimento", nome: "Abastecimento", icone: "⛽", descricao: "Controle de combustível dos veículos" },
      { tela: "transferencia", nome: "Transferência", icone: "⇄", descricao: "Materiais entre obras" }
    ]
  }
];

// Áreas em ordem alfabética na barra e na tela inicial
areas.sort(function (a, b) { return a.nome.localeCompare(b.nome, "pt-BR"); });

// Última tela desenhada, para manter a rolagem ao redesenhar a mesma
var ultimaTelaDesenhada = "";

// Guarda a rolagem da página e das tabelas largas da tela atual
function guardarRolagemDaTela() {
  var secaoDaDisciplina = document.getElementById("secao-da-disciplina");
  return {
    verticalDaPagina: elementoPrincipal.scrollTop,
    horizontalDaPagina: elementoPrincipal.scrollLeft,
    verticalDaSecao: secaoDaDisciplina ? secaoDaDisciplina.scrollTop : 0,
    dasTabelas: Array.prototype.map.call(
      elementoPrincipal.querySelectorAll(".rolagem-da-tabela"),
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
  var secaoDaDisciplina = document.getElementById("secao-da-disciplina");
  if (secaoDaDisciplina) {
    secaoDaDisciplina.scrollTop = rolagemGuardada.verticalDaSecao;
  }
  elementoPrincipal.querySelectorAll(".rolagem-da-tabela")
    .forEach(function (caixaDaTabela, posicao) {
      var rolagemDaTabela = rolagemGuardada.dasTabelas[posicao];
      if (!rolagemDaTabela) return;
      caixaDaTabela.scrollLeft = rolagemDaTabela.horizontal;
      caixaDaTabela.scrollTop = rolagemDaTabela.vertical;
    });
}

// Desenha a tela atual dentro do <main id="principal"> de index.html.
function desenharTela() {
  var mesmaTela = ultimaTelaDesenhada == estado.tela;
  var rolagemGuardada = mesmaTela ? guardarRolagemDaTela() : null;
  var htmlDaTela = "";
  if (estado.tela == "inicio") {
    htmlDaTela = "<h1>Áreas da obra</h1><div class=\"grade-de-areas\">";
    areas.forEach(function (area) {
      htmlDaTela +=
        '<button class="cartao-de-area area-' + area.tela + '" onclick="irParaTela(\'' + area.tela + '\')">' +
        '<span class="icone-da-area">' + area.icone + "</span>" +
        "<b>" + area.nome + "</b><small>" + area.descricao + "</small></button>";
    });
    htmlDaTela += "</div>";
  } else {
    var areaAtual = areas.filter(function (area) { return area.tela == estado.tela; })[0];
    if (areaAtual) {
      htmlDaTela =
        '<div class="cabecalho-da-tela"><h1>' + areaAtual.nome + "</h1>" +
        '</div><div class="grade-de-modulos">';
      modulosDaArea(areaAtual)
        .filter(function (modulo) { return !moduloEstaApagado(modulo.tela); })
        .forEach(function (modulo) {
          htmlDaTela +=
            '<div class="cartao-de-modulo" onclick="irParaTela(\'' + modulo.tela + '\')">' +
            '<button class="botao-apagar-modulo" title="Apagar módulo" ' +
            'onclick="event.stopPropagation(); apagarModulo(\'' + modulo.tela + '\', \'' + modulo.nome + '\')">×</button>' +
            '<span class="icone-do-modulo">' + modulo.icone + "</span>" +
            "<b>" + modulo.nome + "</b><small>" + modulo.descricao + "</small></div>";
        });
      htmlDaTela += "</div>";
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
  document.querySelectorAll(".barra-lateral > button").forEach(function (botao) {
    botao.classList.toggle("ativa", botao.dataset.tela == estado.tela);
  });
  desenharSecaoDaDisciplina();
  ultimaTelaDesenhada = estado.tela;
  if (rolagemGuardada) devolverRolagemDaTela(rolagemGuardada);
}

function irParaTela(tela) {
  estado.tela = tela;
  desenharTela();
}

document.querySelectorAll(".barra-lateral > button").forEach(function (botao) {
  botao.onclick = function () { irParaTela(botao.dataset.tela); };
});

desenharTela();

// Os itens do estoque ficam salvos no aparelho, para não sumirem ao fechar.
// Cada item: descricao, tipo, unidade, entrada, saida, valorUnitario, codigo.
function carregarItens() {
  return JSON.parse(localStorage.getItem("itensDoEstoque") || "[]");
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
    html += "<tr><td>" + item.descricao + "</td><td>" + item.tipo + "</td><td>" +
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
  return JSON.parse(localStorage.getItem("tiposDeMaterial") || JSON.stringify(tiposPadrao));
}
function carregarUnidades() {
  return JSON.parse(localStorage.getItem("unidadesDeMedida") || JSON.stringify(unidadesPadrao));
}

// Salva os itens no aparelho
function salvarItens(itens) {
  localStorage.setItem("itensDoEstoque", JSON.stringify(itens));
}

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
  var movimentos = JSON.parse(localStorage.getItem("movimentosDoEstoque") || "[]");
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
  return JSON.parse(localStorage.getItem(chave) || "[]");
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
  return JSON.parse(localStorage.getItem("movimentosDoEstoque") || "[]");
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
    '<input type="search" value="' + estado.buscaNoEstoque +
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
      '<td><input value="' + entrada.descricao + '" data-posicao="' + posicao + '" data-campo="descricao" onchange="editarEntrada(this)"></td>' +
      '<td><select data-posicao="' + posicao + '" data-campo="tipoDoMaterial" onchange="editarEntrada(this)">' + opcoesDeTipo + "</select></td>" +
      '<td><input value="' + (entrada.codigo || "") + '" data-posicao="' + posicao + '" data-campo="codigo" onchange="editarEntrada(this)"></td>' +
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
}
document.querySelector(".alca-da-barra").addEventListener("mousedown", function (evento) {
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
    var larguras = JSON.parse(localStorage.getItem("largurasDasColunas") || "{}");
    larguras[alca.dataset.coluna] = parseInt(coluna.style.width);
    localStorage.setItem("largurasDasColunas", JSON.stringify(larguras));
  }
  document.addEventListener("pointermove", aoArrastar);
  document.addEventListener("pointerup", aoSoltar);
}

// Tela de saída: mesmo desenho da entrada, para retirar material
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
      "<td>" + saida.descricao + "</td><td>" + (saida.tipoDoMaterial || "") + "</td>" +
      "<td>" + (saida.codigo || "") + "</td><td>" + (saida.unidade || "") + "</td>" +
      '<td><input type="number" min="0" step="any" value="' + saida.quantidade +
      '" data-posicao="' + posicao + '" onchange="editarSaida(this)"></td>' +
      '<td class="valor-a-esquerda">' + formatarDinheiro(saida.quantidade * valorUnitarioPeloCodigo(saida)) + "</td>" +
      '<td><input value="' + (saida.colaborador || "") +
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
    '<span><span class="quadradinho" style="background:#2f9e6e"></span>Entradas</span>' +
    '<span><span class="quadradinho" style="background:#d9552c"></span>Saídas</span>' +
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
    larguras = JSON.parse(localStorage.getItem("largurasDasColunas") || "{}");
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
    "th,td{border:1px solid #999;padding:3px 4px;text-align:left;" +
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
          valor + "</td>";
      }).join("") + "</tr>";
    }).join("") +
    "</tbody></table></body></html>";
  var janela = window.open("", "_blank");
  janela.document.write(html);
  janela.document.close();
  janela.print();
}

// A seção da barra lateral troca conforme a disciplina aberta
function desenharSecaoDaDisciplina() {
  var areaAtual = areas.filter(function (area) {
    return area.tela == estado.tela ||
      modulosDaArea(area).some(function (modulo) { return modulo.tela == estado.tela; });
  })[0];
  var secao = document.getElementById("secao-da-disciplina");
  if (!areaAtual) {
    secao.innerHTML = "";
    return;
  }
  secao.innerHTML = '<div class="titulo-da-secao">' + areaAtual.nome + "</div>" +
    modulosDaArea(areaAtual)
      .filter(function (modulo) { return !moduloEstaApagado(modulo.tela); })
      .map(function (modulo) {
      return '<button class="subitem' +
        (modulo.tela == estado.tela ? " ativa" : "") +
        '" onclick="irParaTela(\'' + modulo.tela + '\')">' + modulo.nome + "</button>";
    }).join("");
}

// Módulos apagados pelo X ficam guardados no aparelho
function modulosApagados() {
  return JSON.parse(localStorage.getItem("modulosApagados") || "[]");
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
  var telasDaArea = area.modulos.map(function (modulo) { return modulo.tela; });
  var restantes = modulosApagados().filter(function (telaDoModulo) {
    return telasDaArea.indexOf(telaDoModulo) == -1;
  });
  localStorage.setItem("modulosApagados", JSON.stringify(restantes));
  desenharTela();
}

// Módulos criados pelo Saga, guardados no aparelho por disciplina
function modulosPersonalizados() {
  return JSON.parse(localStorage.getItem("modulosPersonalizados") || "[]");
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
  return JSON.parse(localStorage.getItem("obrasCadastradas") || "[]");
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
      "<td>" + transferencia.descricao + "</td><td>" + (transferencia.tipoDoMaterial || "") + "</td>" +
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
  return JSON.parse(localStorage.getItem("entregasDeFerramentas") || "[]");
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
  return JSON.parse(localStorage.getItem("abastecimentos") || "[]");
}

function salvarAbastecimentos(abastecimentos) {
  localStorage.setItem("abastecimentos", JSON.stringify(abastecimentos));
}

// Combustíveis da lista, editáveis como tipos e unidades
var combustiveisPadrao = ["Gasolina", "Etanol", "Diesel", "Diesel S10", "GNV"];

function carregarCombustiveis() {
  var salvos = localStorage.getItem("combustiveis");
  return salvos ? JSON.parse(salvos) : combustiveisPadrao.slice();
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
    "th,td{border:1px solid #999;padding:4px 7px;text-align:left;overflow-wrap:anywhere}" +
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

// Todas as chaves que o sistema guarda no aparelho
var chavesDosDados = [
  "itensDoEstoque", "movimentosDoEstoque", "tiposDeMaterial",
  "unidadesDeMedida", "moedaDoSistema", "larguraDaBarra",
  "largurasDasColunas", "modulosApagados", "modulosPersonalizados",
  "obrasCadastradas", "entregasDeFerramentas", "abastecimentos", "combustiveis",
  "requisicoesDeEpi", "entregasDeEpi", "ordensDeServico", "analisesDeRisco",
  "permissoesDeTrabalho", "dialogosDeSeguranca", "asos", "treinamentos",
  "comunicacoesDeAcidente", "documentosDaEmpresa", "nomeDaEmpresa",
  "lancamentosDoCaixa", "notasForaDoCaixa", "itensDoOrcamento", "recibosEmitidos",
  "medicoesDaObra", "refeicoesDosColaboradores", "limpezasRegistradas",
  "colaboradoresDasRefeicoes", "precosDasRefeicoes", "tiposDeRecibo",
  "etapasDoCronograma", "concretagensRegistradas", "solicitacoesDeCompra",
  "relatoriosDiariosDaObra"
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
    "obrasCadastradas", "combustiveis", "tiposDeRecibo"];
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
    if (chave == "largurasDasColunas") {
      var larguras = Object.assign({}, JSON.parse(doArquivo),
        JSON.parse(atual));
      dadosJuntados[chave] = JSON.stringify(larguras);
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
    "th,td{border:1px solid #999;padding:4px 7px;text-align:left;overflow-wrap:anywhere}" +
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


// ===== Segurança: base comum dos módulos =====

// Registros de um módulo da Segurança, guardados no aparelho
function carregarRegistrosDaSeguranca(chave) {
  return JSON.parse(localStorage.getItem(chave) || "[]");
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
      configuracao.aoGerarPlanilhaEmBranco + '">Planilha em branco (PDF)</button>';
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
function imprimirFolhasDaSeguranca(titulo, paginas, classeExtraDoCorpo) {
  var html = "<html><head><title>" + titulo + "</title>" +
    '<link rel="stylesheet" href="style.css"></head>' +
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
  var entregas = JSON.parse(localStorage.getItem("entregasDeEpi") || "[]");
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
    "th,td{border:1px solid #999;padding:4px 7px;text-align:left;overflow-wrap:anywhere}" +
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

// ===== Administração: base comum dos módulos =====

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
      (JSON.parse(localStorage.getItem("obrasCadastradas") || "[]"))
        .forEach(juntar);
    }
  } else if (fonte == "representantesDoRdo") {
    relatoriosDiariosDaObra().forEach(function (r) {
      [r.gestorContratual, r.engenheiroResidente, r.gestorCliente,
        r.representantesCliente, r.responsavelContratada,
        r.responsavelCliente, r.conferidoPor].forEach(juntar);
    });
  } else if (fonte == "frentesDoRdo") {
    relatoriosDiariosDaObra().forEach(function (r) {
      atividadesDoRdo(r).forEach(function (a) { juntar(a.frente); });
    });
    carregarRegistrosDaAdministracao("etapasDoCronograma")
      .forEach(function (etapa) { juntar(etapa.disciplina); });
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
    relatoriosDiariosDaObra().forEach(function (r) { juntar(r.frente); });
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
    (valorInicial ? ' value="' + escaparTexto(valorInicial).replace(/"/g, "&quot;") + '"' : "") +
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
  var cartoes = configuracao.cartoes.map(function (cartao) {
    return '<div class="cartao"><small>' + escaparTexto(cartao.rotulo) +
      "</small><b>" + escaparTexto(cartao.valor) + "</b></div>";
  }).join("");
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
    "th,td{border:1px solid #999;padding:4px 7px;text-align:left;overflow-wrap:anywhere}" +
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
    '<div class="grade">' +
    configuracao.paineis.map(painel).join("") + grafico + "</div>" +
    // Conteúdo final próprio, como as grades das refeições, troca a tabela
    (configuracao.conteudoFinal ||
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


// ===== Engenharia: cronograma, concretagem e solicitações =====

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
  if (progresso >= 100) return "Concluída";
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
  var somaDosPesos = 0, somaDoAvanco = 0;
  etapas.forEach(function (etapa) {
    var peso = Number(etapa.peso) || 0;
    somaDosPesos += peso;
    somaDoAvanco += peso * progressoDaEtapaDoCronograma(etapa);
  });
  if (somaDosPesos > 0) return somaDoAvanco / somaDosPesos;
  if (!etapas.length) return 0;
  return etapas.reduce(function (total, etapa) {
    return total + progressoDaEtapaDoCronograma(etapa);
  }, 0) / etapas.length;
}

// Colunas da tabela de etapas do cronograma
function colunasDoCronograma() {
  return [
    colunaDeTextoDaSeguranca("item", "Item"),
    colunaDeTextoDaSeguranca("etapa", "Etapa"),
    colunaDeTextoDaSeguranca("disciplina", "Disciplina"),
    colunaDeNumeroDaSeguranca("peso", "Peso (%)"),
    colunaDeNumeroDaSeguranca("quantidadePrevista", "Qtd. prevista"),
    { campo: "quantidadeExecutada", nome: "Qtd. executada (RDO)",
      valorDoFiltro: function (linha) {
        return String(quantidadeExecutadaDoServico(linha.registro.etapa));
      },
      valorDaOrdenacao: function (linha) {
        return quantidadeExecutadaDoServico(linha.registro.etapa);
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

// Gráfico de Gantt: etapas em linhas e barras no tempo
function desenharGanttDoCronograma(etapas) {
  var comDatas = etapas.filter(function (etapa) {
    return etapa.inicio && etapa.fim && etapa.fim >= etapa.inicio;
  });
  if (!comDatas.length) {
    return '<div class="cartao-do-painel cartao-do-grafico"><h2>Gráfico de Gantt</h2>' +
      "<p>Registre etapas com início e fim para ver o Gantt.</p></div>";
  }
  var ordenadas = comDatas.slice().sort(function (a, b) {
    return String(a.inicio).localeCompare(String(b.inicio)) ||
      String(a.item || "").localeCompare(String(b.item || ""), "pt-BR",
        { numeric: true });
  });
  var menorData = ordenadas.reduce(function (menor, etapa) {
    return etapa.inicio < menor ? etapa.inicio : menor;
  }, ordenadas[0].inicio);
  var maiorData = ordenadas.reduce(function (maior, etapa) {
    return etapa.fim > maior ? etapa.fim : maior;
  }, ordenadas[0].fim);
  // Folga nas pontas e a linha de hoje sempre dentro do gráfico
  var inicioDoGrafico = somarDiasNaDataDaEngenharia(
    menorData < dataDeHoje() ? menorData : dataDeHoje(), -3);
  var fimDoGrafico = somarDiasNaDataDaEngenharia(
    maiorData > dataDeHoje() ? maiorData : dataDeHoje(), 3);
  var totalDeDias = Math.max(diasEntreDatasDaEngenharia(
    inicioDoGrafico, fimDoGrafico), 1);
  var larguraPorDia = totalDeDias > 730 ? 3 : totalDeDias > 365 ? 5
    : totalDeDias > 180 ? 8 : totalDeDias > 90 ? 12 : 18;
  var larguraDaArea = totalDeDias * larguraPorDia;
  function posicaoDaData(data) {
    return diasEntreDatasDaEngenharia(inicioDoGrafico, data) * larguraPorDia;
  }
  // Régua de meses no topo do gráfico
  var meses = "";
  var cursorDoMes = new Date(inicioDoGrafico.slice(0, 7) + "-01T12:00:00");
  while (cursorDoMes <= new Date(fimDoGrafico + "T12:00:00")) {
    var textoDoMes = cursorDoMes.getFullYear() + "-" +
      String(cursorDoMes.getMonth() + 1).padStart(2, "0") + "-01";
    var esquerdaDoMes = Math.max(posicaoDaData(textoDoMes), 0);
    var rotuloDoMes = cursorDoMes.toLocaleDateString("pt-BR",
      { month: "short", year: "2-digit" }).replace(".", "");
    meses += '<span class="mes-do-gantt" style="left:' + esquerdaDoMes +
      'px">' + escaparTexto(rotuloDoMes) + "</span>";
    cursorDoMes.setMonth(cursorDoMes.getMonth() + 1);
  }
  var esquerdaDeHoje = posicaoDaData(dataDeHoje());
  var linhas = ordenadas.map(function (etapa) {
    var esquerda = posicaoDaData(etapa.inicio);
    var largura = Math.max(
      diasEntreDatasDaEngenharia(etapa.inicio, etapa.fim) * larguraPorDia, 10);
    var progresso = Math.round(progressoDaEtapaDoCronograma(etapa));
    var situacao = situacaoDaEtapaDoCronograma(etapa);
    var classeDaBarra = situacao == "Atrasada" ? "barra-atrasada-do-gantt"
      : situacao == "Concluída" ? "barra-concluida-do-gantt"
      : "barra-do-gantt";
    var nomeDaEtapa = (etapa.item ? etapa.item + " — " : "") + etapa.etapa;
    return '<div class="linha-do-gantt">' +
      '<div class="nome-da-etapa-do-gantt" title="' +
      escaparTexto(nomeDaEtapa) + '">' + escaparTexto(nomeDaEtapa) + "</div>" +
      '<div class="area-da-barra-do-gantt" style="width:' + larguraDaArea + 'px">' +
      '<div class="' + classeDaBarra + '" style="left:' + esquerda +
      "px;width:" + largura + 'px" title="' + escaparTexto(nomeDaEtapa) +
      ": " + formatarData(etapa.inicio) + " a " + formatarData(etapa.fim) +
      ", " + progresso + '% concluído">' +
      '<span class="progresso-do-gantt" style="width:' + progresso + '%"></span>' +
      '<b>' + progresso + "%</b></div></div></div>";
  }).join("");
  return '<div class="cartao-do-painel cartao-do-grafico"><h2>Gráfico de Gantt</h2>' +
    '<div class="rolagem-do-gantt"><div class="grade-do-gantt">' +
    '<div class="linha-do-gantt cabecalho-do-gantt">' +
    '<div class="nome-da-etapa-do-gantt">Etapa</div>' +
    '<div class="area-da-barra-do-gantt meses-do-gantt" style="width:' +
    larguraDaArea + 'px">' + meses + "</div></div>" + linhas +
    '<div class="linha-de-hoje-do-gantt" style="left:calc(230px + ' +
    esquerdaDeHoje + 'px)" title="Hoje"></div>' +
    "</div></div>" +
    '<div class="legenda-do-grafico">' +
    '<span><span class="quadradinho cor-entrada"></span>Concluída</span>' +
    '<span><span class="quadradinho cor-transferencia"></span>Em andamento</span>' +
    '<span><span class="quadradinho cor-saida"></span>Atrasada</span>' +
    "<span>Linha vertical: hoje</span></div></div>";
}

// Painel do cronograma: cartões, Gantt e gráficos
function desenharPainelDoCronograma() {
  var etapas = carregarRegistrosDaAdministracao("etapasDoCronograma");
  var atrasadas = etapas.filter(function (etapa) {
    return situacaoDaEtapaDoCronograma(etapa) == "Atrasada";
  });
  var progressoPorDisciplina = {};
  var pesoPorDisciplina = {};
  etapas.forEach(function (etapa) {
    var disciplina = String(etapa.disciplina || "Sem disciplina").trim();
    var peso = Number(etapa.peso) || 1;
    pesoPorDisciplina[disciplina] = (pesoPorDisciplina[disciplina] || 0) + peso;
    progressoPorDisciplina[disciplina] =
      (progressoPorDisciplina[disciplina] || 0) +
      peso * progressoDaEtapaDoCronograma(etapa);
  });
  var itensPorDisciplina = Object.keys(pesoPorDisciplina).map(function (nome) {
    return { nome: nome,
      valor: Math.round(progressoPorDisciplina[nome] / pesoPorDisciplina[nome]) };
  }).sort(function (a, b) { return b.valor - a.valor; });
  var itensAtrasados = atrasadas.map(function (etapa) {
    return { nome: etapa.etapa, valor: diasDeAtrasoDaEtapa(etapa) };
  }).sort(function (a, b) { return b.valor - a.valor; });
  var grafico = gruposPorPeriodoDaAdministracao(
    etapas, "fim", "periodoDoGraficoDoCronograma", [
      { nome: "Etapas vencendo", classeDaColuna: "coluna-de-transferencia",
        classeDaLegenda: "cor-transferencia", cor: "#2f7df6",
        valorDoRegistro: function () { return 1; } },
      { nome: "Atrasadas", classeDaColuna: "coluna-de-saida",
        classeDaLegenda: "cor-saida", cor: "#d9552c",
        valorDoRegistro: function (etapa) {
          return situacaoDaEtapaDoCronograma(etapa) == "Atrasada" ? 1 : 0;
        } }
    ]);
  return desenharResumoDaSeguranca([
      { rotulo: "Avanço da obra",
        valor: Math.round(avancoDoCronograma(etapas)) + "%" },
      { rotulo: "Etapas concluídas", valor: etapas.filter(function (etapa) {
          return situacaoDaEtapaDoCronograma(etapa) == "Concluída";
        }).length },
      { rotulo: "Etapas atrasadas", valor: atrasadas.length },
      { rotulo: "Total de etapas", valor: etapas.length }
    ]) +
    '<div class="grade-do-painel">' + desenharGanttDoCronograma(etapas) +
    cartaoDeBarrasDaAdministracao("Progresso por disciplina (%)",
      itensPorDisciplina, "barra-de-transferencia",
      "Nenhuma etapa registrada ainda.", false) +
    cartaoDeBarrasDaAdministracao("Atraso por etapa (dias)", itensAtrasados,
      "barra-de-saida", "Nenhuma etapa atrasada.", false) +
    desenharGraficoPorPeriodoDaAdministracao(
      "Etapas vencendo por período", grafico,
      "periodoDoGraficoDoCronograma", "trocarPeriodoDoGraficoDoCronograma",
      false) + "</div>";
}

function trocarPeriodoDoGraficoDoCronograma(periodo) {
  estado.periodoDoGraficoDoCronograma = periodo;
  desenharTela();
}

// Tela do cronograma: painel, formulário e tabela de etapas
function desenharTelaDoCronograma() {
  return cabecalhoDaEngenharia("Cronograma", "gerarDashboardDoCronogramaEmPdf") +
    desenharPainelDoCronograma() +
    '<div class="formulario-de-entrada formulario-da-seguranca">' +
    campoComSugestoesDaAdministracao("campo-descricao", "campo-etapa-do-cronograma",
      "Etapa", "Ex.: Canteiro de obra", "etapasDoCronograma") +
    '<button class="botao-registrar" onclick="registrarEtapaDoCronograma()">Registrar etapa</button>' +
    '<label class="campo-de-dois">Item<input id="campo-item-do-cronograma" placeholder="Ex.: 1.0.1"></label>' +
    campoComSugestoesDaAdministracao("campo-de-dois", "campo-disciplina-do-cronograma",
      "Disciplina", "Ex.: Civil", "disciplinasDoCronograma", "", "", true) +
    '<label class="campo-de-dois">Peso (%)<input id="campo-peso-do-cronograma" type="number" min="0" step="any" placeholder="Ex.: 10"></label>' +
    '<label class="campo-de-dois">Quantidade prevista<input id="campo-quantidade-prevista-do-cronograma" type="number" min="0" step="any" placeholder="Total do serviço"></label>' +
    '<label class="campo-de-dois">Progresso manual (%)<input id="campo-progresso-do-cronograma" type="number" min="0" max="100" step="any" value="0"></label>' +
    '<label class="campo-de-dois">Início<input id="campo-inicio-do-cronograma" type="date" value="' + dataDeHoje() + '"></label>' +
    '<label class="campo-de-dois">Fim<input id="campo-fim-do-cronograma" type="date" value="' + dataDeHoje() + '"></label>' +
    campoComSugestoesDaAdministracao("campo-de-tres", "campo-responsavel-do-cronograma",
      "Responsável", "Quem responde pela etapa", "responsaveisDaEngenharia") +
    campoDaObra("campo-obra-do-cronograma", "Obra", "Obra da etapa", "campo-de-tres") +
    "</div>" +
    "<p>Etapas em linhas com barras no tempo, como no Microsoft Project. " +
    "Com quantidade prevista, o progresso vem sozinho da soma dos " +
    "RDOs com o mesmo nome de serviço; sem ela, vale o progresso manual.</p>" +
    desenharTabelaDoCronograma();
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
          quantidadeExecutadaDoServico(etapa.etapa) + "</td>" +
        '<td class="celula-de-quantidade">' +
          Math.round(progressoDaEtapaDoCronograma(etapa)) + "</td>" +
        celulaDeDataDaSeguranca(etapa, posicao, "inicio", editar) +
        celulaDeDataDaSeguranca(etapa, posicao, "fim", editar) +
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
    ["Item", "Etapa", "Disciplina", "Peso (%)", "Qtd. prevista",
      "Início", "Fim", "Responsável"],
    [1, 4, 2, 1, 2, 2, 2, 2]);
}

// Gantt simples para o Dashboard em PDF, barras em porcentagem
function ganttDoCronogramaParaImpressao(etapas) {
  var comDatas = etapas.filter(function (etapa) {
    return etapa.inicio && etapa.fim && etapa.fim >= etapa.inicio;
  });
  if (!comDatas.length) return "";
  var menorData = comDatas.reduce(function (menor, etapa) {
    return etapa.inicio < menor ? etapa.inicio : menor;
  }, comDatas[0].inicio);
  var maiorData = comDatas.reduce(function (maior, etapa) {
    return etapa.fim > maior ? etapa.fim : maior;
  }, comDatas[0].fim);
  var totalDeDias = Math.max(
    diasEntreDatasDaEngenharia(menorData, maiorData), 1);
  var linhas = comDatas.slice().sort(function (a, b) {
    return String(a.inicio).localeCompare(String(b.inicio));
  }).map(function (etapa) {
    var esquerda = diasEntreDatasDaEngenharia(menorData, etapa.inicio) /
      totalDeDias * 100;
    var largura = Math.max(diasEntreDatasDaEngenharia(
      etapa.inicio, etapa.fim) / totalDeDias * 100, 2);
    var progresso = Math.round(progressoDaEtapaDoCronograma(etapa));
    var situacao = situacaoDaEtapaDoCronograma(etapa);
    var cor = situacao == "Atrasada" ? "#d9552c"
      : situacao == "Concluída" ? "#2f9e6e" : "#2f7df6";
    return '<div style="display:flex;align-items:center;gap:8px;margin:4px 0">' +
      '<span style="flex:0 0 180px;white-space:nowrap;overflow:hidden;' +
      'text-overflow:ellipsis;font-size:11px">' +
      escaparTexto((etapa.item ? etapa.item + " — " : "") + etapa.etapa) +
      '</span><div style="position:relative;flex:1;height:16px;' +
      'background:#eee;border-radius:4px">' +
      '<div style="position:absolute;left:' + esquerda + "%;width:" + largura +
      "%;height:16px;border-radius:4px;background:" + cor + '">' +
      '<div style="width:' + progresso + '%;height:16px;' +
      'background:rgba(0,0,0,.38);border-radius:4px"></div></div></div>' +
      '<b style="font-size:11px">' + progresso + "%</b></div>";
  }).join("");
  return "<h2>Gráfico de Gantt — " + formatarData(menorData) + " a " +
    formatarData(maiorData) + '</h2><div style="margin-bottom:14px">' +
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
        valor: Math.round(avancoDoCronograma(etapas)) + "%" },
      { rotulo: "Etapas concluídas", valor: String(etapas.filter(function (etapa) {
          return situacaoDaEtapaDoCronograma(etapa) == "Concluída";
        }).length) },
      { rotulo: "Etapas atrasadas", valor: String(atrasadas.length) },
      { rotulo: "Total de etapas", valor: String(etapas.length) }
    ],
    paineis: [
      { titulo: "Progresso por etapa (%)", cor: "#2f7df6",
        itens: etapas.map(function (etapa) {
          return { nome: etapa.etapa,
            valor: Math.round(progressoDaEtapaDoCronograma(etapa)) };
        }).sort(function (a, b) { return b.valor - a.valor; }) },
      { titulo: "Atraso por etapa (dias)", cor: "#d9552c",
        itens: atrasadas.map(function (etapa) {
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
    conteudoFinal: ganttDoCronogramaParaImpressao(etapas) +
      "<h2>Etapas do cronograma</h2><table><thead><tr>" +
      ["Item", "Etapa", "Disciplina", "Peso (%)", "Progresso (%)",
        "Início", "Fim", "Situação", "Atraso (dias)"].map(
        function (cabecalho) {
          return "<th>" + cabecalho + "</th>";
        }).join("") + "</tr></thead><tbody>" +
      (etapas.map(function (etapa) {
        return "<tr><td>" + escaparTexto(etapa.item || "") + "</td><td>" +
          escaparTexto(etapa.etapa || "") + "</td><td>" +
          escaparTexto(etapa.disciplina || "") + "</td><td>" +
          (Number(etapa.peso) || 0) + "</td><td>" +
          Math.round(progressoDaEtapaDoCronograma(etapa)) + "</td><td>" +
          formatarData(etapa.inicio) + "</td><td>" +
          formatarData(etapa.fim) + "</td><td>" +
          situacaoDaEtapaDoCronograma(etapa) + "</td><td>" +
          diasDeAtrasoDaEtapa(etapa) + "</td></tr>";
      }).join("") ||
        '<tr><td colspan="9">Nenhum registro ainda.</td></tr>') +
      "</tbody></table>"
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
    { campo: "fotoDaConcretagem", nome: "Foto",
      valorDoFiltro: function (linha) {
        return linha.registro.foto ? "Com foto" : "Sem foto";
      },
      valorDaOrdenacao: function (linha) {
        return linha.registro.foto ? 1 : 0;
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
    campoDeFotoDaEngenharia("concreto", "Foto da concretagem") +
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
    foto: fotoPendenteDoConcreto,
    observacao: textoDoCampoDaSeguranca("campo-observacao-da-concretagem"),
    dataEHora: new Date().toISOString()
  });
  try {
    salvarRegistrosDaAdministracao("concretagensRegistradas", concretagens);
  } catch (erro) {
    alert("Não coube no aparelho. Tente uma foto menor.");
    return;
  }
  fotoPendenteDoConcreto = "";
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
        "<td>" + (concretagem.foto
          ? '<img class="miniatura-da-foto" src="' + concretagem.foto + '" alt="Foto da concretagem">'
          : "Sem foto") + "</td>" +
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
var fotoPendenteDoRdo = "";
var fotoPendenteDoConcreto = "";

// Todos os RDOs guardados no aparelho
function relatoriosDiariosDaObra() {
  return carregarRegistrosDaAdministracao("relatoriosDiariosDaObra");
}

// Quantidade executada de um serviço, somando as atividades dos RDOs
function quantidadeExecutadaDoServico(nomeDoServico) {
  var procurado = normalizarTextoDoColaborador(nomeDoServico);
  return relatoriosDiariosDaObra().reduce(function (total, relatorio) {
    return total + atividadesDoRdo(relatorio).reduce(function (soma, atividade) {
      return normalizarTextoDoColaborador(atividade.servico) == procurado
        ? soma + (Number(atividade.quantidade) || 0) : soma;
    }, 0);
  }, 0);
}

// Progresso da etapa: RDO manda quando há quantidade prevista
function progressoDaEtapaDoCronograma(etapa) {
  var prevista = Number(etapa.quantidadePrevista) || 0;
  if (prevista > 0) {
    return Math.min(Math.max(
      quantidadeExecutadaDoServico(etapa.etapa) / prevista * 100, 0), 100);
  }
  return Math.min(Math.max(Number(etapa.progresso) || 0, 0), 100);
}

// Reduz a foto antes de guardar, para não estourar o aparelho
function lerFotoReduzida(campoDaFoto, destino) {
  var arquivo = campoDaFoto.files && campoDaFoto.files[0];
  if (!arquivo) return;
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
      var fotoReduzida = tela.toDataURL("image/jpeg", 0.72);
      if (destino == "rdo") fotoPendenteDoRdo = fotoReduzida;
      else fotoPendenteDoConcreto = fotoReduzida;
      var previa = document.getElementById("previa-da-foto-" + destino);
      if (previa) { previa.src = fotoReduzida; previa.classList.remove("escondido"); }
    };
    imagem.src = leitor.result;
  };
  leitor.readAsDataURL(arquivo);
}

// Campo de foto com prévia da imagem escolhida
function campoDeFotoDaEngenharia(destino, rotulo) {
  return '<label class="campo-de-dois">' + rotulo +
    '<input type="file" accept="image/*" onchange="lerFotoReduzida(this, \'' +
    destino + '\')"></label>' +
    '<div class="campo-de-dois previa-da-foto"><img id="previa-da-foto-' +
    destino + '" class="escondido" alt="Foto escolhida"></div>';
}

// Atividades de um RDO, aceitando também o formato antigo
function atividadesDoRdo(relatorio) {
  if (relatorio && Array.isArray(relatorio.atividades) &&
      relatorio.atividades.length) return relatorio.atividades;
  if (!relatorio || (!relatorio.frente && !relatorio.servico)) return [];
  return [{ frente: relatorio.frente || "", servico: relatorio.servico || "",
    quantidade: Number(relatorio.quantidade) || 0,
    descricao: relatorio.descricaoDaAtividade || "" }];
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

// Último RDO guardado, para reaproveitar o cabeçalho da obra
function ultimoRdoRegistrado() {
  var relatorios = relatoriosDiariosDaObra();
  return relatorios.length ? relatorios[relatorios.length - 1] : {};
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

// Lista inicial do formulário, do último RDO ou do padrão
function listaInicialDoRdo(ultimo, campo, nomesPadrao, campoDoNome) {
  if (ultimo && Array.isArray(ultimo[campo]) && ultimo[campo].length) {
    return ultimo[campo];
  }
  return nomesPadrao.map(function (nome) {
    var item = { quantidade: 0 };
    item[campoDoNome] = nome;
    return item;
  });
}

// Linha editável de função ou equipamento, com quantidade
function linhaDaListaDoRdo(tipoDaLista, item, campoDoNome) {
  var nome = item[campoDoNome] || "";
  return '<div class="linha-da-lista-do-rdo" data-lista="' + tipoDaLista + '">' +
    '<input class="nome-do-item-do-rdo" value="' +
    escaparTexto(nome).replace(/"/g, "&quot;") +
    '" placeholder="Nome" aria-label="Nome">' +
    '<input class="quantidade-do-item-do-rdo" type="number" min="0" step="1" value="' +
    (Number(item.quantidade) || 0) +
    '" oninput="atualizarTotaisDoFormularioDoRdo()" aria-label="Quantidade">' +
    '<button type="button" class="botao-remover-linha-do-rdo" ' +
    'title="Remover linha" onclick="removerLinhaDoRdo(this)">×</button></div>';
}

// Bloco editável de efetivo ou equipamentos, com total
function blocoDaListaDoRdo(titulo, tipoDaLista, itens, campoDoNome, rotuloDoBotao) {
  return '<section class="campo-inteiro bloco-do-formulario-do-rdo">' +
    '<div class="cabecalho-do-bloco-do-rdo"><h2>' + titulo + '</h2>' +
    '<strong>Total: <span id="total-' + tipoDaLista + '-do-rdo">' +
    totalDaListaDoRdo(itens) + '</span></strong></div>' +
    '<div class="grade-da-lista-do-rdo" id="lista-' + tipoDaLista + '-do-rdo">' +
    itens.map(function (item) {
      return linhaDaListaDoRdo(tipoDaLista, item, campoDoNome);
    }).join("") + '</div>' +
    '<button type="button" class="botao-oval botao-adicionar-linha-do-rdo" ' +
    'onclick="adicionarLinhaDaListaDoRdo(\'' + tipoDaLista + '\', \'' +
    campoDoNome + '\')">' + rotuloDoBotao + '</button></section>';
}

// Adiciona linha em branco sem redesenhar o formulário
function adicionarLinhaDaListaDoRdo(tipoDaLista, campoDoNome) {
  var lista = document.getElementById("lista-" + tipoDaLista + "-do-rdo");
  if (!lista) return;
  var item = { quantidade: 0 };
  item[campoDoNome] = "";
  lista.insertAdjacentHTML("beforeend",
    linhaDaListaDoRdo(tipoDaLista, item, campoDoNome));
  lista.lastElementChild.querySelector(".nome-do-item-do-rdo").focus();
}

// Remove a linha clicada e acerta os totais
function removerLinhaDoRdo(botao) {
  var linha = botao.closest(".linha-da-lista-do-rdo, .linha-de-atividade-do-rdo");
  if (linha) linha.remove();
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

// Totais do formulário acompanham a digitação
function atualizarTotaisDoFormularioDoRdo() {
  [["efetivo-indireto", "efetivoIndireto"],
   ["efetivo-direto", "efetivoDireto"],
   ["equipamentos", "equipamentos"]].forEach(function (par) {
    var campoDoTotal = document.getElementById("total-" + par[0] + "-do-rdo");
    if (!campoDoTotal) return;
    campoDoTotal.textContent = totalDaListaDoRdo(
      lerListaDoFormularioDoRdo(par[0], "nome"));
  });
  var campoDosDias = document.getElementById("dias-decorridos-do-rdo");
  if (campoDosDias) {
    var dias = diasDecorridosDoRdo({
      data: textoDoCampoDaSeguranca("campo-data-do-rdo"),
      dataAssinaturaContrato:
        textoDoCampoDaSeguranca("campo-assinatura-contrato-do-rdo")
    });
    campoDosDias.value = dias === "" ? "" : dias + " dias";
  }
}

var contadorDeAtividadesDoRdo = 0;

// Linha de atividade por frente, alimentando o cronograma
function linhaDeAtividadeDoRdo(atividade) {
  contadorDeAtividadesDoRdo += 1;
  var numero = contadorDeAtividadesDoRdo;
  atividade = atividade || {};
  return '<div class="linha-de-atividade-do-rdo">' +
    campoComSugestoesDaAdministracao("campo-da-atividade-do-rdo",
      "campo-frente-da-atividade-" + numero, "Frente",
      "Ex.: Fundações", "frentesDoRdo", "", atividade.frente || "", true) +
    campoComSugestoesDaAdministracao("campo-da-atividade-do-rdo",
      "campo-servico-da-atividade-" + numero, "Serviço / etapa",
      "Mesmo nome da etapa do cronograma", "servicosDoRdo", "",
      atividade.servico || "", true) +
    '<label class="campo-da-atividade-do-rdo">Quantidade executada' +
    '<input class="quantidade-da-atividade-do-rdo" type="number" min="0" ' +
    'step="any" value="' + (Number(atividade.quantidade) || 0) + '"></label>' +
    '<label class="campo-da-atividade-do-rdo descricao-da-atividade-do-rdo">' +
    'Descrição da atividade<input class="texto-da-atividade-do-rdo" value="' +
    escaparTexto(atividade.descricao || "").replace(/"/g, "&quot;") +
    '" placeholder="O que foi realizado nesta frente"></label>' +
    '<button type="button" class="botao-remover-linha-do-rdo" ' +
    'title="Remover atividade" onclick="removerLinhaDoRdo(this)">×</button></div>';
}

// Adiciona outra atividade sem perder o formulário
function adicionarAtividadeDoRdo() {
  var lista = document.getElementById("lista-de-atividades-do-rdo");
  if (!lista) return;
  lista.insertAdjacentHTML("beforeend", linhaDeAtividadeDoRdo({}));
}

// Lê as atividades digitadas, só com algum campo preenchido
function lerAtividadesDoFormularioDoRdo() {
  return Array.from(document.querySelectorAll(".linha-de-atividade-do-rdo"))
    .map(function (linha) {
      var campos = linha.querySelectorAll("input");
      return { frente: campos[0].value.trim(),
        servico: campos[1].value.trim(),
        quantidade: parseFloat(campos[2].value) || 0,
        descricao: campos[3].value.trim() };
    }).filter(function (atividade) {
      return atividade.frente || atividade.servico || atividade.descricao;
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
      if (campo && par[1]) campo.value = par[1];
    });
    atualizarTotaisDoFormularioDoRdo();
    return;
  }
}

// Campo simples do cabeçalho, já com o valor reaproveitado
function campoDoCabecalhoDoRdo(classe, idDoCampo, rotulo, valor, tipo) {
  return '<label class="' + classe + '">' + rotulo +
    '<input id="' + idDoCampo + '" type="' + (tipo || "text") + '" value="' +
    escaparTexto(valor || "").replace(/"/g, "&quot;") + '"' +
    (tipo == "date" ? ' onchange="atualizarTotaisDoFormularioDoRdo()"' : "") +
    '></label>';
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
    { campo: "frentesDoRdo", nome: "Frente(s)",
      valorDoFiltro: function (linha) {
        return atividadesDoRdo(linha.registro).map(function (atividade) {
          return atividade.frente;
        }).filter(Boolean).join("; ");
      },
      valorDaOrdenacao: function (linha) {
        var atividades = atividadesDoRdo(linha.registro);
        return atividades.length ? atividades[0].frente : "";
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
    { campo: "quantidadeTotalDoRdo", nome: "Quantidade",
      valorDoFiltro: function (linha) {
        return atividadesDoRdo(linha.registro).reduce(function (total, a) {
          return total + (Number(a.quantidade) || 0);
        }, 0);
      },
      valorDaOrdenacao: function (linha) {
        return atividadesDoRdo(linha.registro).reduce(function (total, a) {
          return total + (Number(a.quantidade) || 0);
        }, 0);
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
    { campo: "fotoDoDia", nome: "Foto",
      valorDoFiltro: function (linha) {
        return linha.registro.foto ? "Com foto" : "Sem foto";
      },
      valorDaOrdenacao: function (linha) {
        return linha.registro.foto ? 1 : 0;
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
      { nome: "Quantidade executada", classeDaColuna: "coluna-de-entrada",
        classeDaLegenda: "cor-entrada", cor: "#2f9e6e",
        valorDoRegistro: function (relatorio) {
          return atividadesDoRdo(relatorio).reduce(function (total, a) {
            return total + (Number(a.quantidade) || 0);
          }, 0);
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
    cartaoDeBarrasDaAdministracao("Atividades por frente",
      somarAtividadesDoRdo("frente", function () { return 1; }),
      "barra-de-transferencia", "Nenhum RDO registrado ainda.", false) +
    cartaoDeBarrasDaAdministracao("Quantidade executada por serviço",
      somarAtividadesDoRdo("servico", function (a) {
        return Number(a.quantidade) || 0;
      }), "barra-de-entrada", "Nenhum serviço registrado ainda.", false) +
    desenharGraficoPorPeriodoDaAdministracao("Execução e chuva por período",
      grafico, "periodoDoGraficoDoRdo", "trocarPeriodoDoGraficoDoRdo",
      false) + "</div>";
}

function trocarPeriodoDoGraficoDoRdo(periodo) {
  estado.periodoDoGraficoDoRdo = periodo;
  desenharTela();
}

// Tela do RDO no modelo: cabeçalho, efetivo, atividades e foto
function desenharTelaDoRdo() {
  var ultimo = ultimoRdoRegistrado();
  var dias = diasDecorridosDoRdo({ data: dataDeHoje(),
    dataAssinaturaContrato: ultimo.dataAssinaturaContrato });
  return cabecalhoDaEngenharia("RDO — Relatório Diário de Obra",
      "gerarDashboardDoRdoEmPdf") + desenharPainelDoRdo() +
    '<div class="formulario-de-entrada formulario-da-seguranca formulario-do-rdo">' +
    '<h2 class="campo-inteiro titulo-do-bloco-do-rdo">Cabeçalho da obra</h2>' +
    '<label class="campo-de-dois">Data do RDO<input id="campo-data-do-rdo" type="date" value="' +
      dataDeHoje() + '" onchange="atualizarTotaisDoFormularioDoRdo()"></label>' +
    '<label class="campo-de-dois">Nº do RDO<input value="' +
      proximoNumeroDoRdo() + '" readonly></label>' +
    campoComSugestoesDaAdministracao("campo-de-dois", "campo-cliente-do-rdo",
      "Cliente", "Quem contratou a obra", "clientesDoRdo", "",
      ultimo.cliente || "", true) +
    campoComSugestoesDaAdministracao("campo-de-dois", "campo-local-do-rdo",
      "Local", "Cidade / local da obra", "locaisDoRdo", "",
      ultimo.local || "", true) +
    campoComSugestoesDaAdministracao("campo-descricao", "campo-obra-do-rdo",
      "Obra", "Nome único da obra", "obrasDoRdo",
      "preencherCabecalhoDoRdoPelaObra()", ultimo.obra || "", true) +
    campoComSugestoesDaAdministracao("campo-de-dois", "campo-contrato-do-rdo",
      "Contrato nº", "Número do contrato", "contratosDoRdo", "",
      ultimo.contrato || "", true) +
    '<h2 class="campo-inteiro titulo-do-bloco-do-rdo">Informações contratuais</h2>' +
    campoDoCabecalhoDoRdo("campo-de-dois", "campo-assinatura-contrato-do-rdo",
      "Data de assinatura do contrato", ultimo.dataAssinaturaContrato, "date") +
    campoDoCabecalhoDoRdo("campo-de-dois", "campo-conclusao-contratual-do-rdo",
      "Data da conclusão contratual", ultimo.dataConclusaoContratual, "date") +
    campoDoCabecalhoDoRdo("campo-de-dois", "campo-ordem-inicio-do-rdo",
      "Data da ordem de início definitiva", ultimo.dataOrdemInicio, "date") +
    campoDoCabecalhoDoRdo("campo-de-dois", "campo-mobilizacao-do-rdo",
      "Data da mobilização", ultimo.dataMobilizacao, "date") +
    '<label class="campo-de-dois">Dias decorridos<input id="dias-decorridos-do-rdo" readonly value="' +
      (dias === "" ? "" : dias + " dias") + '"></label>' +
    campoComSugestoesDaAdministracao("campo-de-dois",
      "campo-conferido-do-rdo", "Quem conferiu", "Quem conferiu o dia",
      "conferentesDoRdo", "", ultimo.conferidoPor || "", true) +
    '<h2 class="campo-inteiro titulo-do-bloco-do-rdo">Representantes</h2>' +
    campoComSugestoesDaAdministracao("campo-de-dois",
      "campo-gestor-contratual-do-rdo", "Gestor contratual",
      "Nome do gestor", "representantesDoRdo", "",
      ultimo.gestorContratual || "", true) +
    campoComSugestoesDaAdministracao("campo-de-dois",
      "campo-engenheiro-residente-do-rdo", "Engenheiro residente",
      "Nome do engenheiro", "representantesDoRdo", "",
      ultimo.engenheiroResidente || "", true) +
    campoComSugestoesDaAdministracao("campo-de-dois",
      "campo-gestor-cliente-do-rdo", "Gestor do cliente",
      "Nome do gestor do cliente", "representantesDoRdo", "",
      ultimo.gestorCliente || "", true) +
    campoComSugestoesDaAdministracao("campo-de-dois",
      "campo-representantes-cliente-do-rdo", "Representantes do cliente",
      "Nomes dos representantes", "representantesDoRdo", "",
      ultimo.representantesCliente || "", true) +
    blocoDaListaDoRdo("Efetivo do dia — mão de obra indireta",
      "efetivo-indireto",
      listaInicialDoRdo(ultimo, "efetivoIndireto",
        funcoesIndiretasPadraoDoRdo, "funcao"), "funcao", "＋ Adicionar função") +
    blocoDaListaDoRdo("Efetivo do dia — mão de obra direta",
      "efetivo-direto",
      listaInicialDoRdo(ultimo, "efetivoDireto",
        funcoesDiretasPadraoDoRdo, "funcao"), "funcao", "＋ Adicionar função") +
    blocoDaListaDoRdo("Efetivo — equipamentos", "equipamentos",
      listaInicialDoRdo(ultimo, "equipamentos",
        equipamentosPadraoDoRdo, "equipamento"), "equipamento",
      "＋ Adicionar equipamento") +
    '<section class="campo-inteiro bloco-do-formulario-do-rdo">' +
    '<div class="cabecalho-do-bloco-do-rdo"><h2>Descrição das atividades realizadas</h2></div>' +
    '<div id="lista-de-atividades-do-rdo">' + linhaDeAtividadeDoRdo({}) +
    '</div><button type="button" class="botao-oval botao-adicionar-linha-do-rdo" ' +
    'onclick="adicionarAtividadeDoRdo()">＋ Adicionar atividade</button></section>' +
    '<label class="campo-de-dois">Chuva do dia (mm)<input id="campo-chuva-do-rdo" type="number" min="0" step="any" value="0"></label>' +
    campoDeSelecaoDaEngenharia("campo-de-dois", "campo-situacao-do-rdo",
      "Situação do dia", ["Trabalhado", "Parcial", "Parado"], "Trabalhado") +
    '<label class="campo-descricao">Pendência<input id="campo-pendencia-do-rdo" placeholder="O que ficou pendente"></label>' +
    '<label class="campo-descricao">Observações da contratada<textarea id="campo-observacoes-contratada-do-rdo" rows="3" placeholder="Observações do dia"></textarea></label>' +
    '<label class="campo-descricao">Observações do cliente<textarea id="campo-observacoes-cliente-do-rdo" rows="3" placeholder="Observações do cliente"></textarea></label>' +
    campoDeFotoDaEngenharia("rdo", "Foto do dia") +
    '<label class="campo-descricao">Legenda da foto<input id="campo-legenda-foto-do-rdo" placeholder="Principal atividade da foto"></label>' +
    '<h2 class="campo-inteiro titulo-do-bloco-do-rdo">Assinaturas</h2>' +
    campoComSugestoesDaAdministracao("campo-de-dois",
      "campo-responsavel-contratada-do-rdo", "Responsável da contratada",
      "Quem assina pela contratada", "representantesDoRdo", "",
      ultimo.responsavelContratada || ultimo.engenheiroResidente || "", true) +
    campoComSugestoesDaAdministracao("campo-de-dois",
      "campo-responsavel-cliente-do-rdo", "Responsável do cliente",
      "Quem assina pelo cliente", "representantesDoRdo", "",
      ultimo.responsavelCliente || ultimo.gestorCliente || "", true) +
    '<label class="campo-descricao">Visto<input id="campo-visto-do-rdo" placeholder="Visto do responsável"></label>' +
    '<button class="botao-registrar botao-registrar-no-fim" onclick="registrarRdo()">Registrar RDO</button>' +
    "</div>" +
    "<p>O RDO alimenta sozinho o Cronograma, o Controle Pluviométrico " +
    "e a galeria de Fotos.</p>" + desenharTabelaDoRdo();
}

// Registra o RDO completo, com a foto já reduzida
function registrarRdo() {
  var data = textoDoCampoDaSeguranca("campo-data-do-rdo");
  var atividades = lerAtividadesDoFormularioDoRdo();
  if (!data || !atividades.length) {
    alert("Informe a data e pelo menos uma atividade do RDO.");
    return;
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
    frente: primeira.frente, servico: primeira.servico,
    quantidade: primeira.quantidade,
    conferidoPor: textoDoCampoDaSeguranca("campo-conferido-do-rdo"),
    pendencia: textoDoCampoDaSeguranca("campo-pendencia-do-rdo"),
    observacoesContratada:
      textoDoCampoDaSeguranca("campo-observacoes-contratada-do-rdo"),
    observacoesCliente:
      textoDoCampoDaSeguranca("campo-observacoes-cliente-do-rdo"),
    chuvaMm: numeroDoCampoDaAdministracao("campo-chuva-do-rdo"),
    situacaoDoDia: textoDoCampoDaSeguranca("campo-situacao-do-rdo"),
    foto: fotoPendenteDoRdo,
    legendaDaFoto: textoDoCampoDaSeguranca("campo-legenda-foto-do-rdo"),
    responsavelContratada:
      textoDoCampoDaSeguranca("campo-responsavel-contratada-do-rdo"),
    responsavelCliente:
      textoDoCampoDaSeguranca("campo-responsavel-cliente-do-rdo"),
    visto: textoDoCampoDaSeguranca("campo-visto-do-rdo"),
    dataEHora: new Date().toISOString()
  });
  try {
    salvarRegistrosDaAdministracao("relatoriosDiariosDaObra", relatorios);
  } catch (erro) {
    alert("Não coube no aparelho. Tente uma foto menor.");
    return;
  }
  fotoPendenteDoRdo = "";
  desenharTela();
}

// Tabela editável dos RDOs, com gerar documento dos selecionados
function desenharTabelaDoRdo() {
  return desenharTabelaDaSeguranca({
    titulo: "RDOs registrados", tabela: "rdosObra",
    registros: relatoriosDiariosDaObra(), colunas: colunasDoRdo(),
    classeDeSelecao: "selecao-do-rdo", idDoBotaoGerar: "botao-gerar-do-rdo",
    rotuloDoBotaoGerar: "Gerar RDO",
    aoGerar: "gerarDocumentosDoRdoSelecionados()",
    aoGerarPlanilhaEmBranco: "gerarPlanilhaEmBrancoDoRdo()",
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
      var quantidadeTotal = atividades.reduce(function (total, a) {
        return total + (Number(a.quantidade) || 0);
      }, 0);
      return '<td class="celula-de-quantidade">' +
        numeroDoRdoDoRegistro(relatorio, posicao) + "</td>" +
        celulaDeDataDaSeguranca(relatorio, posicao, "data", editar) +
        celulaDeTextoDaSeguranca(relatorio, posicao, "obra", editar) +
        celulaDeTextoDaSeguranca(relatorio, posicao, "cliente", editar) +
        "<td>" + escaparTexto(textoDaColuna("frente")) + "</td>" +
        "<td>" + escaparTexto(textoDaColuna("servico")) + "</td>" +
        '<td class="celula-de-quantidade">' + quantidadeTotal + "</td>" +
        '<td class="celula-de-quantidade">' +
        totalDoEfetivoDoRdo(relatorio) + "</td>" +
        '<td class="celula-de-quantidade">' +
        totalDaListaDoRdo(relatorio.equipamentos) + "</td>" +
        celulaDeTextoDaSeguranca(relatorio, posicao, "conferidoPor", editar) +
        celulaDeNumeroDaSeguranca(relatorio, posicao, "chuvaMm", editar) +
        celulaDeSelecaoDaSeguranca(relatorio, posicao, "situacaoDoDia",
          ["Trabalhado", "Parcial", "Parado"], editar) +
        "<td>" + (relatorio.foto
          ? '<img class="miniatura-da-foto" src="' + relatorio.foto + '" alt="Foto do RDO">'
          : "Sem foto") + "</td>";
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
function tabelaImpressaDaListaDoRdo(titulo, lista, campoDoNome, emBranco) {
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
  var linhas = itens.map(function (item) {
    return "<tr><td>" + valorImpressoDoRdo(item[campoDoNome], false) +
      '</td><td class="quantidade-impressa-do-rdo">' +
      (emBranco ? linhaPontilhadaDoRdo()
        : (Number(item.quantidade) || 0)) + "</td></tr>";
  }).join("");
  return '<table class="tabela-impressa-do-rdo"><thead><tr><th colspan="2">' +
    titulo + "</th></tr></thead><tbody>" + linhas +
    '<tr class="total-impresso-do-rdo"><td>Total</td>' +
    '<td class="quantidade-impressa-do-rdo">' +
    (emBranco ? linhaPontilhadaDoRdo() : totalDaListaDoRdo(lista)) +
    "</td></tr></tbody></table>";
}

// Atividades impressas, agrupadas pela frente
function atividadesImpressasDoRdo(relatorio, emBranco) {
  if (emBranco) {
    return [1, 2, 3].map(function () {
      return '<h3 class="frente-impressa-do-rdo">' +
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
  var frentes = [];
  atividades.forEach(function (atividade) {
    var frente = atividade.frente || "Atividades";
    if (frentes.indexOf(frente) == -1) frentes.push(frente);
  });
  return frentes.map(function (frente) {
    return '<h3 class="frente-impressa-do-rdo">' + escaparTexto(frente) +
      "</h3><ul class=\"atividades-impressas-do-rdo\">" +
      atividades.filter(function (a) {
        return (a.frente || "Atividades") == frente;
      }).map(function (atividade) {
        var texto = atividade.descricao || atividade.servico || "";
        var quantidade = Number(atividade.quantidade) || 0;
        return "<li>" + escaparTexto(texto) +
          (quantidade ? " — quantidade executada: " + quantidade : "") +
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
  var fotos = [];
  if (relatorio.foto) fotos.push({ foto: relatorio.foto,
    legenda: relatorio.legendaDaFoto || relatorio.servico ||
      "Principal atividade do dia" });
  carregarRegistrosDaAdministracao("concretagensRegistradas")
    .forEach(function (concretagem) {
      if (concretagem.foto && concretagem.data == relatorio.data) {
        fotos.push({ foto: concretagem.foto,
          legenda: "Concretagem — " +
            (concretagem.estrutura || concretagem.local || "") });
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
    ? listaInicialDoRdo({}, "efetivoIndireto",
        funcoesIndiretasPadraoDoRdo, "funcao") : relatorio.efetivoIndireto;
  var efetivoDireto = emBranco
    ? listaInicialDoRdo({}, "efetivoDireto",
        funcoesDiretasPadraoDoRdo, "funcao") : relatorio.efetivoDireto;
  var equipamentos = emBranco
    ? listaInicialDoRdo({}, "equipamentos",
        equipamentosPadraoDoRdo, "equipamento") : relatorio.equipamentos;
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
      "equipamento", emBranco) +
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
    '<h3 class="frente-impressa-do-rdo">Observações da contratada</h3>' +
    '<div class="observacao-impressa-do-rdo">' +
    (emBranco ? linhaPontilhadaDoRdo() + linhaPontilhadaDoRdo()
      : textoImpressoComQuebras(relatorio.observacoesContratada ||
          relatorio.pendencia || "")) + "</div>" +
    '<h3 class="frente-impressa-do-rdo">Observações do cliente</h3>' +
    '<div class="observacao-impressa-do-rdo">' +
    (emBranco ? linhaPontilhadaDoRdo() + linhaPontilhadaDoRdo()
      : textoImpressoComQuebras(relatorio.observacoesCliente || "")) +
    "</div>" +
    '<h2 class="faixa-impressa-do-rdo">Registro fotográfico das principais atividades</h2>' +
    '<div class="fotos-impressas-do-rdo">' +
    fotosImpressasDoRdo(relatorio, emBranco) + "</div>" +
    '<h2 class="faixa-impressa-do-rdo">Assinaturas</h2>' +
    '<div class="assinaturas-impressas-do-rdo">' +
    '<div class="assinatura-impressa-do-rdo"><div class="linha-da-assinatura-do-rdo"></div>' +
    "<p>Responsável da contratada: " +
    valorImpressoDoRdo(relatorio.responsavelContratada, emBranco) +
    "</p><p>Data: " + dataImpressa(relatorio.data) +
    " · Visto: " + valorImpressoDoRdo(relatorio.visto, emBranco) +
    "</p></div>" +
    '<div class="assinatura-impressa-do-rdo"><div class="linha-da-assinatura-do-rdo"></div>' +
    "<p>Responsável do cliente: " +
    valorImpressoDoRdo(relatorio.responsavelCliente, emBranco) +
    "</p><p>Data: " + (emBranco ? linhaPontilhadaDoRdo()
      : dataImpressa(relatorio.data)) + "</p></div></div></article>";
}

// Imprime o RDO de cada registro selecionado na tabela
function gerarDocumentosDoRdoSelecionados() {
  var relatorios = relatoriosDiariosDaObra();
  var posicoes = Array.from(
    document.querySelectorAll(".selecao-do-rdo:checked"))
    .map(function (caixa) { return parseInt(caixa.value); })
    .filter(function (posicao) { return relatorios[posicao]; });
  if (!posicoes.length) return;
  imprimirFolhasDaSeguranca("RDO — Relatório Diário de Obra",
    posicoes.map(function (posicao) {
      return documentoDoRdo(relatorios[posicao], posicao, false);
    }), "impressao-do-rdo");
}

// RDO em branco no modelo, com linhas pontilhadas
function gerarPlanilhaEmBrancoDoRdo() {
  imprimirFolhasDaSeguranca("RDO — Relatório Diário de Obra",
    [documentoDoRdo({}, 0, true)], "impressao-do-rdo");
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
      { titulo: "Atividades por frente", cor: "#2f7df6",
        itens: somarAtividadesDoRdo("frente", function () { return 1; }) },
      { titulo: "Quantidade executada por serviço", cor: "#2f9e6e",
        itens: somarAtividadesDoRdo("servico", function (a) {
          return Number(a.quantidade) || 0;
        }) }
    ],
    grafico: { titulo: "Execução e chuva por período",
      dados: gruposPorPeriodoDaAdministracao(
        relatorios, "data", "periodoDoGraficoDoRdo", [
          { nome: "Quantidade executada", cor: "#2f9e6e",
            valorDoRegistro: function (r) {
              return atividadesDoRdo(r).reduce(function (total, a) {
                return total + (Number(a.quantidade) || 0);
              }, 0);
            } },
          { nome: "Chuva (mm)", cor: "#2f7df6",
            valorDoRegistro: function (r) {
              return Number(r.chuvaMm) || 0; } }
        ]) },
    tituloDaTabela: "RDOs registrados",
    cabecalhosDaTabela: ["Nº", "Data", "Obra", "Frente(s)", "Serviço(s)",
      "Quantidade", "Efetivo", "Equipamentos", "Chuva (mm)", "Situação"],
    linhasDaTabela: relatorios.map(function (r, posicao) {
      var atividades = atividadesDoRdo(r);
      function textos(campo) {
        return atividades.map(function (a) { return a[campo]; })
          .filter(Boolean).join("; ");
      }
      return "<tr><td>" + numeroDoRdoDoRegistro(r, posicao) + "</td><td>" +
        formatarData(r.data) + "</td><td>" + escaparTexto(r.obra || "") +
        "</td><td>" + escaparTexto(textos("frente")) + "</td><td>" +
        escaparTexto(textos("servico")) + "</td><td>" +
        atividades.reduce(function (total, a) {
          return total + (Number(a.quantidade) || 0);
        }, 0) + "</td><td>" + totalDoEfetivoDoRdo(r) + "</td><td>" +
        totalDaListaDoRdo(r.equipamentos) + "</td><td>" +
        (Number(r.chuvaMm) || 0) + "</td><td>" +
        escaparTexto(r.situacaoDoDia || "") + "</td></tr>";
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
    if (relatorio.foto) fotos.push({
      data: relatorio.data, frente: relatorio.frente, fonte: "rdo",
      posicaoDoRegistro: posicao, origem: "RDO",
      nome: relatorio.legendaDaFoto || relatorio.servico ||
        relatorio.frente || "Foto do RDO",
      foto: relatorio.foto
    });
  });
  carregarRegistrosDaAdministracao("concretagensRegistradas")
    .forEach(function (concretagem, posicao) {
      if (concretagem.foto) fotos.push({
        data: concretagem.data, fonte: "concreto",
        posicaoDoRegistro: posicao, origem: "Concreto",
        frente: concretagem.estrutura || concretagem.local,
        nome: concretagem.estrutura || concretagem.local ||
          "Foto da concretagem",
        foto: concretagem.foto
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
  return foto.fonte + ":" + foto.posicaoDoRegistro;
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
      if (fotosSelecionadas[fonte + ":" + posicao]) {
        registro.foto = "";
        mudou = true;
      }
    });
    if (mudou) salvarRegistrosDaAdministracao(chaves[fonte], registros);
  });
  fotosSelecionadas = {};
  desenharTela();
}

// Baixa a foto com nome pela origem, nome e data
function baixarFoto(posicao, evento) {
  if (evento) evento.stopPropagation();
  var foto = fotosDaObra()[posicao];
  if (!foto) return;
  var nomeDoArquivo = (foto.origem + "-" + foto.nome + "-" +
    (foto.data || "")).toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".jpg";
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
    colunaDeTextoDaSeguranca("frente", "Frente / Estrutura"),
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
          "<span>" + escaparTexto(foto.origem) + " · " +
          formatarData(foto.data) + "</span></figcaption></figure>";
      }).join("") + "</div>";
  }
  return caminhoDasPastasDasFotos() + conteudo;
}

// Tela de fotos em pastas por ano, mês e dia
function desenharTelaDeFotos() {
  var fotos = fotosDaObra();
  var porFrente = somarRegistrosDaAdministracao(fotos, "frente",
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
      { rotulo: "Frentes com foto", valor: porFrente.length }
    ]) + '<div class="grade-do-painel">' +
    cartaoDeBarrasDaAdministracao("Fotos por frente", porFrente,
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
    escaparTexto(foto.origem) + " · " + formatarData(foto.data) +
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
      { rotulo: "Frentes com foto", valor: String(
          somarRegistrosDaAdministracao(fotos, "frente",
            function () { return 1; }).length) }
    ],
    paineis: [
      { titulo: "Fotos por frente", cor: "#2f7df6",
        itens: somarRegistrosDaAdministracao(fotos, "frente",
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
