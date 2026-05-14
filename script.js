const botoesProximo = document.querySelectorAll('.btn-proximo');

botoesProximo.forEach(botao => {
    botao.addEventListener('click', function() {
        const passoAtual = document.querySelector('.passo.ativo');
        const proximoPassoId = 'passo-' + this.getAttribute('data-proximo');
        
        passoAtual.classList.remove('ativo');
        document.getElementById(proximoPassoId).classList.add('ativo');
    });
});
