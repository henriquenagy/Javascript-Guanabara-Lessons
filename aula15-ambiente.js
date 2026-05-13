let num = [6, 4, 7, 9, 1, 5, 2]
console.log(num) //aqui mostra o resultado com colchetes
console.log(`nosso vetor é o ${num}`) //Sem mostrar colchetes []
num[7] = 12
num.push(16)

let pos = num.indexOf(7)
if (pos == -1) {
  //se não por assim, mostra o valor como negativo -1 pois ele não encontrou
  console.log('O valor não foi encontrado')
} else {
  console.log(`O valor está na posição ${pos}`)
}

console.log(`Valores atualizados ${num}`) //Sem mostrar colchetes []
let comprimentoDoArray = num.length // Obtendo o comprimento do array
console.log(`O comprimento do array é: ${comprimentoDoArray}`)
num.sort() /* Quando você utiliza o método sort em um array em JavaScript, ele realiza a ordenação dos elementos como strings por padrão. Isso significa que os números são tratados como strings durante a comparação, o que pode levar a resultados inesperados. No seu caso, o array num foi ordenado lexicograficamente (como strings), e não numericamente. Isso explica por que o 12 e 16 não aparecem no final da lista, como você poderia esperar numericamente.*/
console.log(`Ordem atualizada mas errdda ${num}`)
num.sort(
  (a, b) => a - b
) /* Função de comparação para ordenação numérica. Neste exemplo, a função de comparação (a, b) => a - b é passada como argumento para o método sort. Isso garante que a ordenação seja feita numericamente*/
console.log(`Ordem atualizada mas correta ${num}`)
