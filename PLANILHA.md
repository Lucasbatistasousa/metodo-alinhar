# Questionário e pontuação do Mapeamento A.L.I.N.H.A.R

Cada empresa tem **o seu próprio formulário e a sua própria planilha**. Assim as respostas de uma empresa nunca se misturam com as de outra, e a média do grupo sai direto, sem filtro.

## Como criar o formulário de uma empresa: o Painel ALINHAR

O Ricardo cria os formulários por uma planilha, o **Painel ALINHAR**, sem mexer em código. O código do painel é o arquivo [ferramentas/criar-formulario.gs](ferramentas/criar-formulario.gs).

**Para usar:**

1. Abra a planilha **Painel ALINHAR**.
2. Clique no menu **ALINHAR → Criar formulário de empresa**. Ele fica depois de "Ajuda" e, em telas estreitas, pode ficar escondido nos "…".
3. Digite o nome da empresa (ou "Atendimento individual") e clique em **OK**.
4. Em 30 segundos a 2 minutos aparece o **link para enviar aos participantes**. Ele fica guardado, junto com os outros links, na aba **Empresas**. Se aparecer "Não foi possível criar o formulário" (o Google às vezes falha), é só tentar de novo: o painel repete as etapas sozinho e apaga o que ficou pela metade.

Na primeira vez que alguém usa o menu, o Google pede autorização. Clique em **OK**, escolha a conta, depois **Avançado → Acessar Painel ALINHAR (não seguro)** e **Permitir**. O aviso aparece porque o script é próprio, não da loja do Google.

**Para passar o painel para outra conta (por exemplo, a do Ricardo):** abra o painel logado na conta nova e clique em **Arquivo → Fazer uma cópia**. A cópia leva o código junto. A partir daí, tudo o que ele criar fica no Drive dele: formulários, respostas, nomes e WhatsApps.

**Para montar o painel do zero:**

1. Crie uma planilha nova no Google Planilhas e chame de "Painel ALINHAR".
2. Abra **Extensões → Apps Script**. Em tela estreita, use a lupa de pesquisa de menus e digite "Apps Script".
3. Apague o conteúdo, cole o arquivo `criar-formulario.gs` inteiro e salve (Ctrl+S).
4. Volte para a planilha e recarregue a página (F5). O menu **ALINHAR** aparece.

> O projeto precisa ser aberto **por dentro da planilha** (Extensões → Apps Script). Um projeto criado direto em script.google.com fica "solto" e o menu não aparece.

O script cria uma pasta no Google Drive com o nome da empresa, e dentro dela:

| Arquivo / aba | O que tem |
|---|---|
| **Formulário** | Texto de abertura + 7 partes (uma por letra), cada uma com uma grade de 12 afirmações e a escala de 0 a 4. Todas as linhas são obrigatórias. No fim, uma parte **opcional** com nome e WhatsApp, para quem quiser devolutiva individual. |
| Planilha → **Resumo** | Número de respostas, média do grupo em cada letra, faixa de cada média e a menor área do grupo. É **o que a empresa recebe**. |
| Planilha → **Resultados** | Uma linha por pessoa: soma de cada letra (0 a 48), faixa de cada letra, menor área e, se a pessoa preencheu, nome e WhatsApp. **Só para o Ricardo.** |
| Planilha → **Respostas** | Criada pelo Forms. **Ninguém mexe aqui.** |

> Para atendimento individual, crie pelo painel um formulário chamado "Atendimento individual" e use sempre o mesmo.

## A escala e as faixas

| Pontos | Resposta |
|---|---|
| 0 | Nunca |
| 1 | Raramente |
| 2 | Às vezes |
| 3 | Frequentemente |
| 4 | Sempre |

Cada letra tem 12 afirmações, então vai de **0 a 48**:

| Pontos | Faixa |
|---|---|
| 0 – 12 | Crítico |
| 13 – 24 | Alto desalinhamento |
| 25 – 36 | Instável |
| 37 – 48 | Alinhado |

A letra com **menor** pontuação é a área principal de atenção. As 84 afirmações estão escritas no positivo ("Eu sei quem eu sou"), então quanto mais "Sempre", mais alinhado.

