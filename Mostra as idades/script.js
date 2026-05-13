//Certifique-se de que a função verificar() é chamada após o carregamento da página. Para isso, você pode usar o evento DOMContentLoaded para garantir que o DOM esteja completamente carregado antes de executar o JavaScript.
document.addEventListener('DOMContentLoaded', function () {
  var year = document.querySelector('input#year')
  var macho = document.querySelector('input#macho')
  var femea = document.querySelector('input#femea')
  var today = new Date()
  var ano = today.getFullYear()
  var result = document.querySelector('p#showus')
  var h1 = document.querySelector('.colores')
  var pfoot = document.querySelector('p.colores')
  var imagene = document.querySelector('img#phota')

  function verificar() {
    var enteredYear = parseInt(year.value, 10)
    if (isNaN(enteredYear) || enteredYear <= 0 || enteredYear >= ano) {
      window.alert('[ERRO] Verifique os dados e tente novamente!')
    } else {
      //window.alert('Tudo Ok')
    }

    result.style.textAlign = 'center'
    var age = ano - parseInt(year.value) // parseInt para obter o valor do ano de nascimento como um número inteiro.

    if (macho.checked) {
      document.body.style.background = 'rgb(10, 250, 182)'
      switch (true) {
        case age <= 15:
          result.innerHTML = `Detectamos Garoto com ${age} anos`
          imagene.src = 'img/babym.png'
          break
        case age <= 30:
          result.innerHTML = `Detectamos Jovem com ${age} anos`
          imagene.src = 'img/adolescenteman.jpeg'
          break
        case age <= 50:
          result.innerHTML = `Detectamos Homem com ${age} anos`
          imagene.src = 'img/mocao.jpeg'
          break
        case age > 50:
          result.innerHTML = `Detectamos Idoso com ${age} anos`
          imagene.src = 'img/veio.jpeg'
          break
        default:
          console.log('[ERROR] wrong date')
          break
      }
    } else if (femea.checked) {
      h1.style.color = 'white'
      pfoot.style.color = 'white'
      document.body.style.background = 'rgb(222, 10, 250)'
      switch (true) {
        case age <= 15:
          result.innerHTML = `Detectamos Garota com ${age} anos`
          imagene.src = 'img/babyg.png'
          break
        case age <= 30:
          result.innerHTML = `Detectamos Jovem com ${age} anos`
          imagene.src = 'img/adolescentegirl.jpeg'
          break
        case age <= 50:
          result.innerHTML = `Detectamos Mulher com ${age} anos`
          imagene.src = 'img/moca.jpeg'
          break
        case age > 50:
          result.innerHTML = `Detectamos Idosa com ${age} anos`
          imagene.src = 'img/veia.jpeg'
          break
        default:
          console.log('[ERROR] wrong date')
          break
      }
    }
  }

  // Associe a função verificar ao evento de clique do botão
  document
    .querySelector('.verificar-button')
    .addEventListener('click', verificar)
})
