function verificar() {
  let ini = document.getElementById('txti')
  let fim = document.getElementById('txtf')
  let passo = document.getElementById('txtp')
  let res = document.getElementById('showus')

  if (ini.value.length == 0 ||
    fim.value.length == 0 ||
    passo.value.length == 0
  ) {
    window.alert('[ERRO] Verifique os dados e tente novamente!')
  } else {
    res.innerHTML = 'Contando...<br>'
    let i = Number(ini.value)
    let j = Number(fim.value)
    let k = Number(passo.value)

    if (k <= 0) {
      window.alert(
        'Passo menor ou igual a zero vai travar o sistema. Digite maior do que 1'
      )

      k = 1
    }

    if (i < j) {
      for (let c = i; c <= j; c += k) {
        res.innerHTML += `${c} ▶ ` /*SEMPRE LEMBRAR DE COLOCAR APÓS O INNER O SINAL DE +=   */
      }
    } else {
      for (let c = i; c >= j; c -= k) {
        res.innerHTML += `${c} ▶ ` /*SEMPRE LEMBRAR DE COLOCAR APÓS O INNER O SINAL DE +=   */
      }
    }
    res.innerHTML += `<br>Fim do cálculo. TUdo certo xau brigado 😆`
  }
}

/* 1. Usar o emoji direto no código sem precisar pesquisar online é só segurar a tecla Windows + > e escolher o emoji desejado.

2. Pessoal. Não se esqueçam que no codigo, as variaveis (contador, pulo inicial e final ) tem que ficar dentro da função. Isso ocorre porque, o interpretador ele executa o codigo assim que carrega a pagina, enquanto a função só é executada quando clicamos no botão. Ou seja, ele tá pegando valores vazios exatamente porque ele pega os valores assim que carrega pagina. Agora, se colocarmos dentro da função, ele vai pegar os valores quando clicarmos no botão.*/
