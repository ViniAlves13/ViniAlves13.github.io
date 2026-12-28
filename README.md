# Portfólio — Vinícius Aoki Alves

Site pessoal em português com apresentação, cinco projetos, atuação em AppSec, habilidades, formação acadêmica, experiências institucionais e cursos e contato pelo LinkedIn. Compatível com GitHub Pages, sem build ou dependências de produção.

## Executar localmente

No diretório do repositório, com Python 3 instalado:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Atualizar o conteúdo

- `index.html`: textos, links e cards. Cada projeto é um `article` dentro de `#project-grid`. Use `data-categories` com `fullstack`, `seguranca` e/ou `automacao`, separados por espaço, para definir os filtros. A busca considera o texto de `.project-body`.
- `assets/styles.css`: layout responsivo, cores e estilos dos temas. As variáveis de cor estão no início do arquivo.
- `assets/projects/`: cinco prévias vetoriais ilustrativas com dados fictícios, sem capturas de ambientes reais.
- `assets/favicon.svg`: marca VY.
- `assets/theme.js`: preferência inicial de tema, aplicada antes da renderização.
- `assets/app.js`: filtros, busca, menu móvel, destaque da navegação, alternância de tema e animações de entrada e filtragem. As animações respeitam `prefers-reduced-motion`, inclusive quando a preferência muda durante a visita.

Sem JavaScript, o conteúdo e os links continuam acessíveis; os controles interativos ficam ocultos. O tema acompanha a preferência do sistema na primeira visita e guarda a escolha manual quando o armazenamento do navegador está disponível.

## Conferir uma alteração

Confira os cinco projetos sem filtros, cada categoria, a combinação de busca e categoria, uma busca sem resultados e a troca de tema após recarregar. Em uma tela de celular, confira o menu, o fechamento com Escape e a navegação por links. Verifique também teclado, foco visível, filtros e detalhes expansíveis das dez formações, preferência por movimento reduzido e ausência de rolagem horizontal. Os cursos usam `details` nativo e funcionam sem JavaScript.

## Hospedagem

Os arquivos podem ser publicados diretamente no GitHub Pages a partir da raiz do repositório, conforme a configuração do serviço. As interações executam no navegador; não há painel administrativo, autenticação ou banco de dados. Alterar o conteúdo exige editar os arquivos e publicar uma nova versão.

As seis formações adicionadas a partir da lista fornecida pelo autor são identificadas como concluídas. Os quatro cursos já presentes anteriormente mantêm a apresentação sem status, pois a conclusão não foi confirmada. O curso de boas-vindas de Desenvolvimento Seguro não é apresentado como conclusão da carreira inteira. Instituições e links de certificados só devem ser incluídos quando fornecidos.

A formação acadêmica tem apresentação própria: técnico pelo IFPA (2019–2023, concluído) e bacharelado na UFRA (desde 2023, previsão de conclusão em 2027). A PMPA é descrita como atuação em desenvolvimento fullstack com vínculo de voluntário civil, desde março de 2026. A experiência na Defensoria é apresentada como estágio (2024–2025). Preserve a distinção entre o trabalho institucional no GestorWeb e o clone acadêmico.

