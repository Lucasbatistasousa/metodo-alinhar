# Site do Método A.L.I.N.H.A.R — como editar e publicar

O site é feito só com HTML, CSS e JavaScript. Não precisa instalar nada nem "compilar": o que está na pasta é exatamente o que vai para o ar.

O questionário **não fica no site**: depois de cada palestra, o Ricardo envia o link do Google Forms direto aos participantes. Cada empresa tem o seu formulário e a sua planilha, criados pelo script [ferramentas/criar-formulario.gs](ferramentas/criar-formulario.gs). O passo a passo e a pontuação estão no [PLANILHA.md](PLANILHA.md).

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Página com todas as seções (Início, Sobre, Atendimento, Método, Palestras e empresas, Contato, Rodapé) |
| `404.html` | Página mostrada quando alguém abre um endereço que não existe |
| `js/config.js` | **WhatsApp, Instagram e e-mail** |
| `css/variaveis.css` | **Cores e fontes** |
| `css/estilo.css` | Layout (normalmente não precisa mexer) |
| `js/main.js` | Menu do celular, links de contato e ano do rodapé (não precisa mexer) |
| `img/` | Imagens usadas no site |
| `_headers` | Regras de segurança (usadas se o site for para o Cloudflare Pages ou Netlify) |

As imagens originais enviadas (incluindo o banner de divulgação) ficam **fora** do site, na pasta `projetos/alinhar-materiais`, para não serem publicadas sem querer.

---

## 1. Pendências (TODO)

Tudo o que ainda precisa ser confirmado está marcado com `TODO` no código. Para listar, rode no PowerShell, dentro da pasta do site:

```powershell
Select-String -Path *.html, js\*.js -Pattern "TODO"
```

- [ ] Número do **CRP** (seção Sobre e rodapé). A divulgação de serviços de psicólogo deve trazer nome e número de registro.
- [ ] Instagram e e-mail em `js/config.js` (o WhatsApp já está configurado).
- [ ] Confirmar se a empresa recebe só resultados do grupo (médias), sem identificar pessoas.
- [ ] Revisar o aviso de privacidade (LGPD) do rodapé.
- [ ] Temas e formatos das palestras; formação e experiência do Ricardo (opcional).
- [ ] Logo em boa qualidade: hoje o emblema foi recortado do cartaz. O ideal é um PNG com fundo transparente ou SVG.

## 2. Editar textos

Abra `index.html` em um editor de texto (Bloco de Notas funciona, VS Code é mais confortável). Cada seção começa com um comentário assim:

```html
<!-- ==================== 2. SOBRE O PSICÓLOGO ==================== -->
```

Troque só o texto entre as tags, por exemplo entre `<p>` e `</p>`. Não apague os sinais `<` `>` nem as aspas.

**Cuidados com o vocabulário:** o método não tem validação científica nem reconhecimento do CRP. Nos textos:

- use "mapeamento" ou "ferramenta de autoconhecimento";
- nunca use "diagnóstico" nem "teste psicológico";
- não prometa conformidade com a NR-1;
- não cite transtornos (o documento interno lista vários, mas eles não devem ir para o site).

## 3. Contatos (`js/config.js`)

```js
contatos: {
  whatsapp: "5511999998888",        // 55 + DDD + número, só dígitos
  whatsappMensagem: "Olá, Ricardo! ...",
  instagram: "ricardobarreto",       // sem o @
  email: "contato@seudominio.com.br"
}
```

Todos os botões e links de contato do site usam esses valores automaticamente.

## 4. Cores e fontes (`css/variaveis.css`)

Todas as cores ficam no começo do arquivo, com um comentário dizendo onde cada uma aparece. Troque o código da cor (ex.: `#0b1d47`) pelo novo.

Ao trocar uma cor de texto ou de fundo, confira o contraste em <https://webaim.org/resources/contrastchecker/>. O mínimo é **4,5:1** para texto normal. O dourado claro (`--cor-dourado`) não passa sobre o fundo creme, por isso há um dourado mais escuro (`--cor-dourado-texto`) só para texto em fundo claro.

As fontes usam as do próprio aparelho (Georgia nos títulos), o que deixa o site rápido e evita enviar dados a terceiros. Se quiser uma fonte específica (como a do logo), coloque o arquivo `.woff2` em uma pasta `fontes/`, declare-a com `@font-face` no começo de `variaveis.css` e troque `--fonte-titulo`.

## 5. Imagens

Para trocar uma imagem, substitua o arquivo em `img/` **mantendo o mesmo nome**:

| Arquivo | Onde aparece | Tamanho sugerido |
|---|---|---|
| `logo-emblema.jpg` | Início e cabeçalho | quadrado, 560×560 |
| `ricardo-retrato.jpg` | Sobre | 720×900 (retrato 4:5) |
| `ricardo-palestrando.jpg` | Palestras e empresas | 720×900 (retrato 4:5) |
| `favicon.svg` | Ícone da aba do navegador | — |

Se mudar a foto, atualize também o texto alternativo (`alt="..."`) no `index.html`, descrevendo a nova imagem para quem usa leitor de tela.

## 6. Ver o site no computador

Dê dois cliques em `index.html` para abrir no navegador. Para testar exatamente como ficará online, rode na pasta do site:

```powershell
python -m http.server 8080
```

e abra <http://localhost:8080>.

## 7. Publicação atual: GitHub Pages

O site está no repositório <https://github.com/Lucasbatistasousa/metodo-alinhar> e é publicado pelo GitHub Pages em:

**<https://lucasbatistasousa.github.io/metodo-alinhar/>**

Para atualizar, basta enviar as mudanças para a branch `main`; o GitHub publica sozinho em cerca de 1 minuto:

```powershell
git add -A; git commit -m "Atualiza textos"; git push
```

> O repositório é público (o GitHub Pages gratuito exige isso). Não coloque dados sigilosos nos arquivos do site.

## 8. Alternativa: Cloudflare Pages (com domínio próprio)

Os nomes dos menus do Cloudflare mudam de vez em quando, mas o caminho é este:

1. Crie uma conta gratuita em <https://dash.cloudflare.com>.
2. No menu lateral, abra **Workers e Pages** → **Criar** → aba **Pages**.
3. Escolha **Conectar ao Git** e selecione o repositório `metodo-alinhar` (assim cada `git push` publica sozinho), ou **Fazer upload de ativos** e arraste a pasta do site.
4. Não há comando de build: deixe o campo vazio e a pasta de saída como `/`.
5. O site fica em `nome-do-projeto.pages.dev`.

**Domínio próprio** (ex.: `metodoalinhar.com.br`): no projeto, aba **Domínios personalizados** → **Configurar um domínio**. O domínio `.com.br` é registrado no <https://registro.br>.

No Cloudflare, o arquivo `_headers` ativa as regras de segurança do site.

## 9. Checklist antes de divulgar oficialmente

- [ ] Nenhum `TODO` pendente que apareça para o visitante (CRP, contatos).
- [ ] Testar os botões de WhatsApp, Instagram e e-mail no celular.
- [ ] A frase "Implementador da NR-1 — Certificado pelo MEC" do banner **não** foi usada no site. Antes de usá-la em qualquer material, confirme qual é esse certificado: o MEC reconhece cursos, não certifica implementadores de NR-1.
