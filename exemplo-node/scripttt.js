
// CONFIGURAÇÕES DO ESTACIONAMENTO

const TOTAL_VAGAS = 20;

let veiculos = [];

let totalArrecadado = 0;


// TABELA DE PREÇOS

const precos = {

    carro: {
        fixo: 12,
        extra: 3,
        nome: "Carro",
        icone: "🚗"
    },

    moto: {
        fixo: 7,
        extra: 2,
        nome: "Moto",
        icone: "🏍️"
    },

    caminhao: {
        fixo: 25,
        extra: 5,
        nome: "Caminhão",
        icone: "🚚"
    }

};


// FORMATAR DINHEIRO

function formatarDinheiro(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}


// REGISTRAR ENTRADA

function registrarEntrada() {

    let placa = document.getElementById("placa").value
        .trim()
        .toUpperCase();

    let tipo = document.getElementById("tipo").value;

    // VALIDAR CAMPOS

    if (placa === "" || tipo === "") {

        alert("Preencha a placa e escolha o tipo de veículo!");

        return;

    }

    // VALIDAR FORMATO DA PLACA

    if (!/^[A-Z0-9-]{3,10}$/.test(placa)) {

        alert("Digite uma placa válida!");

        return;

    }

    // VERIFICAR VAGAS

    if (veiculos.length >= TOTAL_VAGAS) {

        alert("Estacionamento lotado! Não há vagas disponíveis.");

        return;

    }

    // VERIFICAR PLACA REPETIDA

    let placaExiste = veiculos.some(function(veiculo) {

        return veiculo.placa === placa;

    });

    if (placaExiste) {

        alert("Este veículo já está estacionado!");

        return;

    }

    // CRIAR VEÍCULO

    let novoVeiculo = {

        id: Date.now() + Math.random(),

        placa: placa,

        tipo: tipo,

        entrada: new Date()

    };

    veiculos.push(novoVeiculo);

    // LIMPAR CAMPOS

    document.getElementById("placa").value = "";

    document.getElementById("tipo").value = "";

    // ATUALIZAR SISTEMA

    atualizarSistema();

    alert("Entrada registrada com sucesso!");

}


// REGISTRAR SAÍDA

function registrarSaida() {

    let id = Number(
        document.getElementById("veiculoSaida").value
    );

    let tempo = Number(
        document.getElementById("tempo").value
    );

    if (!id) {

        alert("Selecione um veículo!");

        return;

    }

    if (!Number.isFinite(tempo) || tempo <= 0) {

        alert("Digite um tempo de permanência válido!");

        return;

    }

    // LOCALIZAR VEÍCULO

    let indice = veiculos.findIndex(function(veiculo) {

        return veiculo.id === id;

    });

    if (indice === -1) {

        alert("Veículo não encontrado!");

        return;

    }

    let veiculo = veiculos[indice];

    let preco = precos[veiculo.tipo];

    let valorFinal = calcularValor(veiculo.tipo, tempo);

    // ADICIONAR À ARRECADAÇÃO

    totalArrecadado += valorFinal;

    // MOSTRAR COMPROVANTE

    mostrarComprovante(veiculo, tempo, valorFinal);

    // REMOVER VEÍCULO DO ESTACIONAMENTO

    veiculos.splice(indice, 1);

    // LIMPAR CAMPOS

    document.getElementById("tempo").value = "";

    // ATUALIZAR SISTEMA

    atualizarSistema();

}


// CALCULAR VALOR DO ESTACIONAMENTO

function calcularValor(tipo, horas) {

    let preco = precos[tipo];

    // ATÉ DUAS HORAS: VALOR FIXO

    if (horas <= 2) {

        return preco.fixo;

    }

    // HORAS EXTRAS

    let horasExtras = Math.ceil(horas - 2);

    return preco.fixo + (horasExtras * preco.extra);

}


// MOSTRAR COMPROVANTE

