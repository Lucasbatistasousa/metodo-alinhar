/**
 * MÉTODO A.L.I.N.H.A.R — Painel para criar o questionário de cada empresa
 * ----------------------------------------------------------------
 * Cada empresa tem o seu formulário e a sua planilha. Para cada empresa,
 * o script cria uma pasta no Google Drive com:
 *   - o formulário com as 84 afirmações (e nome/WhatsApp opcionais no fim);
 *   - a planilha de respostas, já com as abas "Resultados" (pontuação de
 *     cada pessoa) e "Resumo" (médias do grupo, que é o que a empresa recebe).
 *
 * INSTALAÇÃO (uma vez só, logado na conta Google do Ricardo):
 *   1. Crie uma planilha nova no Google Planilhas e dê o nome "Painel ALINHAR".
 *   2. Menu Extensões → Apps Script.
 *   3. Apague o conteúdo que vem pronto, cole este arquivo inteiro e salve (Ctrl+S).
 *   4. Volte para a planilha e recarregue a página (F5).
 *      Aparece o menu "ALINHAR" ao lado de "Ajuda".
 *
 * USO (para cada empresa):
 *   ALINHAR → Criar formulário de empresa → digite o nome → OK.
 *   Na primeira vez, o Google pede autorização: aceite.
 *   Os links ficam na aba "Empresas" do painel.
 *
 * Perguntas: "Protocolo Único" do documento do método (84 afirmações,
 * 12 por letra). Todas são positivas: quanto MAIOR a nota, MAIS alinhado.
 * Colunas da aba Respostas: A = Data/hora, B:CG = as 84 afirmações,
 * CH = Nome e CI = WhatsApp (opcionais, para devolutiva individual).
 */

// Só para quem roda pelo editor, sem o painel: troque o nome e execute
// "criarFormularioEmpresa".
var EMPRESA = 'Nome da empresa';

// E-mail para pedidos de exclusão de dados (aparece no formulário).
var EMAIL_CONTATO = 'ricardo.psicologonr1@gmail.com';

// Abaixo de quantas respostas o Resumo não mostra médias (protege o anonimato).
var MINIMO_RESPOSTAS = 5;

var ESCALA = ['0 - Nunca', '1 - Raramente', '2 - Às vezes', '3 - Frequentemente', '4 - Sempre'];

