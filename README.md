# Arthur Bertolo — Portfólio

Portfólio pessoal para apresentar minha trajetória na tecnologia, conhecimentos em desenvolvimento, projetos práticos e objetivos profissionais.

O site foi construído com **HTML5, CSS3 e JavaScript puro**, sem frameworks ou processos de compilação. A estrutura prioriza semântica, acessibilidade, responsividade e facilidade de manutenção.

- **GitHub:** https://github.com/ArthurPutrique
- **Site publicado:** adicione aqui o endereço do GitHub Pages ou da hospedagem.

---

## Visão geral

O portfólio apresenta:

- Apresentação profissional e links de contato.
- Seção Sobre com cartões visuais sobre programação, Taekwondo e projetos práticos.
- Tecnologias e ferramentas estudadas.
- Processo de trabalho e uso responsável de inteligência artificial.
- Projetos com imagens, descrições, tecnologias e filtros por categoria.
- Jornada de aprendizado e objetivos profissionais.
- Layout adaptável para desktop, tablet e celular.

## Tecnologias utilizadas

| Tecnologia | Aplicação |
| --- | --- |
| HTML5 | Estrutura semântica e conteúdo. |
| CSS3 | Layout, identidade visual, responsividade e animações. |
| JavaScript | Menu móvel, filtros, animações de entrada e efeitos de rolagem. |
| Google Fonts | Tipografia Manrope e DM Mono. |

Não é necessário instalar bibliotecas ou dependências para executar o site.

## Estrutura de pastas

```text
arthur-bertolo-portfolio/
├── index.html
├── README.md
├── assets/
│   └── imagens/
│       ├── projeto-thomasturbano.jpg
│       ├── projeto-gisa-nail-studio.jpg
│       ├── projeto-estudos-java.jpg
│       ├── projeto-portfolio-web.jpg
│       ├── sobre-programacao.jpg
│       └── sobre-taekwondo.jpg
├── css/
│   └── style.css
└── js/
    └── script.js
```

### Responsabilidade de cada arquivo

- **`index.html`**: contém a estrutura e o conteúdo. Utiliza o padrão HTML5 com `head`, `body`, `header`, `nav`, `main`, `section`, `article` e `footer`.
- **`css/style.css`**: concentra a apresentação visual. As variáveis em `:root` permitem ajustar cores, fontes e medidas globais.
- **`js/script.js`**: reúne as interações da página, organizadas por responsabilidade.
- **`assets/imagens/`**: guarda as imagens utilizadas nos cartões Sobre e nos projetos.

## Executar localmente

1. Baixe o repositório ou clone-o para seu computador.
2. Abra a pasta do projeto no Visual Studio Code.
3. Abra o `index.html` no navegador.

Para facilitar o desenvolvimento, também é possível instalar a extensão **Live Server** no VS Code e selecionar **Open with Live Server** ao clicar com o botão direito no `index.html`.

> Mantenha as pastas `assets`, `css` e `js` no mesmo nível do `index.html`. Os caminhos das imagens e dos arquivos externos são relativos à raiz do projeto.

## Personalização e manutenção

### Alterar cores e fontes

No início de `css/style.css`, localize `:root`. As propriedades CSS centralizam as cores, fontes e largura máxima do conteúdo. Altere os valores nesse bloco para atualizar a identidade visual de forma consistente.

### Trocar imagens

As imagens ficam em `assets/imagens/`. Para substituir uma imagem:

1. Salve a nova imagem nessa pasta.
2. Mantenha o nome do arquivo atual ou atualize o caminho no `src` correspondente dentro de `index.html`.
3. Escreva um texto alternativo (`alt`) que descreva a imagem de forma objetiva.
4. Prefira imagens otimizadas em JPG ou WebP para reduzir o tempo de carregamento.

**Importante:** as imagens incluídas nesta versão são ilustrativas e servem como referências visuais. Substitua-as por capturas reais dos projetos e fotografias próprias quando estiverem disponíveis, para que o portfólio represente fielmente o trabalho desenvolvido.

### Adicionar um projeto

1. Localize a seção `#projetos` no `index.html`.
2. Duplique um elemento `article.cartao-projeto`.
3. Atualize a imagem, o texto alternativo, o título, a descrição e as tecnologias.
4. Defina `data-categoria` como `sites` ou `java`, conforme a categoria.
5. Atualize o link para o repositório específico do projeto.

Os valores de `data-categoria` devem corresponder aos valores de `data-filtro` dos botões para que os filtros funcionem.

### Atualizar informações pessoais

Revise os links de GitHub, LinkedIn, contato e repositórios antes de publicar. O endereço do LinkedIn ainda deve ser substituído pelo perfil pessoal correto, caso queira manter esse botão.

## Boas práticas aplicadas

- Estrutura HTML5 semântica e identada de forma consistente.
- Separação entre conteúdo (HTML), apresentação (CSS) e comportamento (JavaScript).
- Classes, IDs e variáveis com nomes descritivos em português.
- Comentários para explicar seções e comportamentos que exigem contexto.
- CSS com variáveis reutilizáveis e componentes organizados por seção.
- JavaScript dividido em blocos de responsabilidade, com verificações antes de manipular elementos.
- Imagens com `alt`, `loading="lazy"` e `decoding="async"`.
- Botões com `type="button"` quando não enviam formulários.
- Links externos com `rel="noopener noreferrer"`.
- Menu móvel com atributos ARIA para comunicar seu estado.
- Respeito à preferência `prefers-reduced-motion`.
- Efeitos de ponteiro limitados a dispositivos com ponteiro preciso.

## Publicação com GitHub Pages

1. Envie todos os arquivos e pastas para um repositório GitHub.
2. Abra **Settings** no repositório.
3. Acesse **Pages** no menu lateral.
4. Em **Build and deployment**, escolha a publicação por branch.
5. Selecione a branch principal (por exemplo, `main`) e a pasta `/ (root)`.
6. Salve e aguarde o GitHub Pages publicar o site.

Depois da publicação, atualize o endereço do site neste README.

## Autor

**Arthur Bertolo** — Desenvolvedor em formação, com objetivo de atuar como Desenvolvedor Full-Stack e interesse especial em Back-end.

- GitHub: [@ArthurPutrique](https://github.com/ArthurPutrique)
- Localização: Guaíba, Rio Grande do Sul — Brasil

---

Desenvolvido com dedicação, curiosidade e vontade constante de aprender.
