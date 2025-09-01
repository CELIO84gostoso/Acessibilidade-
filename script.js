document.addEventListener('DOMContentLoaded', function(){
    const botaoDEAcessibilidade = document.getElementById('botao-Acessibilidade');
    const OpçoesDeAcessiblidade = document.getElementById('Opçoes-Acessibilidade');

    botaoDEAcessibilidade.addEventListener('click', function(){
        botaoDEAcessibilidade.classList.toggle('rotacao-botao')
    }
    
    const aumentaFonteBotao = document.getElementById('Aumentar-Fonte');
    const diminuiFonteBotao = document.getElementById('diminuir-Fonte');

    let tammanhoAtualFonte = 1;

    aumentaFonteBotao.addEventListener('click', function(){
        tammanhoAtualFonte += 0,1;
        document.body.style.fonntsize = `${tammanhoAtualFonte}rem`
    })

    diminuiFonteBotao.addEventListener('click', function(){
        tammanhoAtualFonte += 0,1;
        document.body.style.fonntsize = `${tammanhoAtualFonte}rem`
    })
})