function mostrarComprovante(veiculo, horas, valor) {

    let preco = precos[veiculo.tipo];

    let horasExtras = Math.max(0, Math.ceil(horas - 2));

    let resultado = document.getElementById("resultado");

    let dados = document.getElementById("dadosPagamento");

    dados.innerHTML = `
        <strong>Placa:</strong> ${veiculo.placa}<br>

        <strong>Veículo:</strong>
        ${preco.icone} ${preco.nome}<br>

        <strong>Tempo de permanência:</strong>
        ${horas} hora(s)<br>

        <strong>Valor fixo:</strong>
        ${formatarDinheiro(preco.fixo)}<br>

        <strong>Horas extras:</strong>
        ${horasExtras}<br>

        <strong>Valor por hora extra:</strong>
        ${formatarDinheiro(preco.extra)}<br>

        <strong>VALOR TOTAL:</strong>
        ${formatarDinheiro(valor)}
    `;

    resultado.classList.remove("esconder");

}


// ATUALIZAR SISTEMA

function atualizarSistema() {

    // ATUALIZAR QUANTIDADE DE VAGAS

    let ocupadas = veiculos.length;

    let disponiveis = TOTAL_VAGAS - ocupadas;

    document.getElementById("totalVagas").textContent =
        TOTAL_VAGAS;

    document.getElementById("ocupadas").textContent =
        ocupadas;

    document.getElementById("disponiveis").textContent =
        disponiveis;

    document.getElementById("arrecadacao").textContent =
        formatarDinheiro(totalArrecadado);

    // ATUALIZAR LISTA

    atualizarListaVeiculos();

    // ATUALIZAR OPÇÕES DE SAÍDA

    atualizarSelecao();

}


// MOSTRAR VEÍCULOS ESTACIONADOS

function atualizarListaVeiculos() {

    let lista = document.getElementById("listaVeiculos");

    lista.innerHTML = "";

    if (veiculos.length === 0) {

        lista.innerHTML = `
            <p class="vazio">
                Nenhum veículo estacionado.
            </p>
        `;

        return;

    }

    veiculos.forEach(function(veiculo) {

        let preco = precos[veiculo.tipo];

        let item = document.createElement("div");

        item.className = "veiculo";

        let info = document.createElement("div");

        info.className = "veiculo-info";

        let icone = document.createElement("span");

        icone.className = "veiculo-icone";

        icone.textContent = preco.icone;

        let detalhes = document.createElement("div");

        let placa = document.createElement("p");

        placa.textContent = veiculo.placa;

        let tipo = document.createElement("small");

        tipo.textContent = preco.nome;

        let entrada = document.createElement("small");

        entrada.textContent =
            "Entrada: " +
            veiculo.entrada.toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit"
            });

        detalhes.appendChild(placa);

        detalhes.appendChild(tipo);

        detalhes.appendChild(entrada);

        info.appendChild(icone);

        info.appendChild(detalhes);

        let status = document.createElement("span");

        status.className = "status";

        status.textContent = "Estacionado";

        item.appendChild(info);

        item.appendChild(status);

        lista.appendChild(item);

    });

}


// ATUALIZAR SELEÇÃO DE SAÍDA

function atualizarSelecao() {

    let select = document.getElementById("veiculoSaida");

    select.innerHTML = "";

    if (veiculos.length === 0) {

        let opcao = document.createElement("option");

        opcao.value = "";

        opcao.textContent = "Nenhum veículo disponível";

        select.appendChild(opcao);

        return;

    }

    let primeiraOpcao = document.createElement("option");

    primeiraOpcao.value = "";

    primeiraOpcao.textContent = "Selecione um veículo";

    select.appendChild(primeiraOpcao);

    veiculos.forEach(function(veiculo) {

        let opcao = document.createElement("option");

        opcao.value = veiculo.id;

        opcao.textContent =
            veiculo.placa + " - " +
            precos[veiculo.tipo].nome;

        select.appendChild(opcao);

    });

}
