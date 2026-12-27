# Portfólio pessoal: Italo Prado

Site estático de uma página para apresentar o trabalho de **Italo Prado, desenvolvedor front-end júnior**. Foi feito com HTML, CSS e JavaScript puro em ES6 (com `const` e `let`), sem frameworks, bibliotecas, fontes externas, imagens remotas ou etapa de build. Basta abrir o `index.html`.

## O que o site tem

- Página única com as seções Início, Sobre, Habilidades, Projeto e Contato.
- Identidade visual autoral com tema escuro e tema claro, alternáveis pelo botão no cabeçalho.
- Layout responsivo para celular, tablet e desktop.
- Menu mobile acessível pelo teclado (abre e fecha com Enter ou Espaço, fecha com Escape, clique fora ou ao escolher um link) e link para pular direto ao conteúdo.
- Navegação com rolagem suave, foco no destino e destaque do item ativo.
- Animações de entrada e de rolagem que respeitam `prefers-reduced-motion`.
- Formulário de contato com validação acessível e botão para copiar o e-mail.
- Metadados para busca e compartilhamento (descrição, Open Graph e Twitter) e favicon local.

O projeto em destaque apresentado no site é o próprio portfólio. A área "Próximos projetos" fica reservada para trabalhos futuros reais e não contém projetos fictícios.

## Como abrir e testar localmente

**Opção 1: abrir o arquivo.** Dê dois cliques em `index.html`; o site funciona direto pelo navegador (`file://`), sem instalar nada.

**Opção 2: servir por HTTP local.** Na pasta do projeto, execute:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000` no navegador. Para encerrar o servidor, pressione `Ctrl+C`.

O que vale conferir:

- Alterne o tema claro/escuro e recarregue a página: a escolha fica salva no navegador.
- Reduza a janela para larguras de celular e tablet e veja o menu mobile e os blocos se reorganizarem.
- Navegue só pelo teclado (Tab, Enter e Escape) e teste o link "Pular para o conteúdo".
- Ative "reduzir movimento" no sistema operacional e recarregue: as animações e a rolagem suave deixam de rodar.
- No formulário, teste o envio vazio e com e-mail inválido. Com dados válidos, o botão abre o aplicativo de e-mail local com a mensagem pronta; só clique nele se quiser abrir esse aplicativo.

## Estrutura

```text
portfolio-italo-prado/
├── index.html          # conteúdo, metadados e script de tema no <head>
├── css/
│   └── estilos.css     # tokens de tema, layout responsivo e acessibilidade
├── js/
│   └── script.js       # tema, menu, navegação, revelação, formulário e cópia
├── favicon.svg         # favicon local com o monograma IP
└── README.md           # este arquivo
```

## Como o formulário funciona (e o que ele não faz)

O site é estático e **não envia dados para nenhum servidor**. Ao clicar em **"Abrir e-mail com a mensagem"**:

1. O JavaScript confere os campos obrigatórios (nome e e-mail) e mostra mensagens de erro acessíveis quando necessário.
2. Com os dados válidos, o navegador é direcionado para um link `mailto:italicoprado@outlook.com` com assunto e corpo já preenchidos (saudação, nome, e-mail e a mensagem opcional).
3. O aplicativo de e-mail configurado no computador abre uma janela de composição. **O envio só acontece depois que a pessoa revisa e confirma por lá.**

Limitações:

- É preciso ter um aplicativo de e-mail configurado no dispositivo. Se nenhum abrir, use o endereço `italicoprado@outlook.com` ou o botão "Copiar e-mail" e escreva diretamente.
- Mensagens muito longas podem esbarrar no limite de tamanho de URLs de alguns aplicativos de e-mail. Nesse caso, prefira escrever direto no e-mail.
- Sem JavaScript, o formulário usa o envio nativo do navegador para o mesmo `mailto:` e a validação nativa dos campos obrigatórios.
- Não há confirmação de entrega, histórico nem cópia no site: tudo depende do aplicativo de e-mail de quem escreve.

## Tema e preferências

O tema inicial segue a preferência do sistema (`prefers-color-scheme`). Ao escolher claro ou escuro pelo botão, a escolha fica salva na chave `italo-portfolio-tema` do `localStorage` e passa a prevalecer sobre o sistema. Sem JavaScript, o CSS ainda aplica o tema claro quando o sistema pede, e os botões de tema, menu mobile e copiar ficam ocultos.

## Próximos passos possíveis

- Publicar o site em um endereço próprio e adicionar `og:url` e uma imagem de compartilhamento.
- Trocar o `mailto:` por um backend ou serviço de formulário, se for útil receber mensagens sem depender do aplicativo de e-mail.
- Adicionar novos projetos reais na área "Próximos projetos", com descrição, imagem e link para o código quando existirem.
- Incluir mais páginas (por exemplo, estudos de caso) se o conteúdo crescer.

Nada disso é necessário para usar o site como ele está hoje.
