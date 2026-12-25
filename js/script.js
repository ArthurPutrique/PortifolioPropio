/**
 * PORTFÓLIO — ARTHUR BERTOLO
 * Interações da página: navegação, animações, filtros e efeitos de rolagem.
 * Este arquivo contém apenas comportamento; estilos ficam em css/style.css.
 */

// -----------------------------------------------------------------------------
// 1. FUNÇÕES AUXILIARES E ELEMENTOS PRINCIPAIS
// -----------------------------------------------------------------------------
// Atalhos para selecionar elementos. Centralizar essas funções evita repetição.
const selecionar = (seletor, raiz = document) => raiz.querySelector(seletor);
const selecionarTodos = (seletor, raiz = document) => [...raiz.querySelectorAll(seletor)];

// Elementos usados em mais de uma interação.
const cabecalho = selecionar('#cabecalho');
const barraProgresso = selecionar('#barra-progresso');
const brilhoCursor = selecionar('#brilho-cursor');

// -----------------------------------------------------------------------------
// 2. EFEITOS DE ROLAGEM
// -----------------------------------------------------------------------------
/** Atualiza a barra superior e o estilo do cabeçalho conforme a rolagem. */
function atualizarRolagem() {
    const alturaRolavel = document.documentElement.scrollHeight - window.innerHeight;
    const porcentagem = alturaRolavel > 0 ? (window.scrollY / alturaRolavel) * 100 : 0;

    if (barraProgresso) {
        barraProgresso.style.width = `${porcentagem}%`;
    }

    if (cabecalho) {
        cabecalho.classList.toggle('rolado', window.scrollY > 25);
    }
}

// O evento passivo evita bloquear a rolagem enquanto a página é movimentada.
window.addEventListener('scroll', atualizarRolagem, { passive: true });
atualizarRolagem();

// -----------------------------------------------------------------------------
// 3. ANIMAÇÕES DE ENTRADA
// -----------------------------------------------------------------------------
/** Revela elementos quando entram na área visível da tela. */
const observadorEntrada = new IntersectionObserver((entradas, observador) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
            // Para de observar o elemento depois da primeira animação.
            observador.unobserve(entrada.target);
        }
    });
}, { threshold: 0.12 });

selecionarTodos('.animar-entrada').forEach((elemento) => {
    observadorEntrada.observe(elemento);
});

// -----------------------------------------------------------------------------
// 4. MENU PARA DISPOSITIVOS MÓVEIS
// -----------------------------------------------------------------------------
// Menu móvel: abre e fecha ao tocar no botão.
const botaoMenu = selecionar('#botao-menu');
const linksNavegacao = selecionar('#links-navegacao');

if (botaoMenu && linksNavegacao) {
    botaoMenu.addEventListener('click', () => {
        const menuAberto = linksNavegacao.classList.toggle('aberto');
        botaoMenu.setAttribute('aria-expanded', String(menuAberto));
        botaoMenu.setAttribute('aria-label', menuAberto ? 'Fechar menu' : 'Abrir menu');
    });

    // Ao escolher uma seção, fecha o menu para liberar a área de conteúdo no celular.
    selecionarTodos('#links-navegacao a').forEach((link) => {
        link.addEventListener('click', () => {
            linksNavegacao.classList.remove('aberto');
            botaoMenu.setAttribute('aria-expanded', 'false');
            botaoMenu.setAttribute('aria-label', 'Abrir menu');
        });
    });
}

// -----------------------------------------------------------------------------
// 5. FILTROS DA ÁREA DE PROJETOS
// -----------------------------------------------------------------------------
/** Filtra os cartões pela categoria indicada em data-filtro/data-categoria. */
selecionarTodos('.filtro-projeto').forEach((botao) => {
    botao.addEventListener('click', () => {
        selecionarTodos('.filtro-projeto').forEach((item) => {
            item.classList.remove('ativo');
        });

        botao.classList.add('ativo');
        const filtroSelecionado = botao.dataset.filtro;

        selecionarTodos('.cartao-projeto').forEach((cartao) => {
            const correspondeAoFiltro = filtroSelecionado === 'todos'
                || cartao.dataset.categoria === filtroSelecionado;
            cartao.hidden = !correspondeAoFiltro;
        });
    });
});

// -----------------------------------------------------------------------------
// 6. DESTAQUE DA SEÇÃO ATUAL NA NAVEGAÇÃO
// -----------------------------------------------------------------------------
// Destaca no menu a seção que está ocupando a região central da tela.
const secoes = selecionarTodos('main section[id]');
const linksDasSecoes = selecionarTodos('.links-navegacao a[href^="#"]');

const observadorSecoes = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;

        linksDasSecoes.forEach((link) => {
            const linkApontaParaSecao = link.getAttribute('href') === `#${entrada.target.id}`;
            link.classList.toggle('ativo', linkApontaParaSecao);
        });
    });
}, { rootMargin: '-35% 0px -55% 0px' });

secoes.forEach((secao) => observadorSecoes.observe(secao));

// -----------------------------------------------------------------------------
// 7. EFEITO DE CURSOR E ANO DO RODAPÉ
// -----------------------------------------------------------------------------
// O brilho acompanha o ponteiro somente em dispositivos com mouse ou trackpad.
// Em telas sensíveis ao toque, o elemento é removido para evitar trabalho desnecessário.
if (brilhoCursor && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', (evento) => {
        brilhoCursor.style.left = `${evento.clientX}px`;
        brilhoCursor.style.top = `${evento.clientY}px`;
    }, { passive: true });
} else if (brilhoCursor) {
    brilhoCursor.remove();
}

// Mantém o ano do rodapé atualizado automaticamente.
const elementoAno = selecionar('#ano-atual');
if (elementoAno) {
    elementoAno.textContent = new Date().getFullYear();
}
