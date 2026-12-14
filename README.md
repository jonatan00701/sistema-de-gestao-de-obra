# Sistema de Gestão de Obra

Sistema para organizar a rotina de uma obra em um só lugar, reunindo as planilhas de Administração, Engenharia, Segurança e Almoxarifado. Feito em HTML, CSS e JavaScript puro, sem servidor: é só abrir o `index.html` no navegador.

Os módulos conversam entre si para os registros não divergirem: entregar um EPI pela requisição baixa o estoque e lança na ficha do colaborador; registrar o RDO alimenta o cronograma, o controle pluviométrico e a galeria de fotos.

Cada área tem identidade visual própria, combinando com o seu tema, e o sistema segue o modo claro ou noturno do dispositivo.

## Áreas e módulos

### Administração
- **Caixa da obra** — entradas e saídas por mês, em grade mensal
- **Recibos** — modelo de recibo para assinar
- **Refeições** — almoço e café por colaborador

### Engenharia
- **RDO** — Relatório Diário de Obra, com registro e exportação para Excel em um clique, fotos incluídas
- **Rastreabilidade do Concreto** — concretagem, corpos de prova e rompimentos
- **Cronograma** — gráfico de Gantt com o avanço vindo dos RDOs
- **Controle Pluviométrico** — chuva e dias parados vindos dos RDOs
- **Fotos** — galeria dos RDOs e do concreto

### Segurança
- **Ficha de EPI** — entrega de equipamentos por colaborador
- **Requisição de EPI** — papel do TST para buscar EPI no almoxarifado
- **Ordem de serviço** — riscos e regras da função, assinados pelo colaborador
- **Análise Preliminar de Risco (APR)** — riscos e medidas de controle antes da atividade
- **DDS** — Diálogo Diário de Segurança com lista de presença
- **Controle de ASO** — vencimento dos exames emitidos pela clínica
- **Treinamentos** — validade e reciclagem dos treinamentos
- **CAT** — comunicações de acidente de trabalho
- **Documentos da empresa** — controle de PGR, PCMSO, LTCAT e PPP

### Almoxarifado
- **Estoque** — saldo e valor de cada material
- **Entrada** — cadastrar material e somar entrada
- **Saída** — retirada de material por colaborador
- **Ferramentas** — termo de entrega de ferramentas
- **Abastecimento** — controle de combustível dos veículos
- **Transferência** — materiais entre obras

## Como usar

1. Abra o `index.html` no navegador.
2. Escolha uma área e depois um módulo.
3. Os dados ficam salvos no navegador. Em **Meus dados**, dá para salvar um arquivo de backup com tudo e abrir esse arquivo em outro computador.

## Documentos e exportações

As telas geram documentos para imprimir e assinar (ficha de EPI, ordem de serviço, APR, requisição, recibos, termos) e exportam planilhas em Excel e PDF, seguindo os modelos usados na obra.
