# Documentação - Site institucional do Lar de Margarida

Este documento existe pra que qualquer pessoa consiga entender e assumir
esse projeto sem depender de explicação verbal.

---

## 1. Visão geral do que foi montado

- **Base**: Eleventy v3 (gerador de site estático) + Netlify CMS/Decap
- **Gerenciador de ambiente**: Pixi (não precisa instalar Node.js manualmente)
- **Hospedagem**: Netlify, plano gratuito
- **Repositório de código**: GitHub, dentro de uma **Organization** da ONG
- **Licença do template base**: CC0-1.0 (domínio público - sem restrição
  de uso, cópia, tradução ou modificação)

---

## 2. Estrutura de contas - quem é dono de quê

| Conta | Dono | Função |
|---|---|---|
| GitHub Organization | ONG  | Guarda o código-fonte |
| Netlify | Vinculada à Organization do GitHub | Hospeda o site publicado |
| Netlify Identity | Gerenciado dentro do Netlify | Controla quem pode logar no `/admin` e postar conteúdo |
| Domínio (`.org.br`, quando existir) | Registro.br, em nome do CNPJ da ONG | Aponta pro Netlify via DNS |

**Regra importante**: se você for um mantenedor deste projeto, nenhum ativo crítico deve ficar preso só à sua conta
pessoal. Sempre que possível, use a Organization da ONG

---

## 3. Passo a passo do deploy (do zero)

### 3.1. Conectar no Netlify
1. Login no Netlify **usando a conta do GitHub** (evita duplicar credenciais)
2. **Add new site → Import an existing project**
3. Escolha o repositório dentro da Organization
4. Configurações de build (o `netlify.toml` já define isso automaticamente, mas conferindo):
   - Build command: `npm run build`
   - Publish directory: `public`
5. Deploy

### 3.2. Ativar o CMS em produção
1. No painel do site → **Site settings → Identity → Enable Identity**
2. **Identity → Services → Git Gateway → Enable**
3. **Identity → Invite users** → convide o e-mail de quem vai postar
   conteúdo (pode ser alguém sem nenhum conhecimento técnico)
4. Acesse `SEUSITE.netlify.app/admin` pra confirmar que o login funciona

### 3.3. Domínio próprio (quando houver orçamento)
1. Registre o `.org.br` no Registro.br (exige CNPJ da ONG — em torno de
   R$ 40/ano, valor sujeito a mudança, confirme no site oficial)
2. No Netlify: **Domain settings → Add a domain**
3. Aponte o DNS do domínio pros servidores indicados pelo Netlify
4. Depois de propagar (pode levar até 24h), o Netlify emite HTTPS
   automaticamente e de graça (Let's Encrypt)
5. Atualize a URL do sitemap em `src/robots.txt`

---

## 4. Segurança - o que já está configurado e por quê

| Proteção | Onde | O que faz |
|---|---|---|
| `Disallow: /admin/` | `src/robots.txt` | Impede que buscadores indexem a área de edição |
| Headers HTTP de segurança | `netlify.toml` | Proteção contra clickjacking, XSS, MIME-sniffing (ver comentários no próprio arquivo) |
| HTTPS forçado | Automático no Netlify | Nenhum tráfego trafega sem criptografia |
| Login via Identity | Netlify | Só quem for convidado por e-mail consegue postar conteúdo, o login não é aberto |

### Manutenção de segurança recorrente
Rode isso periodicamente (sugestão: a cada 3-6 meses, ou antes de qualquer
atualização grande de conteúdo):
```bash
pixi run audit
```
Se aparecerem vulnerabilidades críticas/altas, rode `pixi run audit-fix`
primeiro (sem `--force`) e teste o site localmente antes de aceitar
mudanças que exijam `--force` (podem alterar comportamento).

---

## 5. Como migrar de hospedagem no futuro (se precisar)

O que garante a portabilidade é que **o conteúdo vive em Markdown dentro
do Git**, não em um banco de dados proprietário do Netlify. Migrar é:

1. O mesmo repositório GitHub pode ser conectado em qualquer outro
   provedor com suporte a Eleventy (Vercel, Cloudflare Pages, etc.)
2. Apontar o DNS do domínio pro novo provedor
3. **Único ponto que precisa de trabalho manual**: o backend do CMS
   (`git-gateway`, em `src/admin/config.yml`) é exclusivo do Netlify. Migrando
   de hospedagem, seria necessário trocar para o backend `github` do
   Decap CMS (sucessor do Netlify CMS), o que exige criar um OAuth App no
   GitHub e um pequeno serviço de autenticação à parte.

---

## 6. Convenções do projeto (pra quem for editar depois)

- Todo conteúdo textual das páginas fica em `src/pages/*.html` e
  `src/blog/*.md`
- Imagens devem sempre usar o shortcode `{% image %}`, nunca `<img>` puro
  (ver comentário no `.eleventy.js` e observar que isso gera versões otimizadas
  automaticamente)
- Dados institucionais (nome, endereço, contato) centralizados em
  `src/_data/cliente.json` altere ali, não espalhado pelas páginas

---

## 7. Contato técnico / responsável pelo projeto

_Mantenedor Principal: [César Duarte](https://github.com/CaesarDuarte)._
