// Inicia o array tentando buscar dados salvos; se não houver, começa vazio
let sorteados = JSON.parse(localStorage.getItem('historicoSorteio2')) || [];

// Executa ao carregar a página para mostrar o histórico antigo
window.onload = function() {
    if (sorteados.length > 0) {
        document.getElementById('resultado').innerText = sorteados[0];
        atualizarHistorico();
    }
};

function gerarNumero() {
    const min = 1;
    const max = 480;

    if (sorteados.length >= max) {
        alert("Todos os números já foram sorteados!");
        return;
    }

    let numeroSorteado;
    do {
        numeroSorteado = Math.floor(Math.random() * (max - min + 1)) + min;
    } while (sorteados.includes(numeroSorteado));

    sorteados.unshift(numeroSorteado);

    // SALVAR: Transforma o array em texto e guarda no navegador
    localStorage.setItem('historicoSorteio2', JSON.stringify(sorteados));

    document.getElementById('resultado').innerText = numeroSorteado;
    atualizarHistorico();
}

function atualizarHistorico() {
    const divHistorico = document.getElementById('historico');
    divHistorico.innerHTML = sorteados.join(', ');
}

function reiniciar() {
    if (confirm("Deseja apagar todo o histórico?")) {
        sorteados = [];
        localStorage.removeItem('historicoSorteio2'); // Limpa o banco de dados
        document.getElementById('resultado').innerText = '--';
        document.getElementById('historico').innerHTML = '';
    }
}