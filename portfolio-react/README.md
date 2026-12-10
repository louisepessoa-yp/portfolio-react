# Portfólio — Sarah Pessoa (entrega parcial do projeto final)

Portfólio pessoal em **React + Vite + Tailwind CSS + React Router**, com tema claro/escuro (Context API) e uma página conectada à API pública do GitHub.

> Esta é a **entrega parcial**: arquitetura, navegação, componentes base, tema e uma rota de API funcionando. Todo o conteúdo do site fica em `src/data/perfil.js`.

## Como executar

```bash
npm install
npm run dev
```

Os repositórios mostrados na página Projetos vêm do usuário `louisepessoa-yp`. Para usar outro usuário, copie `.env.example` para `.env` e troque o valor:

```
VITE_GITHUB_USER=seu-usuario-do-github
```

Build de produção:

```bash
npm run build
```

## Planejamento do escopo (Parte 1)

**Objetivo:** apresentar quem sou, minhas habilidades e meus projetos de forma clara, responsiva e com tema claro/escuro.

**Páginas**

| Caminho     | Página   | Conteúdo                                                     | Status           |
| ----------- | -------- | ------------------------------------------------------------ | ---------------- |
| `/`         | Home     | Apresentação e botões de chamada                             | Esqueleto pronto |
| `/sobre`    | Sobre    | Resumo e habilidades                                         | Esqueleto pronto |
| `/projetos` | Projetos | Repositórios vindos da API do GitHub (loading, erro e vazio) | Funcionando      |
| `/contato`  | Contato  | Canais de contato                                            | Esqueleto pronto |
| `*`         | 404      | Página não encontrada                                        | Pronta           |

**Próximas etapas:** página de detalhes do projeto (`/projetos/:nome`), filtro/busca de projetos, formulário de contato, ajustes de acessibilidade e deploy.

## Estrutura de pastas

```
src/
├── components/   componentes reutilizáveis (Button, Card, Badge, Header, Footer, Layout, Spinner, MensagemErro, ThemeToggle)
├── pages/        uma pasta por página/rota (Home, Sobre, Projetos, Contato, NaoEncontrada)
├── services/     comunicação com APIs (api.js = fetch base; githubService.js = chamadas do GitHub)
├── contexts/     estado global via Context API (ThemeContext)
├── hooks/        hooks customizados (useFetch, useTheme)
├── config/       configurações (usuário do GitHub)
├── data/         dados estáticos (perfil.js)
├── App.jsx       definição das rotas
├── main.jsx      BrowserRouter + ThemeProvider
└── index.css     diretivas do Tailwind
```

## O que foi feito

- **Parte 1:** estrutura de pastas (`components`, `pages`, `services`, `contexts`, `hooks`) e planejamento do escopo (seções acima).
- **Parte 2:** React Router com `Layout` (Header com `NavLink`, Footer e `<Outlet />`); 4 páginas conectadas ao menu, mais uma 404. Arquivo de serviço `services/api.js` com a função `get`, que usa `fetch`, verifica `response.ok` e lança `ApiError` com o status HTTP. Componentes base `Button` (variantes e tamanhos) e `Card`, estilizados com Tailwind. A página **Projetos** usa o hook `useFetch` para tratar os estados de loading, erro e lista vazia.
- **Parte 3:** `ThemeContext` (Context API) com `ThemeProvider` e o hook `useTheme`. O botão 🌙/☀️ no Header alterna o tema do app inteiro, adicionando ou removendo a classe `dark` no `<html>` (Tailwind com `darkMode: 'class'`). A preferência é salva no `localStorage` e, se não houver preferência salva, usa a do sistema. Um pequeno script no `index.html` aplica o tema antes do React carregar, evitando um "piscar" de tema claro.
- **Parte 4:** reflexão abaixo.

## Reflexão: por que separar `pages`, `components` e `services`?

Em um projeto pequeno, colocar tudo em poucos arquivos funciona. Conforme ele cresce, essa mistura vira um problema, e separar as responsabilidades traz vantagens:

- **Organização e localização rápida:** sabendo que páginas ficam em `pages`, peças reutilizáveis em `components` e chamadas de API em `services`, qualquer pessoa encontra o que precisa sem vasculhar o projeto.
- **Reutilização:** componentes como `Button` e `Card` são escritos uma vez e usados em várias páginas. Se estivessem dentro das páginas, o código seria copiado e colado.
- **Manutenção:** para mudar o visual de todos os botões, altera-se um único arquivo. Para trocar a URL base da API ou o formato dos dados, altera-se só o `services`, sem mexer na interface.
- **Responsabilidade única:** as páginas montam a tela e decidem *o que* mostrar, os componentes cuidam de *como* aparece, e os serviços cuidam de *onde* e *como* buscar os dados. Cada parte fica mais simples de entender.
- **Testes e depuração:** isolada, a lógica de API pode ser testada ou trocada (por exemplo, por dados falsos) sem renderizar nenhuma tela, e um bug fica restrito a uma camada.
- **Trabalho em equipe:** pessoas diferentes podem mexer em páginas, componentes e serviços ao mesmo tempo, com menos conflitos no Git.
- **Preparação para crescer:** novas páginas, novas APIs ou novos componentes entram em lugares previstos, sem bagunçar o que já existe.
