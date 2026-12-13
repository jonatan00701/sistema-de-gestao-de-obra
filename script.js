// Estado da tela: qual área ou módulo está aberto
var estado = {
  tela: "inicio", filtroDeTipo: "todos", buscaNoEstoque: "",
  filtrosDasTabelas: { entradas: {}, saidas: {}, estoque: {}, transferencias: {}, ferramentas: {}, abastecimentos: {} },
  ordenacaoDasTabelas: {
    entradas: { campo: "data", crescente: false },
    saidas: { campo: "data", crescente: false },
    transferencias: { campo: "data", crescente: false },
    ferramentas: { campo: "dataEntrega", crescente: false },
    abastecimentos: { campo: "data", crescente: false },
    estoque: { campo: null, crescente: true }
  },
  menuDeFiltroAberto: null, sugestoesAbertas: false, periodoDoGrafico: "semana",
  filtroDeVeiculoDoAbastecimento: "todos",
  filtroDeCombustivelDoAbastecimento: "todos", buscaNoAbastecimento: "",
  periodoDoGraficoDoAbastecimento: "semana"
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
    descricao: "EPI, permissão de trabalho e treinamentos",
    modulos: [
      { tela: "ficha-de-epi", nome: "Ficha de EPI", icone: "▤", descricao: "Entrega de equipamentos por colaborador" },
      { tela: "permissao-de-trabalho", nome: "Permissão de trabalho", icone: "▦", descricao: "Autorizações para atividades de risco" }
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
  var todosOsItens = carregarItens();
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

  html += desenharGraficoPorPeriodo(movimentos) + "</div>";

  // Lista completa dos materiais, com os filtros estilo Excel da tabela
  var colunas = colunasDoEstoque();
  var itensDaTabela = filtrarEOrdenarLinhas("estoque", itens, colunas);
  html += '<table class="tabela-de-estoque">' +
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
  return html + "</tbody></table>";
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
function registrarMovimento(tipoDoMovimento, descricao, quantidade, colaborador, unidade, valorUnitario, tipoDoMaterial, codigo, obraDeDestino, responsavel, obraDeOrigem) {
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
    dataEHora: new Date().toISOString()
  });
  localStorage.setItem("movimentosDoEstoque", JSON.stringify(movimentos));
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
  var sugestoes = carregarItens()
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
  var larguras = JSON.parse(localStorage.getItem("largurasDasColunas") || "{}");
  html += '<table class="tabela-de-estoque"><colgroup><col style="width:36px">';
  colunas.forEach(function (coluna) {
    var campoDaAlca = coluna.campoDaAlca || coluna.campo;
    var chaveDaLargura = "entradas-" + campoDaAlca;
    html += '<col data-coluna="' + chaveDaLargura + '"' +
      (larguras[chaveDaLargura] ? ' style="width:' + larguras[chaveDaLargura] + 'px"' : "") + ">";
  });
  html += "</colgroup>" +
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
      "<td>" + formatarDinheiro(entrada.quantidade * (entrada.valorUnitario || 0)) + "</td>" +
      "<td>" + data + "</td></tr>";
  });
  return html + "</tbody></table>";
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

// Adiciona um tipo ou unidade novo na lista
function adicionarNaLista(qualLista) {
  var nome = prompt(qualLista == "tipos" ? "Nome do novo tipo:" : "Sigla da nova unidade:");
  if (!nome) return;
  nome = nome.trim().toUpperCase();
  var lista = qualLista == "tipos" ? carregarTipos() : carregarUnidades();
  if (lista.indexOf(nome) != -1) { alert("Isso já existe na lista."); return; }
  lista.push(nome);
  localStorage.setItem(qualLista == "tipos" ? "tiposDeMaterial" : "unidadesDeMedida", JSON.stringify(lista));
  desenharTela();
}

