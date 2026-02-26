console.log("xablau") //imprime a palavra xablau na tela, igual echo
function mudaCor(vermelho, verde, azul) //cria uma função que muda a cor
{
    let corFundo= "#" + vermelho + verde + azul //cria uma variável (aceita todos os tipos de informação) e armazena a cor dentro
    let corLetra = "#" + azul + vermelho + verde
    document.body.style.backgroundColor = corFundo //pinta o body
    document.body.style.color = corLetra //faz com que a cor da fonte mude
}
function sorteia()
{
   let sorteado = (Math.random()*16) //gera um número de 0 à 10
   let sorIterio = Math.floor(sorteado) //pega um desses numeros e arredonda para baixo
   let num = "0123456789abcdef" //cria vetor com esses valores
   return num[sorIterio] //retorna o vetor na posição sorteada
}

mudaCor(sorteia(), sorteia(), sorteia()) //chama a função
