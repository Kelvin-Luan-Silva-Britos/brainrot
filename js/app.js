
/* =========================================
   BRAINROT LAB — FUNCIONALIDADES GERAIS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. ARMAZENAMENTO
    // =====================================

    const CHAVE_FAVORITOS = "brainrotLab_favoritos";
    const CHAVE_CARRINHO = "brainrotLab_carrinho";

    function carregarDados(chave) {
        try {
            return JSON.parse(localStorage.getItem(chave)) || [];
        } catch {
            return [];
        }
    }

    let favoritos = carregarDados(CHAVE_FAVORITOS);
    let carrinho = carregarDados(CHAVE_CARRINHO);

    function salvarDados() {
        localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(favoritos));
        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
    }


    // =====================================
    // 2. IDENTIFICAÇÃO DOS PRODUTOS
    // =====================================

    function normalizarNome(nome) {
        return nome
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }

    function obterProduto(card) {

        const imagem = card.querySelector(".produto-visual img");
        const titulo = card.querySelector(".produto-info h3");
        const precoHTML = card.querySelector(".produto-rodape strong");

        const nome = card.dataset.nome || titulo?.textContent.trim();

        let preco;

        if (card.dataset.preco) {
            preco = Number(card.dataset.preco);
        } else {
            preco = Number(
                precoHTML?.textContent
                    .replace(/\./g, "")
                    .replace(",", ".")
            );
        }

        return {
            nome: nome,
            chave: normalizarNome(nome),
            preco: preco,
            imagem: imagem?.src || "",
            categoria: card.dataset.categoria || ""
        };
    }


    // =====================================
    // 3. ATUALIZAR FAVORITOS NA TELA
    // =====================================

    function atualizarFavoritos() {

        const cards = document.querySelectorAll(".card-produto");

        cards.forEach((card) => {

            const botao = card.querySelector(".favorite-btn");

            if (!botao) return;

            const produto = obterProduto(card);

            const estaFavoritado = favoritos.some((item) => {
                return item.chave === produto.chave;
            });

            botao.classList.toggle("active", estaFavoritado);

            botao.setAttribute("aria-pressed", estaFavoritado);

        });

    }


    // =====================================
    // 4. ADICIONAR OU REMOVER FAVORITOS
    // =====================================

    document.addEventListener("click", (evento) => {

        const botao = evento.target.closest(".favorite-btn");

        if (!botao) return;

        const card = botao.closest(".card-produto");

        if (!card) return;

        const produto = obterProduto(card);

        const indice = favoritos.findIndex((item) => {
            return item.chave === produto.chave;
        });

        if (indice >= 0) {

            favoritos.splice(indice, 1);

        } else {

            favoritos.push(produto);

        }

        salvarDados();
        atualizarFavoritos();

    });


    // =====================================
    // 5. ATUALIZAR CONTADOR DO CARRINHO
    // =====================================

    function atualizarContadorCarrinho() {

        const contador = document.querySelector(".contador-carrinho");

        if (!contador) return;

        const quantidade = carrinho.reduce((total, item) => {
            return total + item.quantidade;
        }, 0);

        contador.textContent = quantidade;

    }


    // =====================================
    // 6. ADICIONAR PRODUTOS AO CARRINHO
    // =====================================

    document.addEventListener("click", (evento) => {

        const botao = evento.target.closest(".botao-adicionar");

        if (!botao) return;

        const card = botao.closest(".card-produto");

        if (!card) return;

        const produto = obterProduto(card);

        const produtoExistente = carrinho.find((item) => {
            return item.chave === produto.chave;
        });

        if (produtoExistente) {

            produtoExistente.quantidade++;

        } else {

            carrinho.push({
                ...produto,
                quantidade: 1
            });

        }

        salvarDados();
        atualizarContadorCarrinho();

    });


    // =====================================
    // 7. PESQUISA DO CABEÇALHO
    // =====================================

    const formularioPesquisa = document.querySelector(".barra-pesquisa");

    if (formularioPesquisa) {

        formularioPesquisa.addEventListener("submit", (evento) => {

            // O catálogo já possui seu próprio sistema de pesquisa.
            if (document.querySelector("#grade-catalogo")) {
                return;
            }

            evento.preventDefault();

            const campo = formularioPesquisa.querySelector("input");

            const pesquisa = campo.value.trim();

            if (!pesquisa) return;

            const estaNaPastaPages = window.location.pathname.includes("/pages/");

            const destino = estaNaPastaPages
                ? "catalogo.html"
                : "pages/catalogo.html";

            window.location.href =
                destino + "?busca=" + encodeURIComponent(pesquisa);

        });

    }


    // =====================================
    // 8. INICIALIZAÇÃO
    // =====================================

    atualizarFavoritos();
    atualizarContadorCarrinho();

});
