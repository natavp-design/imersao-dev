let cardContainer = document.querySelector(".card-container");
let dados = [];

async function iniciarBusca() {
    // Carrega os dados do JSON apenas na primeira busca
    if (dados.length === 0) {
        try {
            const resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (error) {
            console.error("Erro ao buscar os dados:", error);
            return; // Interrompe a execução se houver erro
        }
    }

    const termoBusca = document.getElementById("searchInput").value.toLowerCase();
    const dadosFiltrados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `<h2>${dado.nome}</h2><p>${dado.data_criacao}</p><p>${dado.descricao}</p><a href="${dado.link_oficial}" target="_blank">Saiba mais</a>`;
        cardContainer.appendChild(article);
    }
}