var LETRAS = [
  {
    titulo: 'A — Autoconhecimento',
    itens: [
      'Eu entendo por que ajo como ajo',
      'Eu reconheço meus padrões de comportamento',
      'Eu sei identificar minhas crenças limitantes',
      'Eu entendo minhas reações emocionais',
      'Eu tenho clareza sobre meus pontos fortes',
      'Eu reconheço minhas fraquezas',
      'Eu sei o que me motiva',
      'Eu entendo o que me trava',
      'Eu percebo quando estou no automático',
      'Eu reflito antes de agir',
      'Eu sei o que preciso mudar',
      'Eu assumo responsabilidade pelas minhas atitudes'
    ]
  },
  {
    titulo: 'L — Liberdade Emocional',
    itens: [
      'Eu controlo minhas emoções em momentos difíceis',
      'Eu não ajo por impulso',
      'Eu identifico o que estou sentindo',
      'Eu não guardo emoções negativas por muito tempo',
      'Eu sei lidar com frustrações',
      'Eu não sou dominado pela ansiedade',
      'Eu consigo manter equilíbrio emocional',
      'Eu não reajo de forma exagerada',
      'Eu consigo me acalmar sozinho',
      'Eu não carrego mágoas por longos períodos',
      'Eu consigo perdoar',
      'Eu não tomo decisões no calor da emoção'
    ]
  },
  {
    titulo: 'I — Identidade Restaurada',
    itens: [
      'Eu sei quem eu sou',
      'Eu me sinto seguro comigo mesmo',
      'Eu não dependo da aprovação dos outros',
      'Eu me posiciono com firmeza',
      'Eu me valorizo',
      'Eu sei meus valores',
      'Eu não me comparo constantemente',
      'Eu não me diminuo',
      'Eu me sinto suficiente',
      'Eu sustento minhas decisões',
      'Eu não mudo quem sou para agradar',
      'Eu tenho clareza do meu papel na vida'
    ]
  },
  {
    titulo: 'N — Norte e Direção',
    itens: [
      'Eu sei para onde minha vida está indo',
      'Eu tenho objetivos claros',
      'Eu tenho metas definidas',
      'Eu tenho planejamento',
      'Eu organizo meu tempo',
      'Eu tomo decisões com base no meu futuro',
      'Eu tenho foco',
      'Eu sei o que é prioridade',
      'Eu não vivo perdido',
      'Eu tenho disciplina',
      'Eu sigo um plano',
      'Eu consigo manter direção'
    ]
  },
  {
    titulo: 'H — Harmonia Interior',
    itens: [
      'Eu sinto paz interna',
      'Eu não vivo em conflito interno',
      'Eu tenho equilíbrio emocional',
      'Eu me sinto estável',
      'Eu tenho clareza mental',
      'Eu não me sinto dividido',
      'Eu tenho controle interno',
      'Eu não vivo em confusão',
      'Eu me sinto centrado',
      'Eu consigo lidar com pressão',
      'Eu tenho estabilidade',
      'Eu me sinto bem comigo mesmo'
    ]
  },
  {
    titulo: 'A — Alinhamento Relacional',
    itens: [
      'Meus relacionamentos são saudáveis',
      'Eu sei dizer não',
      'Eu estabeleço limites',
      'Eu me comunico bem',
      'Eu não dependo emocionalmente',
      'Eu escolho bem as pessoas',
      'Eu não repito padrões negativos',
      'Eu não aceito menos do que mereço',
      'Eu me posiciono nas relações',
      'Eu não me anulo',
      'Eu tenho relações equilibradas',
      'Eu não vivo conflitos constantes'
    ]
  },
  {
    titulo: 'R — Realização com Propósito',
    itens: [
      'Eu sinto que minha vida tem propósito',
      'Eu estou em crescimento',
      'Eu vejo progresso',
      'Eu realizo o que planejo',
      'Eu executo minhas decisões',
      'Eu mantenho constância',
      'Eu não me sinto travado',
      'Eu avanço na vida',
      'Eu produzo resultados',
      'Eu tenho disciplina de execução',
      'Eu construo algo sólido',
      'Eu me sinto realizado'
    ]
  }
];

// ---------- Painel (menu na planilha) ----------

// Cria o menu "ALINHAR" quando a planilha do painel é aberta.
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('ALINHAR')
    .addItem('Criar formulário de empresa', 'criarPeloPainel')
    .addToUi();
}

function criarPeloPainel() {
  var ui = SpreadsheetApp.getUi();
  var resposta = ui.prompt('Novo formulário',
    'Nome da empresa (ou "Atendimento individual"):', ui.ButtonSet.OK_CANCEL);
  if (resposta.getSelectedButton() !== ui.Button.OK) return;
  var nome = resposta.getResponseText().trim();
  if (!nome) {
    ui.alert('Digite o nome da empresa.');
    return;
  }

  var painel = SpreadsheetApp.getActiveSpreadsheet();
  var aba = abaEmpresas_(painel);
  var jaExiste = aba.getLastRow() > 1 && aba.getRange(2, 1, aba.getLastRow() - 1, 1).getValues()
    .some(function (linha) { return String(linha[0]).toLowerCase() === nome.toLowerCase(); });
  if (jaExiste && ui.alert('Já existe um formulário para "' + nome + '"',
      'Quer criar outro mesmo assim?', ui.ButtonSet.YES_NO) !== ui.Button.YES) {
    return;
  }

  painel.toast('Criando o formulário de ' + nome + '... (pode levar até 1 minuto)', 'ALINHAR', -1);
  var r;
  try {
    r = criarFormulario_(nome);
  } catch (e) {
    painel.toast('Não deu certo desta vez.', 'ALINHAR', 3);
    ui.alert('Não foi possível criar o formulário',
      'O Google demorou para responder. Nada ficou pela metade: é só clicar de novo em ' +
      'ALINHAR → Criar formulário de empresa.\n\nDetalhe técnico: ' + e.message, ui.ButtonSet.OK);
    return;
  }
  aba.appendRow([nome, new Date(), r.linkParticipantes, r.planilha, r.editarFormulario, r.pasta]);
  painel.toast('Pronto!', 'ALINHAR', 3);

  ui.alert('Formulário criado: ' + nome,
    'Link para enviar aos participantes:\n' + r.linkParticipantes + '\n\n' +
    'Todos os links (formulário, planilha de respostas e pasta) ficaram ' +
    'na aba "Empresas" deste painel.', ui.ButtonSet.OK);
}

