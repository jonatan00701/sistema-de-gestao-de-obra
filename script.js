// Estado da tela: qual área ou módulo está aberto
var estado = {
  tela: "inicio", filtroDeTipo: "todos", buscaNoEstoque: "",
  filtrosDasTabelas: { entradas: {}, saidas: {}, estoque: {}, transferencias: {}, ferramentas: {}, abastecimentos: {}, requisicoesEpi: {}, fichaEpi: {}, ordensServico: {}, analisesRisco: {}, permissoesTrabalho: {}, dialogosSeguranca: {}, asos: {}, treinamentos: {}, comunicacoesAcidente: {}, documentosEmpresa: {} },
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
    estoque: { campo: null, crescente: true }
  },
  menuDeFiltroAberto: null, sugestoesAbertas: false, periodoDoGrafico: "semana",
  filtroDeVeiculoDoAbastecimento: "todos",
  filtroDeCombustivelDoAbastecimento: "todos", buscaNoAbastecimento: "",
  periodoDoGraficoDoAbastecimento: "semana",
  periodoDoGraficoDaCat: "semana"
};
var elementoPrincipal = document.getElementById("principal");

// As quatro áreas da obra e os módulos de cada uma,
// vindos das planilhas de referência
var areas = [
  {
    tela: "administracao", nome: "Administração", icone: "▭",
    descricao: "Caixa, orçamento, recibos e medições",
    modulos: [
      { tela: "caixa-da-obra", nome: "Caixa da obra", icone: "▤", descricao: "Entradas e saídas por mês" },
      { tela: "orcamento", nome: "Orçamento", icone: "▦", descricao: "Custos previstos da obra" },
      { tela: "recibos", nome: "Recibos", icone: "▧", descricao: "Modelo de recibo com valor por extenso" },
      { tela: "medicao", nome: "Medição", icone: "▨", descricao: "Relatório de medição dos serviços" },
      { tela: "refeicoes", nome: "Refeições", icone: "▩", descricao: "Almoço e café por colaborador" }
    ]
  },
  {
    tela: "engenharia", nome: "Engenharia", icone: "△",
    descricao: "Cronograma, concretagem e projetos",
    modulos: [
      { tela: "cronograma", nome: "Cronograma", icone: "▤", descricao: "Etapas e prazos do projeto" },
      { tela: "concretagem", nome: "Concretagem", icone: "▦", descricao: "Rastreio e rompimentos de corpos de prova" },
      { tela: "solicitacoes-de-compra", nome: "Solicitações de compra", icone: "▧", descricao: "Pedidos, status e atrasos" }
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

// Desenha a tela atual dentro do <main id="principal"> de index.html.
function desenharTela() {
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
  { codigo: "BRL", nome: "Real (R$)" },
  { codigo: "USD", nome: "Dólar (US$)" },
  { codigo: "EUR", nome: "Euro (€)" },
  { codigo: "GBP", nome: "Libra (£)" },
  { codigo: "ARS", nome: "Peso argentino ($)" },
  { codigo: "PYG", nome: "Guarani (₲)" }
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
    var novaLargura = Math.max(60, larguraInicial + eventoDoArrasto.clientX - posicaoInicial);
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

// Larguras das colunas de uma tabela, com as salvas no aparelho
function desenharColunasDaTabela(tabela, colunas, temColunaDeSelecao) {
  var larguras = JSON.parse(localStorage.getItem("largurasDasColunas") || "{}");
  var html = "<colgroup>" + (temColunaDeSelecao ? '<col style="width:36px">' : "");
  colunas.forEach(function (coluna, posicao) {
    var chaveDaLargura = tabela + "-" + (coluna.campoDaAlca || coluna.campo);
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
    documentosEmpresa: { titulo: "Documentos da empresa", chave: "documentosDaEmpresa", colunas: colunasDosDocumentosDaEmpresa }
  };
  if (tabelasDaSeguranca[tabela]) {
    var definicao = tabelasDaSeguranca[tabela];
    var colunasDaSeguranca = definicao.colunas();
    var linhasDaSeguranca = filtrarEOrdenarLinhas(tabela,
      carregarRegistrosDaSeguranca(definicao.chave).map(function (registro, posicao) {
        return { registro: registro, posicao: posicao };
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
      return coluna.campo == "codigo" || coluna.campo == "notaFiscal" || coluna.campo == "matricula" || coluna.campo == "ca"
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

// Sugestões de obras: vazio mostra todas, digitando filtra pelo começo
function mostrarSugestoesDeObra(idDoCampo) {
  var campo = document.getElementById(idDoCampo);
  var lista = document.getElementById(idDoCampo + "-sugestoes");
  if (!campo || !lista) return;
  var obras = carregarObras();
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
    return '<button type="button" onmousedown="event.preventDefault(); ' +
      "escolherSugestaoDeObra('" + idDoCampo + "', '" +
      encodeURIComponent(obra).replace(/'/g, "%27") + '\')">' +
      escaparTexto(obra) + "</button>";
  }).join("");
  lista.classList.remove("escondido");
}

// Fecha a lista de sugestões de obras
function fecharSugestoesDeObra(idDoCampo) {
  var lista = document.getElementById(idDoCampo + "-sugestoes");
  if (lista) lista.classList.add("escondido");
}

// Clicar na sugestão preenche o campo da obra e fecha a lista
function escolherSugestaoDeObra(idDoCampo, obra) {
  document.getElementById(idDoCampo).value = decodeURIComponent(obra);
  fecharSugestoesDeObra(idDoCampo);
}

// Campo da obra com lista suspensa própria das obras cadastradas
function campoDaObra(idDoCampo, rotulo, textoDeExemplo) {
  return '<label class="campo-de-dois campo-da-obra">' + rotulo +
    '<input id="' + idDoCampo + '" autocomplete="off" placeholder="' + textoDeExemplo + '"' +
    ' onfocus="mostrarSugestoesDeObra(\'' + idDoCampo + '\')"' +
    ' oninput="mostrarSugestoesDeObra(\'' + idDoCampo + '\')"' +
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
  "comunicacoesDeAcidente", "documentosDaEmpresa", "nomeDaEmpresa"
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

// Número repetido de ordem ou APR nova ganha o próximo da sequência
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
    "obrasCadastradas", "combustiveis"];
  var camposDeNumero = { ordensDeServico: "numeroDaOrdem",
    analisesDeRisco: "numeroDaApr" };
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
  var linhasBase = configuracao.registros.map(function (registro, posicao) {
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
    "numeroDaOrdem", "numeroDaApr"];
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
function imprimirFolhasDaSeguranca(titulo, paginas) {
  var html = "<html><head><title>" + titulo + "</title>" +
    '<link rel="stylesheet" href="style.css"></head>' +
    '<body class="impressao-de-folha">' + paginas.map(function (pagina) {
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
    "asos", "treinamentos", "comunicacoesDeAcidente"];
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