## O que as fórmulas fazem (para conferir ou refazer à mão)

Na aba Respostas, a coluna A é a data/hora, as 84 respostas ocupam **B até CG**, de 12 em 12, e depois vêm **CH (Nome)** e **CI (WhatsApp)**, que podem ficar em branco:

| Letra | Dimensão | Colunas |
|---|---|---|
| A | Autoconhecimento | B : M |
| L | Liberdade Emocional | N : Y |
| I | Identidade | Z : AK |
| N | Norte / Direção | AL : AW |
| H | Harmonia Interior | AX : BI |
| A | Alinhamento Relacional | BJ : BU |
| R | Realização com Propósito | BV : CG |

Fórmulas da aba Resultados, linha 2, no padrão de uma planilha em português (com `;`):

```
Data:              =SE(ÍNDICE(Respostas!$A:$A;LIN())="";"";ÍNDICE(Respostas!$A:$A;LIN()))
Soma da letra A:   =SE($A2="";"";SOMARPRODUTO(VALOR(ESQUERDA(ÍNDICE(Respostas!$B:$M;LIN();0);1))))
Faixa:             =SE(B2="";"";SES(B2<=12;"Crítico";B2<=24;"Alto desalinhamento";B2<=36;"Instável";VERDADEIRO;"Alinhado"))
Menor área:        =SE(B2="";"";ÍNDICE($B$1:$H$1;1;CORRESP(MÍNIMO(B2:H2);B2:H2;0)))
```

- **Por que `ÍNDICE(...;LIN())` e não `Respostas!B2:M2`?** A cada resposta, o Forms *insere* uma linha na aba Respostas, e uma referência direta como `Respostas!A2` "escorrega" sozinha para `A3`, deixando a linha 2 dos Resultados vazia. `ÍNDICE` sobre a coluna inteira com `LIN()` sempre lê a mesma linha.
- `ESQUERDA(...;1)` pega o primeiro caractere da resposta ("3 - Frequentemente" → "3"), e `VALOR` transforma em número. Por isso as colunas da grade **precisam começar com o número** (`0 - Nunca`, `1 - Raramente`…).
- Na aba Resumo, a média de cada letra é `=SE($B$2<5;"Poucas respostas";ARRED(MÉDIA(Resultados!B2:B501);1))`.

> O script grava as fórmulas com os nomes em inglês (IF, SUMPRODUCT…), que é o formato que o Apps Script usa. A planilha mostra os nomes em português normalmente.

### Se alguma afirmação for escrita no negativo

Hoje nenhuma precisa ser invertida. Se um dia alguma for reescrita no negativo (ex.: "Eu me sinto perdido"), a resposta dela precisa virar `4 − resposta` antes de somar ("Sempre" vira 0, "Nunca" vira 4). Nesse caso, peça para ajustar o script.

## Cuidados

- **Mínimo de 5 respostas:** abaixo disso, o Resumo mostra "Poucas respostas" em vez das médias, para ninguém ser identificado. O número fica em `MINIMO_RESPOSTAS`, no começo do script.
- **Nome e WhatsApp são dados pessoais.** Use só para a devolutiva individual, não repasse à empresa e apague quando a pessoa pedir (ou quando não forem mais necessários).
- **Para a empresa, mande só a aba Resumo** (Arquivo → Baixar → PDF, com só essa aba selecionada). Nunca compartilhe a planilha com as respostas individuais.
- **Não edite, ordene nem apague linhas na aba Respostas.** Para analisar, use as outras abas.
- **Não acrescente perguntas antes das afirmações** (ex.: setor, idade): as colunas mudam de lugar e as fórmulas passam a somar errado.
- **Teste numa empresa de mentira:** se quiser testar, crie pelo painel uma empresa chamada "Teste" e responda marcando tudo "Sempre". Deve dar 48 em todas as letras, faixa "Alinhado". Depois apague a pasta "Teste" do Drive. Não teste no formulário de uma empresa real: apagar respostas no Forms não apaga as linhas da planilha.
- **A planilha guarda até 500 respostas** por empresa. Se precisar de mais, troque `LINHAS` no script antes de criar.
