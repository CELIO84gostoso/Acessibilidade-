document.addEventListener('DOMContentLoaded', function(){
const botaoDeAcessibilidade = document.getElementById('Botao-Acessibilidade');
const opçoesDeAcessibilidade = document.getElementById('Opçoes-Acessibilidade');

botaoDeAcessibilidade.addEventListener('click', function(){
botaoDeAcessibilidade.classList.toggle('Rotaçao-Botao')
opçoesDeAcessibilidade.classList.toggle('Apresenta-Lista')

    const botaoSElecionado = botaoDeAcessibilidade.getAttribute('aria-expanded') === 'true';
    botaoDeAcessibilidade.setAttribute('aria-expanded', !botaoSElecionado)
})

const aumentaFonteBotao = document.getElementByld('Aumentar-Fonte');
const diminuiFonteBotao = document.getElementByld('Diminuir-Fonte');

const alternacontraste = doucument.getElementById('Alterna-contraste');

let tamanhoAtualFonte = 1;

aumentaFonteBotao.addEventListener('click', function(){
tamanhoAtualFonte += 0,1;
document.body.style.fontSize = `${tamanhoAtualFonte}rem`
})

diminuiFonteBotao.addEventListener('click', function(){
tamanhoAtualFonte -= 0,1;
document.body.style.fontSize = `${tamanhoAtualFonte}rem`
})

   alternacontraste.addEventListener('click', function(){
       document.body.classList.toggle('alto-contraste')
   })
})
scrollReveal().reveal('#inicio', {delay: 500});
scrollReveal().reveal('#tropicalia', {delay: 500});
scrollReveal().reveal('#galeria', {delay: 500});
scrollReveal().reveal('#contato', {delay: 500});