/**
 * MÉTODO A.L.I.N.H.A.R — cria o questionário no Google Forms
 * ----------------------------------------------------------------
 * Como usar (uma vez só, logado na conta Google do Ricardo):
 *   1. Abra https://script.google.com e clique em "Novo projeto".
 *   2. Apague o conteúdo que vem pronto e cole este arquivo inteiro.
 *   3. Na lista de funções lá em cima, escolha "criarFormularioAlinhar"
 *      e clique em "Executar". Autorize o acesso quando o Google pedir.
 *   4. Abra "Registro de execução": aparecem os links do formulário
 *      (edição e resposta) e da planilha de respostas.
 *
 * Perguntas: "Protocolo Único" do documento do método (84 afirmações,
 * 12 por letra). Todas são positivas: quanto MAIOR a nota, MAIS alinhado.
 * A ordem das colunas na planilha bate com o PLANILHA.md
 * (A = Data/hora, B = Empresa, C:CH = as 84 afirmações).
 */

// Edite esta lista com os nomes das empresas antes de cada palestra
// (ou depois, direto no Forms). A primeira opção serve para atendimento individual.
var EMPRESAS = ['Atendimento individual', 'Empresa exemplo 1', 'Empresa exemplo 2'];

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

function criarFormularioAlinhar() {
  var form = FormApp.create('Método A.L.I.N.H.A.R — Mapeamento de alinhamento');

  form.setDescription(
    'Este questionário é uma ferramenta de autoconhecimento do Método A.L.I.N.H.A.R, ' +
    'criado pelo psicólogo Ricardo Edivin Barreto (CRP 04/66272).\n\n' +
    'São 84 afirmações, divididas em 7 dimensões. Para cada uma, marque com que ' +
    'frequência ela acontece na sua vida hoje:\n' +
    '0 = Nunca · 1 = Raramente · 2 = Às vezes · 3 = Frequentemente · 4 = Sempre\n\n' +
    'Não existe resposta certa ou errada: responda com sinceridade, pensando no seu dia a dia. ' +
    'Leva cerca de 10 minutos.\n\n' +
    'Importante: este mapeamento não tem validação científica e não substitui uma ' +
    'avaliação psicológica. Não pedimos seu nome nem seu e-mail.'
    // TODO: depois de confirmar com o Ricardo, acrescentar:
    // 'Quando aplicado em empresas, a empresa recebe apenas resultados do grupo (médias), sem identificar ninguém.'
  );
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false); // não exige login no Google
  form.setAllowResponseEdits(false);
  form.setProgressBar(true);
  form.setConfirmationMessage(
    'Obrigado por responder! Suas respostas serão usadas na devolutiva do Método A.L.I.N.H.A.R. ' +
    'Se quiser conversar sobre o resultado, fale com o Ricardo pelo WhatsApp (34) 99128-0640.'
  );

  // Coluna B da planilha: empresa (ou atendimento individual)
  form.addListItem()
    .setTitle('Empresa')
    .setHelpText('Escolha a empresa em que você participou da palestra.')
    .setChoiceValues(EMPRESAS)
    .setRequired(true);

  // Uma seção por letra, cada uma com uma grade de 12 afirmações
  LETRAS.forEach(function (letra, i) {
    form.addPageBreakItem()
      .setTitle(letra.titulo)
      .setHelpText('Parte ' + (i + 1) + ' de 7. ' +
        '0 = Nunca · 1 = Raramente · 2 = Às vezes · 3 = Frequentemente · 4 = Sempre');

    form.addGridItem()
      .setTitle(letra.titulo)
      .setRows(letra.itens)
      .setColumns(ESCALA)
      .setRequired(true); // exige uma resposta em cada linha
  });

  // Planilha de respostas, com a aba já chamada "Respostas" (como no PLANILHA.md)
  var planilha = SpreadsheetApp.create('Método A.L.I.N.H.A.R — Respostas');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, planilha.getId());
  SpreadsheetApp.flush();
  planilha.getSheets().forEach(function (aba) {
    if (aba.getFormUrl()) {
      aba.setName('Respostas');
    } else if (planilha.getSheets().length > 1) {
      planilha.deleteSheet(aba); // remove a "Página1" vazia
    }
  });

  Logger.log('Formulário (para editar): ' + form.getEditUrl());
  Logger.log('Link para os participantes: ' + form.getPublishedUrl());
  Logger.log('Planilha de respostas: ' + planilha.getUrl());
}
