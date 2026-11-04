# Portfólio — Vinícius Aoki Alves

Site pessoal em português com apresentação, quatro projetos, habilidades, formação e contato pelo LinkedIn. Compatível com GitHub Pages, sem build ou dependências de produção.

## Executar localmente

No diretório do repositório, com Python 3 instalado:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Atualizar o conteúdo

- `index.html`: textos, links e cards. Cada projeto é um `article` dentro de `#project-grid`. Use `data-categories` com `fullstack`, `seguranca` e/ou `automacao`, separados por espaço, para definir os filtros. A busca considera o texto de `.project-body`.
- `assets/styles.css`: layout responsivo, cores e estilos dos temas. As variáveis de cor estão no início do arquivo.
- `assets/theme.js`: preferência inicial de tema, aplicada antes da renderização.
- `assets/app.js`: filtros, busca, menu móvel, destaque da navegação e alternância de tema.

Sem JavaScript, o conteúdo e os links continuam acessíveis; os controles interativos ficam ocultos. O tema acompanha a preferência do sistema na primeira visita e guarda a escolha manual quando o armazenamento do navegador está disponível.

## Conferir uma alteração

Confira os quatro projetos sem filtros, cada categoria, a combinação de busca e categoria, uma busca sem resultados e a troca de tema após recarregar. Em uma tela de celular, confira o menu, o fechamento com Escape e a navegação por links. Verifique também teclado, foco visível e ausência de rolagem horizontal.

## Hospedagem

Os arquivos podem ser publicados diretamente no GitHub Pages a partir da raiz do repositório, conforme a configuração do serviço. As interações executam no navegador; não há painel administrativo, autenticação ou banco de dados. Alterar o conteúdo exige editar os arquivos e publicar uma nova versão.
