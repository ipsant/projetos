/* Portfólio Italo Prado — interações
   JavaScript puro, sem dependências. Todo o conteúdo continua acessível sem JS. */
(function () {
  'use strict';

  const raiz = document.documentElement;
  const CHAVE_TEMA = 'italo-portfolio-tema';
  const EMAIL_CONTATO = 'italicoprado@outlook.com';
  const prefereMenosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefereTemaClaro = window.matchMedia('(prefers-color-scheme: light)');
  const telaMobile = window.matchMedia('(max-width: 880px)');

  function selecionarTodos(seletor, contexto) {
    return Array.prototype.slice.call((contexto || document).querySelectorAll(seletor));
  }

  function ouvirMudancaMedia(consulta, funcao) {
    if (typeof consulta.addEventListener === 'function') {
      consulta.addEventListener('change', funcao);
    } else if (typeof consulta.addListener === 'function') {
      consulta.addListener(funcao);
    }
  }

  /* Tema claro/escuro ------------------------------------------------------ */
  const botaoTema = document.getElementById('botao-tema');
  const metaTema = document.getElementById('meta-cor-tema');

  function lerTemaSalvo() {
    try {
      const valor = localStorage.getItem(CHAVE_TEMA);
      return valor === 'claro' || valor === 'escuro' ? valor : null;
    } catch (erro) {
      return null;
    }
  }

  function temaDoSistema() {
    return prefereTemaClaro.matches ? 'claro' : 'escuro';
  }

  function temaAtual() {
    return raiz.getAttribute('data-tema') === 'claro' ? 'claro' : 'escuro';
  }

  function aplicarTema(tema, salvar) {
    raiz.setAttribute('data-tema', tema);
    if (metaTema) {
      metaTema.setAttribute('content', tema === 'claro' ? '#f4f0e6' : '#0b0f0d');
    }
    if (botaoTema) {
      const proximo = tema === 'claro' ? 'escuro' : 'claro';
      botaoTema.setAttribute('aria-label', 'Ativar tema ' + proximo);
      botaoTema.setAttribute('title', 'Ativar tema ' + proximo);
    }
    if (salvar) {
      try {
        localStorage.setItem(CHAVE_TEMA, tema);
      } catch (erro) {
        /* Sem localStorage: a escolha vale apenas para esta página. */
      }
    }
  }

  aplicarTema(lerTemaSalvo() || temaDoSistema(), false);

  if (botaoTema) {
    botaoTema.addEventListener('click', function () {
      const proximo = temaAtual() === 'claro' ? 'escuro' : 'claro';
      aplicarTema(proximo, true);
    });
  }

  ouvirMudancaMedia(prefereTemaClaro, function (evento) {
    if (!lerTemaSalvo()) {
      aplicarTema(evento.matches ? 'claro' : 'escuro', false);
    }
  });

  /* Menu mobile acessível -------------------------------------------------- */
  const cabecalho = document.getElementById('cabecalho');
  const botaoMenu = document.getElementById('botao-menu');
  const navegacao = document.getElementById('menu-principal');

  function menuEstaAberto() {
    return Boolean(botaoMenu && botaoMenu.getAttribute('aria-expanded') === 'true');
  }

  function definirMenu(aberto, devolverFoco) {
    if (!botaoMenu || !navegacao) {
      return;
    }
    navegacao.classList.toggle('aberta', aberto);
    navegacao.hidden = telaMobile.matches ? !aberto : false;
    botaoMenu.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    if (!aberto && devolverFoco) {
      botaoMenu.focus();
    }
  }

  function sincronizarMenu() {
    if (!botaoMenu || !navegacao) {
      return;
    }
    if (telaMobile.matches) {
      definirMenu(false, false);
    } else {
      navegacao.hidden = false;
      navegacao.classList.remove('aberta');
      botaoMenu.setAttribute('aria-expanded', 'false');
      botaoMenu.setAttribute('aria-label', 'Abrir menu');
    }
  }

  if (botaoMenu && navegacao) {
    botaoMenu.addEventListener('click', function () {
      definirMenu(!menuEstaAberto(), false);
    });

    document.addEventListener('click', function (evento) {
      if (menuEstaAberto() && cabecalho && !cabecalho.contains(evento.target)) {
        definirMenu(false, false);
      }
    });

    document.addEventListener('keydown', function (evento) {
      if (evento.key === 'Escape' && menuEstaAberto()) {
        definirMenu(false, true);
      }
    });

    document.addEventListener('focusin', function (evento) {
      if (menuEstaAberto() && cabecalho && !cabecalho.contains(evento.target)) {
        definirMenu(false, false);
      }
    });

    ouvirMudancaMedia(telaMobile, sincronizarMenu);
    sincronizarMenu();
  }

  /* Rolagem suave com foco no destino ------------------------------------- */
  selecionarTodos('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (evento) {
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') {
        return;
      }
      const alvo = document.getElementById(hash.slice(1));
      if (!alvo) {
        return;
      }
      evento.preventDefault();
      if (menuEstaAberto()) {
        definirMenu(false, false);
      }
      const comportamento = prefereMenosMovimento.matches ? 'auto' : 'smooth';
      alvo.scrollIntoView({ behavior: comportamento, block: 'start' });
      if (!alvo.hasAttribute('tabindex')) {
        alvo.setAttribute('tabindex', '-1');
      }
      alvo.focus({ preventScroll: true });
      try {
        history.pushState(null, '', hash);
      } catch (erro) {
        /* Alguns navegadores restringem history em file://; a rolagem já ocorreu. */
      }
      atualizarLinkAtivo();
    });
  });

  /* Destaque do item ativo na navegação ----------------------------------- */
  const secoes = selecionarTodos('[data-secao]');
  const linksNavegacao = selecionarTodos('.navegacao-link');
  let quadroAgendado = false;

  function atualizarLinkAtivo() {
    if (!secoes.length || !linksNavegacao.length) {
      return;
    }
    const alturaCabecalho = parseFloat(getComputedStyle(raiz).getPropertyValue('--altura-cabecalho')) || 74;
    const linha = alturaCabecalho + window.innerHeight * 0.3;
    let idAtivo = secoes[0].id;
    secoes.forEach(function (secao) {
      if (secao.getBoundingClientRect().top <= linha) {
        idAtivo = secao.id;
      }
    });
    const noFimDaPagina = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (noFimDaPagina) {
      idAtivo = secoes[secoes.length - 1].id;
    }
    linksNavegacao.forEach(function (link) {
      const ativo = link.getAttribute('href') === '#' + idAtivo;
      link.classList.toggle('ativo', ativo);
      if (ativo) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function aoRolar() {
    if (quadroAgendado) {
      return;
    }
    quadroAgendado = true;
    window.requestAnimationFrame(function () {
      quadroAgendado = false;
      atualizarLinkAtivo();
    });
  }

  window.addEventListener('scroll', aoRolar, { passive: true });
  window.addEventListener('resize', aoRolar);
  atualizarLinkAtivo();

  /* Revelação suave ao rolar ----------------------------------------------- */
  const elementosRevelar = selecionarTodos('[data-reveal]');

  function revelarTudo() {
    elementosRevelar.forEach(function (elemento) {
      elemento.classList.add('visivel');
    });
  }

  if (elementosRevelar.length && 'IntersectionObserver' in window && !prefereMenosMovimento.matches) {
    const observador = new IntersectionObserver(function (entradas, observado) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visivel');
          observado.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

    elementosRevelar.forEach(function (elemento) {
      const ordem = Number(elemento.dataset.reveal) || 0;
      elemento.style.setProperty('--atraso', (ordem * 90) + 'ms');
      elemento.classList.add('vai-revelar');
      observador.observe(elemento);
    });
  }

  ouvirMudancaMedia(prefereMenosMovimento, function (evento) {
    if (evento.matches) {
      revelarTudo();
    }
  });

  /* Formulário de contato: validação acessível + mailto --------------------- */
  const formulario = document.getElementById('form-contato');
  const statusFormulario = document.getElementById('status-formulario');
  const campoNome = document.getElementById('nome');
  const campoEmail = document.getElementById('email');
  const campoMensagem = document.getElementById('mensagem');
  const erroNome = document.getElementById('erro-nome');
  const erroEmail = document.getElementById('erro-email');

  const campos = [
    {
      input: campoNome,
      erro: erroNome,
      validar: function (valor) {
        return valor.trim() ? '' : 'Informe seu nome para eu saber com quem estou falando.';
      }
    },
    {
      input: campoEmail,
      erro: erroEmail,
      validar: function (valor) {
        const limpo = valor.trim();
        if (!limpo) {
          return 'Informe seu e-mail para que eu possa responder.';
        }
        if (!/^[^\s@]+@(?:[^\s@.]+\.)+[^\s@.]{2,}$/.test(limpo)) {
          return 'Digite um e-mail válido, como nome@exemplo.com.';
        }
        return '';
      }
    }
  ].filter(function (campo) {
    return Boolean(campo.input && campo.erro);
  });

  if (formulario && campos.length === 2) {
    formulario.noValidate = true;

    const mostrarErro = function (campo, mensagem) {
      const grupo = campo.input.closest('.campo');
      campo.erro.textContent = mensagem || '';
      campo.erro.hidden = !mensagem;
      if (grupo) {
        grupo.classList.toggle('campo--invalido', Boolean(mensagem));
      }
      if (mensagem) {
        campo.input.setAttribute('aria-invalid', 'true');
      } else {
        campo.input.removeAttribute('aria-invalid');
      }
    };

    const definirStatus = function (mensagem, estado) {
      if (!statusFormulario) {
        return;
      }
      statusFormulario.textContent = mensagem || '';
      if (estado) {
        statusFormulario.setAttribute('data-estado', estado);
      } else {
        statusFormulario.removeAttribute('data-estado');
      }
    };

    const limparStatus = function () {
      if (statusFormulario && statusFormulario.textContent) {
        definirStatus('', '');
      }
    };

    formulario.addEventListener('submit', function (evento) {
      evento.preventDefault();
      let primeiroInvalido = null;

      campos.forEach(function (campo) {
        const mensagem = campo.validar(campo.input.value);
        mostrarErro(campo, mensagem);
        if (mensagem && !primeiroInvalido) {
          primeiroInvalido = campo.input;
        }
      });

      if (primeiroInvalido) {
        definirStatus('Não foi possível abrir o e-mail. Corrija os campos destacados e tente novamente.', 'erro');
        primeiroInvalido.focus();
        return;
      }

      const nome = campoNome.value.trim().replace(/\s+/g, ' ');
      const email = campoEmail.value.trim();
      const mensagem = campoMensagem ? campoMensagem.value.trim() : '';
      const linhas = [
        'Olá, Italo!',
        '',
        'Meu nome é ' + nome + '.',
        'Meu e-mail é ' + email + '.'
      ];
      if (mensagem) {
        linhas.push('', mensagem);
      }
      const assunto = 'Contato pelo portfólio: ' + nome;
      const linkEmail = 'mailto:' + EMAIL_CONTATO
        + '?subject=' + encodeURIComponent(assunto)
        + '&body=' + encodeURIComponent(linhas.join('\r\n'));

      window.location.href = linkEmail;
      definirStatus('Abrimos o seu aplicativo de e-mail com a mensagem pronta. Confira o texto e envie por lá. Se nada abrir, escreva diretamente para ' + EMAIL_CONTATO + '.', 'sucesso');
    });

    campos.forEach(function (campo) {
      campo.input.addEventListener('input', function () {
        if (campo.input.getAttribute('aria-invalid') === 'true') {
          mostrarErro(campo, campo.validar(campo.input.value));
        }
      });
    });

    formulario.addEventListener('input', limparStatus);
  }

  /* Copiar e-mail ----------------------------------------------------------- */
  const botaoCopiar = document.getElementById('botao-copiar');
  const feedbackCopia = document.getElementById('feedback-copia');
  let temporizadorCopia = null;

  function anunciarCopia(mensagem, estado) {
    if (!feedbackCopia) {
      return;
    }
    feedbackCopia.textContent = mensagem;
    if (estado) {
      feedbackCopia.setAttribute('data-estado', estado);
    } else {
      feedbackCopia.removeAttribute('data-estado');
    }
  }

  function copiarComAreaTemporaria(texto) {
    const area = document.createElement('textarea');
    area.value = texto;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, texto.length);
    let copiou = false;
    try {
      copiou = document.execCommand('copy');
    } catch (erro) {
      copiou = false;
    }
    document.body.removeChild(area);
    return copiou;
  }

  function copiarComFallback(texto) {
    return new Promise(function (resolver) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(texto).then(
          function () { resolver(true); },
          function () { resolver(copiarComAreaTemporaria(texto)); }
        );
      } else {
        resolver(copiarComAreaTemporaria(texto));
      }
    });
  }

  if (botaoCopiar) {
    botaoCopiar.addEventListener('click', function () {
      const email = botaoCopiar.getAttribute('data-email') || EMAIL_CONTATO;
      const rotulo = botaoCopiar.querySelector('[data-rotulo-copia]');
      window.clearTimeout(temporizadorCopia);

      copiarComFallback(email).then(function (copiou) {
        if (copiou) {
          botaoCopiar.classList.add('copiado');
          if (rotulo) {
            rotulo.textContent = 'Copiado!';
          }
          anunciarCopia('E-mail copiado para a área de transferência.', 'sucesso');
          temporizadorCopia = window.setTimeout(function () {
            botaoCopiar.classList.remove('copiado');
            if (rotulo) {
              rotulo.textContent = 'Copiar e-mail';
            }
          }, 2600);
        } else {
          anunciarCopia('Não foi possível copiar automaticamente. O endereço é ' + email + '.', 'erro');
        }
        if (document.activeElement !== botaoCopiar) {
          botaoCopiar.focus({ preventScroll: true });
        }
      });
    });
  }

  /* Ano no rodapé ----------------------------------------------------------- */
  const anoAtual = document.getElementById('ano-atual');
  if (anoAtual) {
    anoAtual.textContent = String(new Date().getFullYear());
  }
})();
