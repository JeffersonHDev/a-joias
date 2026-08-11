function filtrarProdutos(categoria, elemento) {
    const secoes = document.querySelectorAll('.secao-metal');

    secoes.forEach(secao=> {
        if (categoria === 'todos'|| secao.classList.contains(categoria)) {
        secao.Style.display ='block';
    } else {
        secao.style.display='none';
    }
});

const botoes = document.querySelectorAll('.btn-filtro');
botoes.forEach(botao => {
    botao.classList.remove('ativo');
});

if(elemento) {
    elemento.classList.add('ativo');
}

}

