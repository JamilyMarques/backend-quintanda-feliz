/**
 * Gera a nota fiscal baseada no produto selecionado e quantidade.
 */
function gerarNota() {
    // Captura os elementos do DOM
    const select = document.getElementById('select-prod');
    const inputQtd = document.getElementById('input-qtd');
    
    // Pega os dados do produto selecionado
    const opcaoSelecionada = select.options[select.selectedIndex];
    const nomeComCodigo = opcaoSelecionada.text;
    const nomeApenas = nomeComCodigo.split(' - ')[1];
    const precoUnitario = parseFloat(opcaoSelecionada.getAttribute('data-preco'));
    const quantidade = parseInt(inputQtd.value);

    // Validação simples
    if (quantidade <= 0 || isNaN(quantidade)) {
        alert("Por favor, insira uma quantidade válida.");
        return;
    }

    // Cálculo do valor total
    const valorTotal = precoUnitario * quantidade;

    // Gerar número da ficha aleatório (0 a 99)
    const numeroFicha = Math.floor(Math.random() * 100).toString().padStart(2, '0');

    // Atualizar o conteúdo da Nota Fiscal no HTML
    document.getElementById('data-nota').innerText = new Date().toLocaleString('pt-BR');
    document.getElementById('nota-prod-nome').innerText = nomeApenas.toUpperCase();
    document.getElementById('nota-detalhe').innerText = `${quantidade} UN x R$ ${precoUnitario.toFixed(2)}`;
    document.getElementById('nota-prod-total').innerText = `R$ ${valorTotal.toFixed(2)}`;
    document.getElementById('nota-valor-final').innerText = `R$ ${valorTotal.toFixed(2)}`;
    document.getElementById('num-ficha').innerText = numeroFicha;

    // Exibir o modal com a nota
    document.getElementById('container-nota').style.display = 'flex';
}

/**
 * Fecha o modal e limpa os campos para uma nova venda.
 */
function fecharNota() {
    document.getElementById('container-nota').style.display = 'none';
    document.getElementById('input-qtd').value = 1;
    document.getElementById('select-prod').selectedIndex = 0;
}

// Lista de produtos com ícones
const produtos = [
    { id: 1, nome: "Cafezinho", preco: 0.50, icon: "☕" },
    { id: 2, nome: "Pão com manteiga", preco: 1.20, icon: "🥖" },
    { id: 3, nome: "Misto quente", preco: 1.75, icon: "🥪" },
    { id: 4, nome: "Misto quente com ovo", preco: 2.00, icon: "🍳" },
    { id: 5, nome: "Suco natural", preco: 2.25, icon: "🍹" },
    { id: 6, nome: "Suco em lata", preco: 3.00, icon: "🥤" },
    { id: 7, nome: "Pão de queijo", preco: 1.00, icon: "🥯" },
    { id: 8, nome: "Porção P.Q. (10u)", preco: 2.50, icon: "🛍️" }
];

let produtoSelecionado = null;

// Função para renderizar os cards na tela
function renderizarProdutos() {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = ''; // Limpa o grid

    produtos.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <span class="icon">${prod.icon}</span>
            <span class="name">${prod.nome}</span>
            <span class="price">R$ ${prod.preco.toFixed(2)}</span>
        `;
        
        card.onclick = () => {
            // Remove seleção de todos e adiciona no clicado
            document.querySelectorAll('.product-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            produtoSelecionado = prod;
        };
        
        grid.appendChild(card);
    });
}

// Inicia a renderização ao carregar a página
renderizarProdutos();

// Modifique sua função gerarNota para usar a variável 'produtoSelecionado'
function gerarNota() {
    const inputQtd = document.getElementById('input-qtd');
    const quantidade = parseInt(inputQtd.value);

    if (!produtoSelecionado) {
        alert("⚠️ Por favor, selecione um produto clicando em um dos cards!");
        return;
    }

    if (quantidade <= 0) {
        alert("⚠️ Insira uma quantidade válida!");
        return;
    }

    const valorTotal = produtoSelecionado.preco * quantidade;
    const numeroFicha = Math.floor(Math.random() * 100).toString().padStart(2, '0');

    // Preencher a Nota
    document.getElementById('data-nota').innerText = new Date().toLocaleString('pt-BR');
    document.getElementById('nota-prod-nome').innerText = produtoSelecionado.nome.toUpperCase();
    document.getElementById('nota-detalhe').innerText = `${quantidade} UN x R$ ${produtoSelecionado.preco.toFixed(2)}`;
    document.getElementById('nota-prod-total').innerText = `R$ ${valorTotal.toFixed(2)}`;
    document.getElementById('nota-valor-final').innerText = `R$ ${valorTotal.toFixed(2)}`;
    document.getElementById('num-ficha').innerText = numeroFicha;

    document.getElementById('container-nota').style.display = 'flex';
}

function fecharNota() {
    document.getElementById('container-nota').style.display = 'none';
    document.getElementById('input-qtd').value = 1;
    produtoSelecionado = null;
    document.querySelectorAll('.product-card').forEach(c => c.classList.remove('selected'));
}