# Site institucional - Lar de Margarida 🌼

Site estático construído com Eleventy e CMS integrado, permitindo que a
equipe da ONG publique notícias e atualize conteúdo sem precisar mexer em
código.

## Sumário

- [Visão geral](#visão-geral)
- [Tecnologias](#tecnologias)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Rodando o projeto localmente](#rodando-o-projeto-localmente)
- [Editando conteúdo](#editando-conteúdo)
- [Imagens](#imagens)
- [Navegação](#navegação)
- [Blog e CMS](#blog-e-cms)
- [Deploy e segurança](#deploy-e-segurança)
- [Licença](#licença)

## Visão geral

Esse site é gerado como HTML estático (rápido, seguro, sem banco de dados
próprio), mas conta com um painel de edição (`/admin`) onde qualquer
pessoa da equipe consegue publicar notícias e atividades numa interface
simples, sem precisar entender de código.

Todo o conteúdo textual e as configurações do site vivem dentro da pasta
`src/`. É a única pasta em que você deve mexer no dia a dia.

## Tecnologias

- **[Eleventy](https://www.11ty.dev/)**: gerador de site estático,
  responsável por transformar os templates em HTML final
- **Nunjucks**: linguagem de template usada nas páginas (`.html`)
- **Netlify CMS / Decap CMS**: painel de edição de conteúdo (`/admin`)
- **LESS**: pré-processador de CSS
- **[Pixi](https://pixi.sh/)**: gerenciador de ambiente do projeto (cuida
  do Node.js automaticamente, sem precisar instalar nada manualmente)

## Estrutura de pastas

```
.
├── .eleventy.js       # configuração do Eleventy (imagens, navegação, datas)
├── netlify.toml        # configuração de build e segurança do Netlify
├── pixi.toml            # dependências e comandos do projeto
├── DOCUMENTACAO.md     # guia de deploy, segurança e manutenção
└── src/                 # ÚNICA pasta em que você deve trabalhar
    ├── _data/            # dados centralizados (nome, contato, endereço da ONG)
    ├── _includes/        # componentes reutilizáveis (cabeçalho, rodapé)
    ├── _layouts/         # estrutura base compartilhada por todas as páginas
    ├── admin/            # configuração do CMS (/admin)
    ├── assets/            # imagens/arquivos que NÃO devem ser otimizados
    ├── blog/               # posts do blog em Markdown
    ├── css/                 # estilos (arquivos .less)
    ├── images/               # imagens que SERÃO otimizadas automaticamente
    ├── pages/                 # páginas do site (Sobre, Contato, etc.)
    ├── robots.txt
    └── _redirects
```

As pastas `node_modules/` e `public/` são geradas automaticamente e nunca
devem ser editadas — qualquer mudança feita nelas some no próximo build.

## Rodando o projeto localmente

Com o [Pixi](https://pixi.prefix.dev/latest/) instalado:

```bash
pixi install          # baixa o Node.js num ambiente isolado
pixi run install       # instala as dependências do projeto
pixi run start           # sobe o site em http://localhost:8080
```

Pra testar o painel de edição (`/admin`) localmente, abra um segundo
terminal e rode:

```bash
pixi run cms
```

Depois acesse `http://localhost:8080/admin` no navegador.

## Editando conteúdo

### Dados centralizados
Informações que aparecem em várias partes do site (nome da ONG, telefone,
endereço, redes sociais) ficam em `src/_data/cliente.json`. Mudar ali
atualiza o site inteiro automaticamente - não precisa editar página por
página.

### Adicionando uma página nova
1. Copie o arquivo `src/pages/_new-page-template.txt`
2. Preencha o cabeçalho (frontmatter) no topo: título, descrição, URL
   (`permalink`)
3. Escreva o conteúdo HTML da página abaixo do comentário indicado
4. Não inclua as tags `<main></main>` - isso já vem do layout base

### Cabeçalho e rodapé
Ficam em `src/_includes/header.html` e `footer.html`. Uma alteração ali
se aplica a todas as páginas do site de uma vez.

## Imagens

Nunca use `<img>` diretamente para imagens de conteúdo. Use o atalho de
template abaixo. Ele gera automaticamente versões otimizadas em
múltiplos tamanhos e formatos (WebP quando possível):

```
{% image './src/images/caminho-da-imagem.jpg', 'texto alternativo', 'classe-css', 'lazy' %}
```

- Imagens em `src/images/` **são otimizadas** automaticamente
- Imagens em `src/assets/` (como o logo) **não são otimizadas** - use
  para arquivos que já estão no tamanho certo, como o logo da ONG

## Navegação

O menu do site é controlado direto no cabeçalho (frontmatter) de cada
página:

```yaml
eleventyNavigation:
    key: Nome que aparece no menu
    order: 100
```

Se uma página não deve aparecer no menu (ex: uma página de agradecimento),
basta não incluir esse bloco.

## Blog e CMS

Posts ficam em `src/blog/*.md`. Depois que o CMS estiver ativo em
produção (ver `DOCUMENTACAO.md`), a equipe da ONG consegue criar e editar
posts direto pela interface visual em `/admin`, sem precisar escrever
Markdown manualmente.

O arquivo `src/blog/blog-template.md` é só um exemplo - **remova-o antes
de publicar o site**, ou ele vai aparecer como um post de verdade.

As opções disponíveis pra quem for postar (título, autor, data, imagem
de capa, tags) são configuradas em `src/admin/config.yml`.

## Deploy e segurança

Todo o processo de deploy (GitHub, Netlify, ativação do CMS em produção),
as práticas de segurança adotadas e o plano de integração futura com
outros sistemas da ONG estão documentados em detalhe no
[`DOCUMENTACAO.md`](./DOCUMENTACAO.md) - vale a leitura antes de subir o
site pela primeira vez.

## Licença

O **código** deste projeto é licenciado sob **MIT** - ver [`LICENSE`](./LICENSE).
É baseado no
[Starter Kit V4 Eleventy](https://github.com/Oak-Harbor-Kits/Starter-Kit-V4-Eleventy)
(originalmente CC0-1.0), adaptado, comentado e documentado em português
para uso específico do Lar de Margarida.

O **conteúdo institucional** (textos, imagens, logo) segue termos
separados - todos os direitos reservados à ONG. Ver
[`NOTICE.md`](./NOTICE.md) para o detalhamento dessa distinção.
