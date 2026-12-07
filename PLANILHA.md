# Pontuação do Mapeamento A.L.I.N.H.A.R no Google Planilhas

Passo a passo para transformar as respostas do Google Forms em pontuação por letra, faixa e média por empresa.

> As fórmulas estão no padrão de uma planilha em **português do Brasil**: nomes de função em português e `;` separando os argumentos. Se a sua planilha estiver em inglês, troque os nomes (SOMARPRODUTO → SUMPRODUCT, SE → IF, SES → IFS, MÉDIASE → AVERAGEIF etc.) e use `,` no lugar de `;`.

## Visão geral

| Aba | O que tem | Quem mexe |
|---|---|---|
| **Respostas** | Criada pelo Forms. Uma linha por pessoa | **Ninguém.** Só o Forms escreve aqui |
| **Chave** | Marca quais perguntas são invertidas | Você, uma vez |
| **Resultados** | Pontuação de cada pessoa por letra, faixa e menor área | Fórmulas |
| **Empresas** | Média por empresa em cada letra | Fórmulas + lista de empresas |

Manter a aba Respostas separada protege os dados brutos: nenhuma fórmula escreve nela, e o Forms pode continuar adicionando linhas sem quebrar nada.

---

## 1. Montar o formulário

A escala do método vai de **0 a 4**:

| Pontos | Resposta |
|---|---|
| 0 | Nunca |
| 1 | Raramente |
| 2 | Às vezes |
| 3 | Frequentemente |
| 4 | Sempre |

No Google Forms:

1. **Primeira pergunta:** "Empresa", do tipo **Lista suspensa**, obrigatória, com o nome de cada empresa atendida. Ao fazer uma nova palestra, basta incluir a empresa nessa lista e mandar o mesmo link do formulário.
   - *Alternativa:* fazer uma cópia do formulário para cada empresa (⋮ → Fazer uma cópia). Aí cada empresa tem a própria planilha e a média é só a média de cada coluna; a aba Empresas e o MÉDIASE deixam de ser necessários.
2. **Uma seção por letra**, na ordem **A, L, I, N, H, A, R**. Em cada seção, uma pergunta do tipo **Grade de múltipla escolha**:
   - **Linhas:** as 12 afirmações da letra, na ordem do documento do método.
   - **Colunas:** exatamente `0 - Nunca`, `1 - Raramente`, `2 - Às vezes`, `3 - Frequentemente`, `4 - Sempre`.
   - Ative **Exigir uma resposta em cada linha**.
3. Em **Configurações**, deixe **desligado** "Coletar endereços de e-mail" se as respostas não precisam identificar a pessoa.
4. Em **Respostas** → **Vincular ao Planilhas** → **Criar uma planilha**. Renomeie a aba criada para **Respostas**.

O número no começo de cada coluna é o que permite somar: a fórmula lê o primeiro caractere da resposta.

### Onde fica cada letra na aba Respostas

Com o carimbo de data/hora na coluna A e a empresa na coluna B, as 84 respostas ocupam as colunas **C até CH**, de 12 em 12:

| Letra | Dimensão | Colunas |
|---|---|---|
| A | Autoconhecimento | C : N |
| L | Liberdade Emocional | O : Z |
| I | Identidade | AA : AL |
| N | Norte / Direção | AM : AX |
| H | Harmonia Interior | AY : BJ |
| A | Alinhamento Relacional | BK : BV |
| R | Realização com Propósito | BW : CH |

> Confira na sua planilha: se alguma pergunta extra entrar antes das afirmações (ex.: setor, idade), tudo se desloca para a direita e as faixas de colunas mudam.

---

## 2. Aba Chave (perguntas invertidas)

Nas 84 afirmações atuais do método, **todas estão escritas no positivo** ("Eu sei quem eu sou", "Eu sei dizer não"): quanto mais "Sempre", mais alinhado. Então, hoje, nenhuma precisa ser invertida.