// Aba onde o painel guarda a lista de empresas e os links.
function abaEmpresas_(painel) {
  var aba = painel.getSheetByName('Empresas');
  if (aba) return aba;
  aba = painel.getSheets()[0];
  if (aba.getLastRow() > 0) aba = painel.insertSheet('Empresas', 0);
  else aba.setName('Empresas');
  aba.getRange(1, 1, 1, 6).setValues([[
    'Empresa', 'Criado em', 'Link para os participantes',
    'Planilha de respostas', 'Editar formulário', 'Pasta no Drive'
  ]]).setFontWeight('bold');
  aba.setFrozenRows(1);
  aba.setColumnWidth(1, 200);
  aba.setColumnWidth(2, 130);
  aba.getRange('B:B').setNumberFormat('dd/mm/yyyy hh:mm');
  return aba;
}

// ---------- Uso pelo editor (sem o painel) ----------

function criarFormularioEmpresa() {
  if (!EMPRESA || EMPRESA === 'Nome da empresa') {
    throw new Error('Troque o nome da empresa na linha "var EMPRESA" antes de executar.');
  }
  var r = criarFormulario_(EMPRESA);
  Logger.log('Empresa: ' + EMPRESA);
  Logger.log('Formulário (para editar): ' + r.editarFormulario);
  Logger.log('Link para os participantes: ' + r.linkParticipantes);
  Logger.log('Planilha de respostas: ' + r.planilha);
}

// ---------- Criação do formulário e da planilha ----------

// Repete uma etapa quando o Google responde com falha passageira
// (ex.: "O serviço Planilhas apresentou falha ao acessar o documento").
function tentar_(etapa) {
  for (var tentativa = 1; ; tentativa++) {
    try {
      return etapa();
    } catch (e) {
      if (tentativa >= 4) throw e;
      Utilities.sleep(3000 * tentativa);
      SpreadsheetApp.flush();
    }
  }
}

// Cria tudo; se der erro no meio, manda para a lixeira o que já tinha sido
// criado, para não sobrar formulário ou planilha pela metade.
function criarFormulario_(empresa) {
  var criados = [];
  try {
    return montarTudo_(empresa, criados);
  } catch (e) {
    criados.forEach(function (id) {
      try { DriveApp.getFileById(id).setTrashed(true); } catch (ignorado) {
        try { DriveApp.getFolderById(id).setTrashed(true); } catch (ignorado2) {}
      }
    });
    throw e;
  }
}