// Remove o tipo ou unidade selecionado no formulário
function removerDaLista(qualLista, campo) {
  var selecionado = document.getElementById(campo).value;
  if (!confirm("Remover " + selecionado + " da lista?")) return;
  var lista = (qualLista == "tipos" ? carregarTipos() : carregarUnidades())
    .filter(function (itemDaLista) { return itemDaLista != selecionado; });
  localStorage.setItem(qualLista == "tipos" ? "tiposDeMaterial" : "unidadesDeMedida", JSON.stringify(lista));
  desenharTela();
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
    document.removeEventListener("mousemove", aoArrastar);
    document.removeEventListener("mouseup", aoSoltar);
    localStorage.setItem("larguraDaBarra", parseInt(barraLateral.style.width));
  }
  document.addEventListener("mousemove", aoArrastar);
  document.addEventListener("mouseup", aoSoltar);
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
      return ordenacao.crescente ? comparacao : -comparacao;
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
          '" onmousedown="arrastarColuna(event, this)"></span>'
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
    document.removeEventListener("mousemove", aoArrastar);
    document.removeEventListener("mouseup", aoSoltar);
    var larguras = JSON.parse(localStorage.getItem("largurasDasColunas") || "{}");
    larguras[alca.dataset.coluna] = parseInt(coluna.style.width);
    localStorage.setItem("largurasDasColunas", JSON.stringify(larguras));
  }
  document.addEventListener("mousemove", aoArrastar);
  document.addEventListener("mouseup", aoSoltar);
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
  if (!dataDevolucao && quantidade > saldoDoItem(item)) {
    alert("Quantidade maior que o saldo: só há " + saldoDoItem(item) + " " + item.unidade + " de " + item.descricao + ".");
    return;
  }
  if (!dataDevolucao) item.saida += quantidade;
  salvarItens(itens);
  var linhaDaEntrada = buscarNaTabelaDeEntradas(item.codigo);
  registrarMovimento("saida", item.descricao, quantidade, colaborador,
    linhaDaEntrada ? linhaDaEntrada.unidade : item.unidade,
    linhaDaEntrada ? linhaDaEntrada.valorUnitario : item.valorUnitario,
    linhaDaEntrada ? linhaDaEntrada.tipoDoMaterial : item.tipo,
    item.codigo);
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
  html += '<table class="tabela-de-estoque">' +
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
      "<td>" + formatarDinheiro(saida.quantidade * valorUnitarioPeloCodigo(saida)) + "</td>" +
      '<td><input value="' + (saida.colaborador || "") +
      '" data-posicao="' + posicao + '" data-campo="colaborador" onchange="editarSaida(this)"></td>' +
      "<td>" + data + "</td></tr>";
  });
  return html + "</tbody></table>";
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
  if (campoEditado.dataset.campo == "colaborador") {
    saida.colaborador = campoEditado.value.trim();
  } else {
    var novaQuantidade = parseFloat(campoEditado.value) || 0;
    if (item) item.saida += novaQuantidade - saida.quantidade;
    saida.quantidade = novaQuantidade;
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
      return itemAtual.descricao.toLowerCase() == saida.descricao.toLowerCase();
    })[0];
    if (item) item.saida -= saida.quantidade;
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
    { chave: "semana", nome: "Semana", dias: 7, agruparPor: "dia" },
    { chave: "quinzena", nome: "Quinzena", dias: 15, agruparPor: "dia" },
    { chave: "mes", nome: "Mês", dias: 31, agruparPor: "dia" },
    { chave: "semestre", nome: "Semestre", dias: 182, agruparPor: "mes" },
    { chave: "ano", nome: "Ano", dias: 365, agruparPor: "mes" }
  ];
  var periodo = periodos.filter(function (item) {
    return item.chave == estado.periodoDoGrafico;
  })[0];

  var hoje = new Date();
  hoje.setHours(23, 59, 59, 999);
  var inicio = new Date(hoje);
  if (periodo.chave == "mes") {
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
    if (periodo.agruparPor == "dia") {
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
      '<div class="coluna-de-entrada" title="Entradas: ' + formatarDinheiro(grupo.entrada) +
      '" style="height:' + Math.round(grupo.entrada / maiorValor * 100) + '%"></div>' +
      '<div class="coluna-de-saida" title="Saídas: ' + formatarDinheiro(grupo.saida) +
      '" style="height:' + Math.round(grupo.saida / maiorValor * 100) + '%"></div>' +
      '<div class="coluna-de-transferencia" title="Transferências: ' + formatarDinheiro(grupo.transferencia) +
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
  colunas.forEach(function (coluna) {
    var chaveDaLargura = tabela + "-" + (coluna.campoDaAlca || coluna.campo);
    html += '<col data-coluna="' + chaveDaLargura + '"' +
      (larguras[chaveDaLargura] ? ' style="width:' + larguras[chaveDaLargura] + 'px"' : "") + ">";
  });
  return html + "</colgroup>";
}

// Botões de exportar a tabela para Excel ou PDF
function botoesDeExportar(tabela) {
  return '<button class="botao-exportar" onclick="exportarParaExcel(\'' + tabela + '\')">Exportar Excel</button>' +
    '<button class="botao-exportar" onclick="exportarParaPdf(\'' + tabela + '\')">Exportar PDF</button>';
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
  var colunasEstoque = colunasDoEstoque();
  return {
    titulo: "Estoque",
    colunas: colunasEstoque,
    linhas: filtrarEOrdenarLinhas("estoque", carregarItens(), colunasEstoque)
  };
}

// Exporta para Excel de verdade: arquivo .xlsx montado na hora
function exportarParaExcel(tabela) {
  var dados = dadosDaTabela(tabela);
  var linhas = [dados.colunas.map(function (coluna) { return coluna.nome; })];
  dados.linhas.forEach(function (linha) {
    linhas.push(dados.colunas.map(function (coluna) {
      // Código é texto, para o Excel não comer os zeros da frente
      return coluna.campo == "codigo" || coluna.campo == "notaFiscal"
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
function exportarParaPdf(tabela) {
  var dados = dadosDaTabela(tabela);
  var html = "<html><head><title>" + dados.titulo + "</title><style>" +
    "@page{size:landscape;margin:12mm}" +
    "body{font-family:Arial,sans-serif;margin:0}h1{font-size:20px}" +
    "table{width:100%;border-collapse:collapse;font-size:12px;table-layout:fixed}" +
    "th,td{border:1px solid #999;padding:6px 8px;text-align:left;overflow-wrap:anywhere}" +
    "th{background:#eee}</style></head><body><h1>" + dados.titulo + "</h1><table><thead><tr>" +
    dados.colunas.map(function (coluna) { return "<th>" + coluna.nome + "</th>"; }).join("") +
    "</tr></thead><tbody>" +
    dados.linhas.map(function (linha) {
      return "<tr>" + dados.colunas.map(function (coluna) {
        return "<td>" + coluna.valorDoFiltro(linha) + "</td>";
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
  var nome = prompt("Nome da obra:");
  if (!nome) return;
  nome = nome.trim();
  var obras = carregarObras();
  if (obras.indexOf(nome) != -1) { alert("Essa obra já está na lista."); return; }
  obras.push(nome);
  salvarObras(obras);
  desenharTela();
}

// Remove uma obra da lista suspensa, perguntando qual
function removerObra() {
  var obras = carregarObras();
  if (obras.length == 0) { alert("Nenhuma obra cadastrada ainda."); return; }
  var nome = prompt("Qual obra quer remover?\n" + obras.join("\n"),
    document.getElementById("campo-obra-de-destino").value.trim() ||
    document.getElementById("campo-obra-de-origem").value.trim());
  if (!nome) return;
  nome = nome.trim();
  if (obras.indexOf(nome) == -1) { alert("Essa obra não está na lista."); return; }
  if (!confirm("Remover " + nome + " da lista de obras?")) return;
  salvarObras(carregarObras().filter(function (obra) { return obra != nome; }));
  desenharTela();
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
    '<label class="campo-de-dois">Obra de origem<input id="campo-obra-de-origem" list="obras-cadastradas" placeholder="De onde está saindo"></label>' +
    '<label class="campo-de-dois">Obra de destino<input id="campo-obra-de-destino" list="obras-cadastradas" placeholder="Para qual obra vai">' +
    '<datalist id="obras-cadastradas">' +
    carregarObras().map(function (obra) { return '<option value="' + obra + '">'; }).join("") +
    "</datalist></label>" +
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
  if (!dataDevolucao && quantidade > saldoDoItem(item)) {
    alert("Quantidade maior que o saldo: só há " + saldoDoItem(item) + " " + item.unidade + " de " + item.descricao + ".");
    return;
  }
  if (!dataDevolucao) item.saida += quantidade;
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
  html += '<table class="tabela-de-estoque">' +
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
      "<td>" + formatarDinheiro(transferencia.quantidade * valorUnitarioPeloCodigo(transferencia)) + "</td>" +
      '<td><input value="' + String(transferencia.obraDeOrigem || "").replace(/"/g, "&quot;") +
      '" data-posicao="' + posicao + '" data-campo="obraDeOrigem" onchange="editarTransferencia(this)"></td>' +
      '<td><input value="' + String(transferencia.obraDeDestino || "").replace(/"/g, "&quot;") +
      '" data-posicao="' + posicao + '" data-campo="obraDeDestino" onchange="editarTransferencia(this)"></td>' +
      '<td><input value="' + String(transferencia.responsavel || "").replace(/"/g, "&quot;") +
      '" data-posicao="' + posicao + '" data-campo="responsavel" onchange="editarTransferencia(this)"></td>' +
      "<td>" + data + "</td></tr>";
  });
  return html + "</tbody></table>";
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
  if (!dataDevolucao && quantidade > saldoDoItem(item)) {
    alert("Quantidade maior que o saldo: só há " + saldoDoItem(item) + " " + item.unidade + " de " + item.descricao + ".");
    return;
  }
  if (!dataDevolucao) item.saida += quantidade;
  salvarItens(itens);
  var linhaDaEntrada = buscarNaTabelaDeEntradas(item.codigo);
  var entregas = carregarEntregasDeFerramentas();
  entregas.push({
    descricao: item.descricao,
    codigo: item.codigo || "",
    tipoDoMaterial: linhaDaEntrada ? linhaDaEntrada.tipoDoMaterial : item.tipo,
    unidade: linhaDaEntrada ? linhaDaEntrada.unidade : item.unidade,
    quantidade: quantidade,
    valorUnitario: linhaDaEntrada ? linhaDaEntrada.valorUnitario : item.valorUnitario,
    colaborador: colaborador,
    dataEntrega: dataEntrega,
    situacao: dataDevolucao ? "devolvida" : "emprestada",
    dataDevolucao: dataDevolucao || ""
  });
  salvarEntregasDeFerramentas(entregas);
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
  html += '<table class="tabela-de-estoque">' +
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
      "<td>" + formatarDinheiro(valorUnitarioPeloCodigo(entrega)) + "</td>" +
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
  return html + "</tbody></table>";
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
  } else if (campoEditado.dataset.campo == "dataDevolucao") {
    var novaData = campoEditado.value;
    var itemDaData = itemDaEntrega(itens, entrega);
    if (novaData && entrega.situacao != "devolvida") {
      if (itemDaData) itemDaData.saida -= entrega.quantidade;
      entrega.situacao = "devolvida";
    } else if (!novaData && entrega.situacao == "devolvida") {
      if (itemDaData && entrega.quantidade > saldoDoItem(itemDaData)) {
        alert("Quantidade maior que o saldo: só há " + saldoDoItem(itemDaData) +
          " " + itemDaData.unidade + " de " + itemDaData.descricao + ".");
        desenharTela();
        return;
      }
      if (itemDaData) itemDaData.saida += entrega.quantidade;
      entrega.situacao = "emprestada";
    }
    entrega.dataDevolucao = novaData;
  } else {
    entrega[campoEditado.dataset.campo] = campoEditado.value.trim();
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
    { chave: "semana", nome: "Semana", dias: 7, agruparPor: "dia" },
    { chave: "quinzena", nome: "Quinzena", dias: 15, agruparPor: "dia" },
    { chave: "mes", nome: "Mês", dias: 31, agruparPor: "dia" },
    { chave: "semestre", nome: "Semestre", dias: 182, agruparPor: "mes" },
    { chave: "ano", nome: "Ano", dias: 365, agruparPor: "mes" }
  ];
  var periodo = periodos.filter(function (item) {
    return item.chave == estado.periodoDoGraficoDoAbastecimento;
  })[0] || periodos[0];
  var hoje = new Date();
  hoje.setHours(23, 59, 59, 999);
  var inicio = new Date(hoje);
  if (periodo.chave == "mes") {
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
    if (periodo.agruparPor == "dia") {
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
    var quando = new Date(String(registro.abastecimento.data || "") + "T12:00:00");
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
      '<div class="coluna-de-abastecimento" title="Gasto: ' +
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
  desenharTela();
}

// Remove o combustível selecionado no formulário
function removerCombustivel() {
  var selecionado = document.getElementById("campo-combustivel").value;
  if (!selecionado || !confirm("Remover " + selecionado + " da lista?")) return;
  var combustiveis = carregarCombustiveis().filter(function (combustivel) {
    return combustivel != selecionado;
  });
  localStorage.setItem("combustiveis", JSON.stringify(combustiveis));
  desenharTela();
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
  abastecimentos.push({
    data: document.getElementById("campo-data-do-abastecimento").value || dataDeHoje(),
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
  html += '<table class="tabela-de-estoque">' +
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
      "<td>" + formatarDinheiro(valorTotalDoAbastecimento(abastecimento)) + "</td>" +
      campoDeNumero(abastecimento, posicao, "quilometragem") +
      "<td>" + (consumo == null ? "—" : formatarNumero(consumo, 2)) + "</td>" +
      campoDeTexto(abastecimento, posicao, "responsavel") +
      campoDeTexto(abastecimento, posicao, "posto") +
      campoDeTexto(abastecimento, posicao, "notaFiscal") +
      campoDeTexto(abastecimento, posicao, "observacao") +
      "</tr>";
  });
  return html + "</tbody></table>";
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
      '<span class="valores">' + formatarDinheiro(grupo.gasto) + "</span></div>";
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
  "obrasCadastradas", "entregasDeFerramentas", "abastecimentos", "combustiveis"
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
    if (chave == "moedaDoSistema" || chave == "larguraDaBarra") return true;
    try { JSON.parse(arquivo.dados[chave]); return true; }
    catch (erro) { return false; }
  });
}

// Abre o arquivo de dados e substitui os dados deste computador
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
    if (!confirm("Substituir os dados deste computador pelos do arquivo?")) return;
    chavesDosDados.forEach(function (chave) {
      if (chave in arquivo.dados) localStorage.setItem(chave, arquivo.dados[chave]);
      else localStorage.removeItem(chave);
    });
    aplicarLarguraDaBarra();
    desenharTela();
    alert("Dados abertos. O sistema já está com os dados do arquivo.");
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
  var itens = carregarItens().filter(function (item) {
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
      '<span class="valores">' + formatarDinheiro(grupo.entrada) + "<br>" +
      formatarDinheiro(grupo.saida) + "<br>" +
      formatarDinheiro(grupo.transferencia) + "</span></div>";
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
  carregarItens().forEach(function (item) {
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