Se alguma afirmação for reescrita no negativo (ex.: "Eu me sinto perdido"), a resposta precisa ser invertida antes de somar:

```
pontuação invertida = 4 − resposta
```

Assim "Sempre" (4) vira 0 e "Nunca" (0) vira 4. *(Com a escala de 0 a 4, a inversão é "4 menos"; o "6 menos" vale para escalas de 1 a 5.)*

Para isso:

1. Crie uma aba **Chave**.
2. Na linha 1, de **C1 até CH1**, copie os títulos das colunas da aba Respostas (para saber qual é qual).
3. Na linha 2, de **C2 até CH2**, escreva `0` em todas. Troque para `1` apenas nas perguntas invertidas.

As fórmulas abaixo já usam essa chave: enquanto tudo for `0`, a soma é a soma simples.

---

## 3. Aba Resultados

Crie uma aba **Resultados** e escreva os títulos na linha 1:

| A | B | C | D | E | F | G | H | I | J | K | L | M | N | O | P | Q |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Data | Empresa | A – Autoconhecimento | L – Liberdade Emocional | I – Identidade | N – Norte | H – Harmonia | A – Relacional | R – Realização | Faixa A | Faixa L | Faixa I | Faixa N | Faixa H | Faixa A (Rel.) | Faixa R | Menor área |

### 3.1 Data e empresa (A2 e B2)

```
A2:  =SE(Respostas!A2="";"";Respostas!A2)
B2:  =SE(Respostas!A2="";"";MAIÚSCULA(ARRUMAR(Respostas!B2)))
```

`MAIÚSCULA(ARRUMAR(...))` padroniza o nome da empresa, para que pequenas diferenças de digitação (espaços, maiúsculas) não separem a mesma empresa em duas.

### 3.2 Soma de 12 em 12 colunas (C2 até I2)

Cada letra soma as suas 12 colunas, já aplicando a inversão da aba Chave:

```
C2 (A):  =SE($A2="";"";SOMARPRODUTO(VALOR(ESQUERDA(Respostas!C2:N2;1)) + Chave!C$2:N$2*(4-2*VALOR(ESQUERDA(Respostas!C2:N2;1)))))
D2 (L):  =SE($A2="";"";SOMARPRODUTO(VALOR(ESQUERDA(Respostas!O2:Z2;1)) + Chave!O$2:Z$2*(4-2*VALOR(ESQUERDA(Respostas!O2:Z2;1)))))
E2 (I):  =SE($A2="";"";SOMARPRODUTO(VALOR(ESQUERDA(Respostas!AA2:AL2;1)) + Chave!AA$2:AL$2*(4-2*VALOR(ESQUERDA(Respostas!AA2:AL2;1)))))
F2 (N):  =SE($A2="";"";SOMARPRODUTO(VALOR(ESQUERDA(Respostas!AM2:AX2;1)) + Chave!AM$2:AX$2*(4-2*VALOR(ESQUERDA(Respostas!AM2:AX2;1)))))
G2 (H):  =SE($A2="";"";SOMARPRODUTO(VALOR(ESQUERDA(Respostas!AY2:BJ2;1)) + Chave!AY$2:BJ$2*(4-2*VALOR(ESQUERDA(Respostas!AY2:BJ2;1)))))
H2 (A):  =SE($A2="";"";SOMARPRODUTO(VALOR(ESQUERDA(Respostas!BK2:BV2;1)) + Chave!BK$2:BV$2*(4-2*VALOR(ESQUERDA(Respostas!BK2:BV2;1)))))
I2 (R):  =SE($A2="";"";SOMARPRODUTO(VALOR(ESQUERDA(Respostas!BW2:CH2;1)) + Chave!BW$2:CH$2*(4-2*VALOR(ESQUERDA(Respostas!BW2:CH2;1)))))
```

Como funciona:

- `ESQUERDA(...;1)` pega o primeiro caractere da resposta ("3 - Frequentemente" → "3").
- `VALOR(...)` transforma em número.
- Para pergunta normal (chave 0), soma o valor. Para pergunta invertida (chave 1), `valor + (4 − 2×valor)` dá `4 − valor`.
- O resultado de cada letra vai de **0 a 48**.

Se você não for usar perguntas invertidas e preferir uma fórmula mais simples, use esta para a letra A (e o mesmo padrão nas outras):

```
C2:  =SE($A2="";"";SOMARPRODUTO(VALOR(ESQUERDA(Respostas!C2:N2;1))))
```

### 3.3 Faixas com SES (J2 até P2)

Faixas do método para cada letra (0 a 48):

| Pontos | Faixa |
|---|---|
| 0 – 12 | Crítico |
| 13 – 24 | Alto desalinhamento |
| 25 – 36 | Instável |
| 37 – 48 | Alinhado |

```
J2:  =SE(C2="";"";SES(C2<=12;"Crítico";C2<=24;"Alto desalinhamento";C2<=36;"Instável";VERDADEIRO;"Alinhado"))
```

Copie J2 para a direita até P2: a referência muda sozinha para D2, E2… I2.

### 3.4 Menor área (Q2)

A letra com **menor** pontuação é a área principal de atenção:

```
Q2:  =SE(C2="";"";ÍNDICE($C$1:$I$1;1;CORRESP(MÍNIMO(C2:I2);C2:I2;0)))
```

Se houver empate, aparece a primeira letra empatada (na ordem A-L-I-N-H-A-R).

### 3.5 Levar as fórmulas para baixo

Selecione **A2 até Q2**, copie e cole nas linhas de baixo até, por exemplo, a linha 1000. As linhas sem resposta ficam em branco por causa do `SE($A2="";"";...)`.

---

## 4. Aba Empresas (média com MÉDIASE)

Crie uma aba **Empresas** com os títulos:

| A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|
| Empresa | Respostas | A | L | I | N | H | A (Rel.) | R |

Na coluna A, escreva o nome de cada empresa **em maiúsculas**, igual ao da lista suspensa do formulário (ex.: `METALÚRGICA EXEMPLO`).

```
B2:  =CONT.SE(Resultados!$B:$B;$A2)
C2:  =SE($B2<5;"Poucas respostas";MÉDIASE(Resultados!$B:$B;$A2;Resultados!C:C))
```

Copie C2 para a direita até I2 (a coluna `Resultados!C:C` vira D:D, E:E… I:I) e depois copie a linha 2 para baixo, uma linha por empresa.

Para mostrar a faixa da média, use a mesma lógica do SES em outra coluna:

```
J2:  =SE(ÉNÚM(C2);SES(C2<=12;"Crítico";C2<=24;"Alto desalinhamento";C2<=36;"Instável";VERDADEIRO;"Alinhado");"")
```

Para arredondar a média para uma casa decimal: **Formatar → Número → Número** e ajuste as casas, ou use `ARRED(MÉDIASE(...);1)`.

> **Por que o mínimo de 5 respostas?** Com poucas respostas, a média pode deixar alguém identificável. É uma boa prática (e ajuda a cumprir a LGPD) só mostrar à empresa resultados de grupo com um número mínimo de participantes. Ajuste o 5 se o Ricardo definir outro mínimo.

---

## 5. Cuidados

- **Não edite, ordene nem apague linhas na aba Respostas.** Para analisar, use as outras abas ou crie filtros (Dados → Criar uma visualização com filtro).
- **Não renomeie as colunas** do Forms depois de ter respostas. Isso não quebra as fórmulas, mas atrapalha a conferência.
- **Compartilhe a planilha só com quem precisa.** Para a empresa, mande apenas o resultado da aba Empresas (ex.: em PDF), nunca a planilha com as respostas individuais.
- **Teste antes de aplicar:** responda o formulário 2 ou 3 vezes com respostas conhecidas (ex.: tudo "Sempre" deve dar 48 em todas as letras e "Alinhado") e confira os números.
