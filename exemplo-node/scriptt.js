
/* LISTA DE PRODUTOS */

let produtos = [];


/* CATEGORIAS E PALAVRAS-CHAVE */

const categorias = {

    "🧹 Limpeza": [
        "detergente", "sabão", "sabao", "desinfetante",
        "água sanitária", "agua sanitaria", "amaciante",
        "esponja", "vassoura", "rodo", "limpador",
        "sabão em pó", "sabao em po", "multiuso"
    ],

    "🍎 Frutas e Verduras": [
        "maçã", "maca", "banana", "laranja", "uva",
        "melancia", "mamão", "mamao", "abacaxi",
        "pera", "morango", "limão", "limao",
        "alface", "tomate", "cenoura", "batata",
        "cebola", "alho", "pepino", "couve"
    ],

    "🛍️ Mercearia": [
        "arroz", "feijão", "feijao", "macarrão",
        "macarrao", "açúcar", "acucar", "sal",
        "farinha", "óleo", "oleo", "café", "cafe",
        "biscoito", "bolacha", "milho", "molho",
        "aveia", "fubá", "fuba"
    ],

    "🧊 Congelados": [
        "sorvete", "pizza congelada", "hambúrguer",
        "hamburguer", "nuggets", "lasanha congelada",
        "batata congelada", "polpa de fruta"
    ],

    "🥤 Bebidas": [
        "água", "agua", "suco", "refrigerante",
        "chá", "cha", "energético", "energetico"
    ],

    "🧴 Higiene Pessoal": [
        "shampoo", "condicionador", "sabonete",
        "creme dental", "pasta de dente",
        "escova de dentes", "desodorante",
        "papel higiênico", "papel higienico",
        "fio dental", "absorvente"
    ],

    "🥛 Laticínios": [
        "leite", "queijo", "iogurte", "manteiga",
        "requeijão", "requeijao", "creme de leite",
        "leite condensado", "margarina"
    ],

    "🥩 Carnes": [
        "carne", "frango", "peixe", "linguiça",
        "linguica", "bacon", "costela", "picanha",
        "filé", "file", "salsicha"
    ]

};


/* NORMALIZAR TEXTO */

function normalizar(texto) {

    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

}


/* IDENTIFICAR CATEGORIA */

function identificarCategoria(nome) {

    let produto = normalizar(nome);

    for (let categoria in categorias) {

        let palavras = categorias[categoria];

        let encontrado = palavras.some(function(palavra) {

            let termo = normalizar(palavra);

            let regex = new RegExp(
                "(^|[^a-z0-9])" + termo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") +
                "($|[^a-z0-9])",
                "i"
            );

            return regex.test(produto);

        });

        if (encontrado) {
            return categoria;
        }

    }

    return "📦 Outros";

}


/* ADICIONAR PRODUTO */

function adicionarProduto() {

    let campo = document.getElementById("produto");

    let nome = campo.value.trim();

    if (nome === "") {

        alert("Digite o nome de um produto!");

        return;

    }

    let categoria = identificarCategoria(nome);

    let novoProduto = {

        id: Date.now() + Math.random(),

        nome: nome,

        categoria: categoria,

        comprado: false

    };

    produtos.push(novoProduto);

    // LIMPAR CAMPO

    campo.value = "";

    campo.focus();

    // ATUALIZAR LISTA

    atualizarLista();

}


/* MOSTRAR PRODUTOS */

function atualizarLista() {

    let lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    if (produtos.length === 0) {

        lista.innerHTML = `
            <p class="vazio">
                Sua lista está vazia. Adicione um produto!
            </p>
        `;

    } else {

        let todasCategorias = [
            ...Object.keys(categorias),
            "📦 Outros"
        ];

        todasCategorias.forEach(function(categoria) {

            let itens = produtos.filter(function(produto) {

                return produto.categoria === categoria;

            });

            // MOSTRAR SOMENTE CATEGORIAS COM PRODUTOS

            if (itens.length > 0) {

                let secao = document.createElement("div");

                secao.className = "categoria";

                // TÍTULO E QUANTIDADE

                let titulo = document.createElement("h3");

                let nomeCategoria = document.createElement("span");

                nomeCategoria.textContent = categoria;

                let quantidade = document.createElement("span");

                quantidade.className = "quantidade";

                quantidade.textContent = itens.length + " produto(s)";

                titulo.appendChild(nomeCategoria);

                titulo.appendChild(quantidade);

                secao.appendChild(titulo);

                // CRIAR CADA PRODUTO

                itens.forEach(function(produto) {

                    let item = document.createElement("div");

                    item.className = "item";

                    let info = document.createElement("div");

                    info.className = "item-info";

                    // CHECKBOX

                    let checkbox = document.createElement("input");

                    checkbox.type = "checkbox";

                    checkbox.checked = produto.comprado;

                    checkbox.addEventListener("change", function() {

                        marcarComprado(produto.id);

                    });

                    // NOME DO PRODUTO

                    let nome = document.createElement("span");

                    nome.textContent = produto.nome;

                    if (produto.comprado) {

                        nome.classList.add("comprado");

                    }

                    info.appendChild(checkbox);

                    info.appendChild(nome);

                    // BOTÃO EXCLUIR

                    let botao = document.createElement("button");

                    botao.textContent = "Excluir";

                    botao.addEventListener("click", function() {

                        excluirProduto(produto.id);

                    });

                    item.appendChild(info);

                    item.appendChild(botao);

                    secao.appendChild(item);

                });

                lista.appendChild(secao);

            }

        });

    }

    atualizarResumo();

}


/* MARCAR PRODUTO COMPRADO */

function marcarComprado(id) {

    let produto = produtos.find(function(item) {

        return item.id === id;

    });

    if (produto) {

        produto.comprado = !produto.comprado;

    }

    atualizarLista();

}


/* EXCLUIR PRODUTO */

function excluirProduto(id) {

    produtos = produtos.filter(function(item) {

        return item.id !== id;

    });

    atualizarLista();

}


/* ATUALIZAR QUANTIDADES */

function atualizarResumo() {

    let total = produtos.length;

    let comprados = produtos.filter(function(item) {

        return item.comprado;

    }).length;

    let pendentes = total - comprados;

    document.getElementById("total").textContent = total;

    document.getElementById("comprados").textContent = comprados;

    document.getElementById("pendentes").textContent = pendentes;

}


/* LIMPAR LISTA */

function limparLista() {

    if (produtos.length === 0) {

        alert("Sua lista já está vazia!");

        return;

    }

    let confirmar = confirm(
        "Deseja realmente excluir todos os produtos?"
    );

    if (confirmar) {

        produtos = [];

        atualizarLista();

    }

}


/* ADICIONAR PRODUTO COM ENTER */

document.getElementById("produto").addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            adicionarProduto();

        }

    }
);