function montarTudo_(empresa, criados) {
  var form = FormApp.create('Método A.L.I.N.H.A.R — ' + empresa);
  criados.push(form.getId());
  form.setTitle('Método A.L.I.N.H.A.R — Mapeamento de alinhamento');

  form.setDescription(
    empresa + '\n\n' +
    'Este questionário é uma ferramenta de autoconhecimento do Método A.L.I.N.H.A.R, ' +
    'criado pelo psicólogo Ricardo Edivin Barreto (CRP 04/66272).\n\n' +
    'São 84 afirmações, divididas em 7 dimensões. Para cada uma, marque com que ' +
    'frequência ela acontece na sua vida hoje:\n' +
    '0 = Nunca · 1 = Raramente · 2 = Às vezes · 3 = Frequentemente · 4 = Sempre\n\n' +
    'Não existe resposta certa ou errada: responda com sinceridade, pensando no seu dia a dia. ' +
    'Leva cerca de 10 minutos.\n\n' +
    'Importante: este mapeamento não tem validação científica e não substitui uma ' +
    'avaliação psicológica.\n\n' +
    'Privacidade: a empresa recebe apenas as médias do grupo, nunca as respostas de uma pessoa. ' +
    'No final, você pode deixar nome e WhatsApp, se quiser uma devolutiva individual com o Ricardo. ' +
    'Isso é opcional: sem eles, sua resposta é anônima.'
  );
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false); // não exige login no Google
  form.setAllowResponseEdits(false);
  form.setProgressBar(true);
  form.setConfirmationMessage(
    'Obrigado por responder! Suas respostas serão usadas na devolutiva do Método A.L.I.N.H.A.R. ' +
    'Se quiser conversar sobre o resultado, fale com o Ricardo pelo WhatsApp (34) 99128-0640.'
  );

  // Uma seção por letra, cada uma com uma grade de 12 afirmações
  LETRAS.forEach(function (letra, i) {
    if (i > 0) form.addPageBreakItem().setTitle(letra.titulo);
    form.addGridItem()
      .setTitle(letra.titulo)
      .setHelpText('Parte ' + (i + 1) + ' de 7. ' +
        '0 = Nunca · 1 = Raramente · 2 = Às vezes · 3 = Frequentemente · 4 = Sempre')
      .setRows(letra.itens)
      .setColumns(ESCALA)
      .setRequired(true); // exige uma resposta em cada linha
  });

  // Última parte, opcional: contato para devolutiva individual.
  // Fica depois das afirmações para não mudar as colunas B:CG da planilha.
  form.addPageBreakItem()
    .setTitle('Devolutiva individual (opcional)')
    .setHelpText(
      'Se quiser conversar com o Ricardo sobre o seu resultado, deixe seu nome e WhatsApp. ' +
      'Se preferir ficar anônimo, deixe em branco e clique em Enviar.\n\n' +
      'Ao preencher, você autoriza o psicólogo Ricardo Edivin Barreto a usar suas respostas ' +
      'para entrar em contato e fazer sua devolutiva individual. Esses dados não são ' +
      'repassados à empresa. Para pedir a exclusão, escreva para ' + EMAIL_CONTATO + '.');
  form.addTextItem().setTitle('Nome').setRequired(false);
  form.addTextItem()
    .setTitle('WhatsApp')
    .setHelpText('Com DDD. Exemplo: (34) 99999-9999')
    .setRequired(false);

  // Planilha de respostas
  var planilha = SpreadsheetApp.create('Método A.L.I.N.H.A.R — ' + empresa + ' — Respostas');
  criados.push(planilha.getId());
  form.setDestination(FormApp.DestinationType.SPREADSHEET, planilha.getId());
  SpreadsheetApp.flush();
  Utilities.sleep(2000);

  tentar_(function () {
    planilha.getSheets().forEach(function (aba) {
      if (aba.getFormUrl()) aba.setName('Respostas');
    });
    ajustarSeparador_(planilha);
  });
  tentar_(function () { montarResultados_(planilha); });
  SpreadsheetApp.flush();
  Utilities.sleep(2000);
  tentar_(function () { montarResumo_(planilha, empresa); });
  tentar_(function () {
    planilha.getSheets().forEach(function (aba) {
      if (!aba.getFormUrl() && ['Resumo', 'Resultados'].indexOf(aba.getName()) < 0) {
        planilha.deleteSheet(aba); // remove a "Página1" vazia
      }
    });
  });

  // Junta formulário e planilha numa pasta com o nome da empresa
  var pasta = DriveApp.createFolder('Método A.L.I.N.H.A.R — ' + empresa);
  criados.push(pasta.getId());
  DriveApp.getFileById(form.getId()).moveTo(pasta);
  DriveApp.getFileById(planilha.getId()).moveTo(pasta);

  return {
    linkParticipantes: form.getPublishedUrl(),
    editarFormulario: form.getEditUrl(),
    planilha: planilha.getUrl(),
    pasta: pasta.getUrl()
  };
}

