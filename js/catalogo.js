
/* =========================================
   BRAINROT LAB — FUNCIONALIDADES DO CATÁLOGO
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTOS DA PÁGINA

    const grade = document.querySelector("#grade-catalogo");

    const formularioCabecalho = document.querySelector("#pesquisa-cabecalho");
    const campoBusca = formularioCabecalho?.querySelector("input");

    const filtroCategoria = document.querySelector("#filtro-categoria");
    const ordenarProdutos = document.querySelector("#ordenar-produtos");

    const quantidadeResultados = document.querySelector("#quantidade-resultados");
    const totalProdutos = document.querySelector("#total-produtos");
    const mensagemVazia = document.querySelector("#mensagem-vazia");

    if (!grade || !campoBusca) {
        return;
    }


    // RECUPERAR PESQUISA RECEBIDA PELA URL

    const parametros = new URLSearchParams(window.location.search);

    campoBusca.value = parametros.get("busca") || "";


    // GUARDAR OS PRODUTOS ORIGINAIS

    const produtos = Array.from(grade.querySelectorAll(".card-produto"));


    // ATUALIZAR OS NÚMEROS INICIAIS

    totalProdutos.textContent = produtos.length;
    quantidadeResultados.textContent = produtos.length;


    // FUNÇÃO PRINCIPAL DE FILTRO

    function atualizarCatalogo() {

        const textoBusca = campoBusca.value
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();

        const categoriaSelecionada = filtroCategoria.value;
        const ordemSelecionada = ordenarProdutos.value;


        // FILTRAR PRODUTOS

        const produtosFiltrados = produtos.filter((produto) => {

            const nome = produto.dataset.nome
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "");

            const categoria = produto.dataset.categoria;

            const combinaNome = nome.includes(textoBusca);

            const combinaCategoria =
                categoriaSelecionada === "todos" ||
                categoria === categoriaSelecionada;

            return combinaNome && combinaCategoria;
        });


        // ORDENAR PRODUTOS

        if (ordemSelecionada === "menor-preco") {

            produtosFiltrados.sort((a, b) => {
                return Number(a.dataset.preco) - Number(b.dataset.preco);
            });

        } else if (ordemSelecionada === "maior-preco") {

            produtosFiltrados.sort((a, b) => {
                return Number(b.dataset.preco) - Number(a.dataset.preco);
            });

        } else if (ordemSelecionada === "nome") {

            produtosFiltrados.sort((a, b) => {
                return a.dataset.nome.localeCompare(b.dataset.nome, "pt-BR");
            });

        }


        // LIMPAR A GRADE

        grade.innerHTML = "";


        // COLOCAR OS PRODUTOS FILTRADOS NA TELA

        produtosFiltrados.forEach((produto) => {
            grade.appendChild(produto);
        });


        // ATUALIZAR A QUANTIDADE

        quantidadeResultados.textContent = produtosFiltrados.length;


        // MOSTRAR OU ESCONDER A MENSAGEM DE RESULTADO VAZIO

        if (produtosFiltrados.length === 0) {

            mensagemVazia.hidden = false;

        } else {

            mensagemVazia.hidden = true;

        }

    }


    // PESQUISA EM TEMPO REAL PELO CABEÇALHO

    campoBusca.addEventListener("input", atualizarCatalogo);


    // PESQUISA AO CLICAR NO BOTÃO DO CABEÇALHO

    if (formularioCabecalho) {

        formularioCabecalho.addEventListener("submit", (evento) => {

            evento.preventDefault();

            atualizarCatalogo();

            document.querySelector(".catalogo-controles").scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });

    }


    // FILTRO POR CATEGORIA

    filtroCategoria.addEventListener("change", atualizarCatalogo);


    // ORDENAÇÃO

    ordenarProdutos.addEventListener("change", atualizarCatalogo);


    // INICIAR CATÁLOGO

    atualizarCatalogo();

});
