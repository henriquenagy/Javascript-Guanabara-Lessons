//MODELO 1 PAR OU IMPAR
/*function parimpar(n) {
  if (n % 2 == 0) {
    return 'par!'
  } else {
    return 'Ímpar!'
  }
}

//let res = parimpar(4)
//console.log(res)

console.log(parimpar(3))*/

//MODELO 2 SOMA DE DOIS NÚMEROS COM UMA VARIÁVEL VAZIA
/*
function soma(n1 = 0, n2 = 0) {
  //Define como zero caso o soma lá no console esteja vazio, ai para não retornar NaN já define um valor inicial para a variável1
  return n1 + n2
}
console.log(soma(7))*/

//MODELO 3 MULTILPICAÇÃO - Passar um parâmetro e executar uma função
/*let v = function (x) {
  return x * 2
}
console.log(v(5))*/

//MODELO 4 fatorial método tradicional
/*function fatorial(n) {
  let fat = 1
  for (let c = n; c > 1; c--) {
    fat *= c
  }
  return fat
}

console.log(fatorial(5))*/
// 5! = 5*4*3*2*1 = 120

//MODELO 4 fatorial método recursividade
function fatorial(n) {
  if (n == 1) {
    return 1
  } else {
    return n * fatorial(n - 1)
  }
}
console.log(fatorial(3))

/*
5! = 5 * 4!
n! = n * (n-1)!
1! = 1*/

/*

A função fatorial é uma função recursiva, o que significa que ela chama a si mesma para resolver problemas menores até alcançar um caso base (no caso, n == 1) e então retorna o resultado. Vamos percorrer um exemplo passo a passo para entender como ela calcula o fatorial de um número.

Vamos calcular o fatorial de 3 como exemplo:

>fatorial(3) é chamada.
>Dentro da função, a condição if (n == 1) não é atendida, então a função avança para o else.
>A função retorna 3 * fatorial(2).
>Agora, fatorial(2) é chamada.
>Dentro da função, a condição if (n == 1) não é atendida novamente, então a função avança para o else.
>A função retorna 2 * fatorial(1).
>Agora, fatorial(1) é chamada.
>Dentro da função, a condição if (n == 1) é atendida, então a função retorna 1.
>O valor retornado (1) é substituído em fatorial(1) na chamada anterior, resultando em 2 * 1 = 2.
>O valor retornado (2) é substituído em fatorial(2) na chamada anterior, resultando em 3 * 2 = 6.
>Portanto, fatorial(3) retorna 6.

Essencialmente, a função fatorial funciona multiplicando o número n pelo resultado do fatorial de n - 1. Isso continua até que n seja 1, momento em que o valor final é retornado.

É importante notar que a recursão em JavaScript (e em muitas outras linguagens) é limitada pela pilha de chamadas. Isso significa que, para números muito grandes, a recursão pode atingir o limite de pilha e causar um estouro de pilha (stack overflow). Portanto, em produção, para calcular fatoriais de números grandes, é melhor usar uma abordagem iterativa ou bibliotecas que lidam com números grandes.*/

/*
Quando fatorial(2) é chamado, o valor de n é 2. Dentro da função, ocorre a multiplicação 2 * fatorial(1).
Dentro de fatorial(1), a condição if (n == 1) é atendida, e a função retorna 1.
O valor retornado (1) é substituído em fatorial(1) na chamada anterior (fatorial(2)), resultando em 2 * 1 = 2.
Então, ao invés de dizer que "o valor retornado (2) é substituído em fatorial(2) na chamada anterior", deveria ser que "o valor retornado (1) é substituído em fatorial(1) na chamada anterior, resultando em 2 * 1 = 2."

A sequência correta é:

fatorial(3) retorna 3 * fatorial(2)
fatorial(2) retorna 2 * fatorial(1)
fatorial(1) retorna 1.
E então, retrocedendo:

fatorial(2) substitui o retorno de fatorial(1) (1), resultando em 2 * 1 = 2.
fatorial(3) substitui o retorno de fatorial(2) (2), resultando em 3 * 2 = 6.


ou seja, primeiro ele faz o caminho reverso, e assim que n ==1, ele volta a contagem até que n seja igual ao fatorial definido no console.log(fatorial(3)), certo?

Sim, exatamente. Na recursão, a função é chamada repetidamente até que uma condição de parada seja atingida. Então, quando a condição de parada é satisfeita (no caso do fatorial, quando n é igual a 1), a função começa a retornar valores e esses valores são usados para calcular o resultado final.

Para calcular o fatorial de 3 (como em console.log(fatorial(3))), a função começa a retornar valores quando n alcança 1, e esses valores são utilizados para calcular o fatorial de 3. Essencialmente, a recursão desenrola à medida que retorna os valores calculados de maneira reversa, até chegar ao valor desejado.

Então, sim, você entendeu corretamente. A função primeiro segue recursivamente até atingir o caso base (n == 1), e então começa a voltar, usando os valores retornados para calcular o resultado final.*/