// Colunas de cada letra na aba Respostas (A = Data/hora; CH = Nome; CI = WhatsApp)
var COLUNAS = ['B:M', 'N:Y', 'Z:AK', 'AL:AW', 'AX:BI', 'BJ:BU', 'BV:CG'];
var LINHAS = 500; // quantas respostas a aba Resultados comporta

// Funções terminadas em _ são internas e não aparecem na lista "Executar".

// Separador de argumentos das fórmulas: planilhas em português usam ";",
// em inglês usam ",". As fórmulas abaixo são escritas com "," e convertidas aqui.
var SEP = ',';
function ajustarSeparador_(planilha) {
  SEP = /^(en|ja|zh|ko|th|he)/.test(planilha.getSpreadsheetLocale()) ? ',' : ';';
}
function f_(formula) {
  return formula.replace(/,/g, SEP); // nenhuma fórmula tem vírgula dentro de texto
}

function faixa_(ref) {
  return 'IFS(' + ref + '<=12,"Crítico",' + ref + '<=24,"Alto desalinhamento",' +
    ref + '<=36,"Instável",TRUE,"Alinhado")';
}

// Aba Resultados: uma linha por pessoa, com a soma de cada letra (0 a 48),
// a faixa_ de cada letra e a letra com menor pontuação.
function montarResultados_(planilha) {
  var antiga = planilha.getSheetByName('Resultados');
  if (antiga) planilha.deleteSheet(antiga); // permite repetir a etapa
  var aba = planilha.insertSheet('Resultados');
  var letrasCol = ['B', 'C', 'D', 'E', 'F', 'G', 'H'];
  var titulos = ['Data'];
  LETRAS.forEach(function (l) { titulos.push(l.titulo); });
  LETRAS.forEach(function (l) { titulos.push('Faixa ' + l.titulo.split(' — ')[1]); });
  titulos.push('Menor área', 'Nome', 'WhatsApp');
  aba.getRange(1, 1, 1, titulos.length).setValues([titulos]).setFontWeight('bold');

  // Importante: o Forms INSERE uma linha nova na aba Respostas a cada resposta,
  // e isso faria referências como Respostas!A2 "escorregarem" para A3.
  // Por isso as fórmulas leem colunas inteiras com INDEX(...; ROW()), que
  // sempre pega a mesma linha desta aba.
  var formulas = [];
  for (var r = 2; r <= LINHAS + 1; r++) {
    var linha = ['=IF(INDEX(Respostas!$A:$A,ROW())="","",INDEX(Respostas!$A:$A,ROW()))'];
    COLUNAS.forEach(function (c) {
      var p = c.split(':');
      linha.push('=IF($A' + r + '="","",SUMPRODUCT(VALUE(LEFT(INDEX(Respostas!$' +
        p[0] + ':$' + p[1] + ',ROW(),0),1))))');
    });
    letrasCol.forEach(function (c) {
      linha.push('=IF(' + c + r + '="","",' + faixa_(c + r) + ')');
    });
    linha.push('=IF(B' + r + '="","",INDEX($B$1:$H$1,1,MATCH(MIN(B' + r + ':H' + r +
      '),B' + r + ':H' + r + ',0)))');
    linha.push('=IF($A' + r + '="","",INDEX(Respostas!$CH:$CH,ROW())&"")');
    linha.push('=IF($A' + r + '="","",INDEX(Respostas!$CI:$CI,ROW())&"")');
    formulas.push(linha);
  }
  aba.getRange(2, 1, LINHAS, titulos.length).setFormulas(
    formulas.map(function (linha) { return linha.map(f_); }));
  aba.setFrozenRows(1);
  aba.getRange(2, 1, LINHAS, 1).setNumberFormat('dd/mm/yyyy hh:mm');
}

