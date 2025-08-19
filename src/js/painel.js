/*quando clicar na seta pra avançar temos que esconder todas as imagens e mostrar a próxima imagem

    a imagem atual começa em 0 pq é a 1ª imagem
    assim que for clicado no avançar eu preciso adicionar + 1 ao contador de imagens
    pra poder saber que agora eu vou mostar a segunda imagem

    esconder todas as imagens
    pegar todas as imagens usando o DOM e remover a classe mostrar

    mostrar a proxima imagem 
        pegar todas as imagens, descobrir qual é a proxima, e colocar a classe
        mostrar nela
*/ 

// pega todos os elementos que tiverem a classe imagens
const imagensPainel  = document.querySelectorAll('.imagem-painel')
const setaAvancar = document.getElementById('btn-avancar')
const setaVoltar = document.getElementById('btn-voltar')
let imagemAtual = 0

//quando clicar na seta pra avançar temos que esconder todas as imagens e mostrar a próxima imagem

setaAvancar.addEventListener('click', function(){

    //testa se o contador da imagemAtual é igual ao total de imagens
    const totaldDeImagens = imagensPainel.length - 1;
    if(imagemAtual === totaldDeImagens) {
        return;
    }

    /* a imagem atual começa em 0 pq é a 1ª imagem
    assim que for clicado no avançar eu preciso adicionar + 1 ao contador de imagens
    pra poder saber que agora eu vou mostar a segunda imagem */
    imagemAtual++;

    /* esconder todas as imagens
    pegar todas as imagens usando o DOM e remover a classe mostrar */ 
    imagensPainel.forEach(imagem => {
        imagem.classList.remove('mostrar')
    });

    /* mostrar a proxima imagem 
        pegar todas as imagens, descobrir qual é a proxima, e colocar a classe
        mostrar nela
    */
        imagensPainel[imagemAtual].classList.add('mostrar');

});


//quando clicar na seta pra voltar temos que esconder todas as imagens e mostrar a imagem anterior
setaVoltar.addEventListener('click', function() {
    
    if(imagemAtual === 0) {
        return;
    }
    
    imagemAtual--;

    /* esconder todas as imagens
    pegar todas as imagens usando o DOM e remover a classe mostrar */ 
    imagensPainel.forEach(imagem => {
        imagem.classList.remove('mostrar')
    });

    /* mostrar a imagem anterior 
    pegar todas as imagens, descobrir qual é a anterior, e colocar a classe
    mostrar nela
    */
    imagensPainel[imagemAtual].classList.add('mostrar');

})








/*forma reduzida de código, utiliza menos espaço*/
// function esconderImagens() {
//     imagensPainel.forEach(imagem => {
//         imagem.classList.remove('mostrar')
//     });
// }

// function mostrarImagem(){
//     imagens[imagemAtual].classList.add('mostrar')
// }

// setaAvancar.addEventListener('click', function() {
//     if(imagemAtual !== imagens.length -1) {
//         return;
//     }

//     imagemAtual++;

//     esconderImagens();
//     mostrarImagem();
// })

// setaVoltar.addEventListener('click', function() {
//     if (imagemAtual !== 0 ) {
//      return;
//     }

//     imagemAtual--,

//     esconderImagens();
//     mostrarImagem();
// })