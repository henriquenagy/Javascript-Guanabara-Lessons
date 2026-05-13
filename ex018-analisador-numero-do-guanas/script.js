let comprimentoDoArray = 0
let nber = document.getElementById('nber')
let lista = document.getElementById('listnber')
let numerosDigitados = []
let showresults = document.getElementById('showresults')

function isNumero(n) {
  if (Number(n) >= 1 && Number(n) <= 100) {
    return true
  } else {
    return false
  }
}

function inLista(n, l) {
  if (l.indexOf(Number(n)) != -1) {
    return true
  } else {
    return false
  }
}

/* essa é a opção do guanabara
function add() {
  if (isNumero(nber.value) && !inLista(nber.value, numerosDigitados)) {
    window.alert('tudo ok')
  } else {
    window.alert('Valor inválido ou já encontrado na lista')
  }*/

//com a ajuda do chatgpt, removemos o ! de negação e coloquei o == false para entender melhor
function add() {
  if (isNumero(nber.value) && inLista(nber.value, numerosDigitados) === false) {
    numerosDigitados.push(Number(nber.value))
    let item = document.createElement('option')
    item.text = `Valor ${nber.value} adicionado. `
    lista.appendChild(item)
    nber.value = ''
    nber.focus()
    showresults.innerHTML = ''
  } else {
    window.alert('Valor inválido ou já encontrado na lista')
  }
}

// Adiciona um ouvinte de evento ao campo de entrada para detectar a tecla "Enter"
nber.addEventListener('keypress', function (event) {
  // Verifica se a tecla pressionada é a tecla "Enter" (key === 'Enter')
  if (event.key === 'Enter') {
    // Chama a função add() quando a tecla "Enter" é pressionada
    add()
  }
})

function finalizar() {
  if (numerosDigitados.length == 0) {
    window.alert('Adicione números antes de finalizar.')
  } else {
    let comprimentoDoArray = numerosDigitados.length
    let maior = numerosDigitados[0]
    let menor = numerosDigitados[0]
    let soma = 0
    for (let pos in numerosDigitados) {
      soma += numerosDigitados[pos]
      if (numerosDigitados[pos] > maior) maior = numerosDigitados[pos]
      if (numerosDigitados[pos] < menor) menor = numerosDigitados[pos]
    }
    let media = soma / comprimentoDoArray

    let Crescente = numerosDigitados.slice().sort((a, b) => a - b)
    let Decrescente = Crescente.slice().reverse()

    showresults.innerHTML = ''
    showresults.innerHTML += `<p>Ao todo temos ${comprimentoDoArray} números cadastrados.</p>`
    showresults.innerHTML += `<p>Os valores digitados foram: ${numerosDigitados}</p>`
    showresults.innerHTML += `<p>O maior valor informado foi ${maior}</p> `
    showresults.innerHTML += `<p>O menor valor informado foi ${menor}</p> `
    showresults.innerHTML += `<p>Somando todos os valores, temos ${soma}</p> `
    showresults.innerHTML += `<p>A média dos valores digitados é ${media}</p> `
    showresults.innerHTML += `<p>A ordem crescente é ${Crescente}</p> `
    showresults.innerHTML += `<p>A ordem decrescente é ${Decrescente}</p>`
  }
}