// Aba Resumo: médias do grupo, para a devolutiva à empresa.
function montarResumo_(planilha, empresa) {
  var antiga = planilha.getSheetByName('Resumo');
  if (antiga) planilha.deleteSheet(antiga); // permite repetir a etapa
  var aba = planilha.insertSheet('Resumo', 0);
  var fim = LINHAS + 1;
  aba.getRange('A1:B2').setValues([
    ['Empresa', empresa],
    ['Respostas', '']
  ]);
  aba.getRange('B2').setFormula(f_('=COUNT(Resultados!B2:B' + fim + ')'));
  aba.getRange('A4:C4').setValues([['Dimensão', 'Média (0 a 48)', 'Faixa']]);

  var letrasCol = ['B', 'C', 'D', 'E', 'F', 'G', 'H'];
  aba.getRange(5, 1, 7, 1).setValues(LETRAS.map(function (l) { return [l.titulo]; }));
  var linhas = LETRAS.map(function (l, i) {
    var r = 5 + i;
    return [
      '=IF($B$2<' + MINIMO_RESPOSTAS + ',"Poucas respostas",ROUND(AVERAGE(Resultados!' +
        letrasCol[i] + '2:' + letrasCol[i] + fim + '),1))',
      '=IF(ISNUMBER(B' + r + '),' + faixa_('B' + r) + ',"")'
    ].map(f_);
  });
  aba.getRange(5, 2, 7, 2).setFormulas(linhas);
  aba.getRange('A13:B13').setValues([['Menor área do grupo', '']]);
  aba.getRange('B13').setFormula(
    f_('=IF(COUNT(B5:B11)=0,"",INDEX(A5:A11,MATCH(MIN(B5:B11),B5:B11,0)))'));
  aba.getRange('A15').setValue(
    'Médias só aparecem com ' + MINIMO_RESPOSTAS + ' respostas ou mais, para ninguém ser identificado. ' +
    'Para a empresa, envie só esta aba (Arquivo → Baixar → PDF), nunca as respostas individuais ' +
    'nem os nomes e WhatsApp da aba Resultados.');
  aba.getRange('A1:A2').setFontWeight('bold');
  aba.getRange('A4:C4').setFontWeight('bold');
  aba.getRange('A13').setFontWeight('bold');
  aba.setColumnWidth(1, 240);
  aba.setColumnWidth(2, 150);
  aba.setColumnWidth(3, 170);
}

// Refaz as abas Resultados e Resumo de uma planilha de respostas já criada
// (por exemplo, se alguém apagar uma delas sem querer). Cole o link da
// planilha abaixo e execute "refazerAbas" pelo editor.
var LINK_PLANILHA = '';

function refazerAbas() {
  var planilha = SpreadsheetApp.openByUrl(LINK_PLANILHA);
  var resumo = planilha.getSheetByName('Resumo');
  var empresa = resumo ? resumo.getRange('B1').getValue() : planilha.getName();
  ['Resultados', 'Resumo'].forEach(function (nome) {
    var aba = planilha.getSheetByName(nome);
    if (aba) planilha.deleteSheet(aba);
  });
  ajustarSeparador_(planilha);
  montarResultados_(planilha);
  montarResumo_(planilha, empresa);
  Logger.log('Abas refeitas em: ' + planilha.getUrl());
}
