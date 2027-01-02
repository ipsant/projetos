const visor = document.querySelector('#resultado');
// variável visor recebe o elemento HTML que possui o id 'resultado'

const botaoLimpar = document.querySelector('#limpar');
// variável botaoLimpar recebe o elemento HTML que possui o id 'limpar'

const botaoApagar = document.querySelector('#apagar');
// variável botaoApagar recebe o elemento HTML que possui o id 'apagar'

const botoesNumericos = document.querySelectorAll('[data-numero]');

botoesNumericos.forEach(function(botao) {
// Percorre todos os botões numéricos.
// O parâmetro botao recebe o elemento atual da coleção.
    botao.addEventListener('click', function() {
    // Adiciona um evento de clique ao botão atual

        if (visor.textContent === '0') {
            visor.textContent = botao.textContent;
        }
        else {
            visor.textContent += botao.textContent;
        }
    });
});

botaoLimpar.addEventListener('click', function() {
    visor.textContent = '0';
    // addEventListener() registra o evento de clique
    // Quando clicado, a função é executada.
    // A propriedade textContent altera o conteúdo do visor para '0'. 

});

botaoApagar.addEventListener('click', function() {
    visor.textContent = '0';
    // addEventListener() registra o evento de clique
    // Quando clicado, a função é executada.
    // A propriedade textContent altera o conteúdo do visor para '0'.
});