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
  var img = document.createElement('img')
  img.setAttribute('id', 'foto')

  function verificar() {
    var enteredYear = parseInt(year.value, 10)
    if (isNaN(enteredYear) || enteredYear <= 0 || enteredYear >= ano) {
      window.alert('[ERRO] Verifique os dados e tente novamente!')
    } else {
      //window.alert('Tudo Ok')
    }

    var age = ano - parseInt(year.value) // parseInt para obter o valor do ano de nascimento como um número inteiro.

    if (macho.checked) {
      document.body.style.background = 'rgb(10, 250, 182)'
      genero = 'Homem'
      switch (true) {
        case age <= 15:
          img.setAttribute('src', 'img/babym.png')
          break
        case age <= 30:
          img.setAttribute('src', 'img/adolescenteman.jpeg')
          break
        case age <= 50:
          img.setAttribute('src', 'img/mocao.jpeg')
          break
        case age > 50:
          img.setAttribute('src', 'img/veio.jpeg')
          break
        default:
          console.log('[ERROR] wrong date')
          break
      }
    } else if (femea.checked) {
      genero = 'Mulher'
      h1.style.color = 'white'
      pfoot.style.color = 'white'
      document.body.style.background = 'rgb(222, 10, 250)'
      switch (true) {
        case age <= 15:
          img.setAttribute('src', 'img/babyg.png')
          break
        case age <= 30:
          img.setAttribute('src', 'img/adolescentegirl.jpeg')
          break
        case age <= 50:
          img.setAttribute('src', 'img/moca.jpeg')
          break
        case age > 50:
          img.setAttribute('src', 'img/veia.jpeg')
          break
        default:
          console.log('[ERROR] wrong date')
          break
      }
    }

    result.style.textAlign = 'center'
    result.innerHTML = `Detectamos ${genero} com ${age} anos`
    result.appendChild(img)

    // Aplicar estilos diretamente no JavaScript
    img.style.width = '100%'
    img.style.maxWidth = '15vw'
    img.style.height = 'auto'
    img.style.borderRadius = '50%'
    img.style.display = 'block'
    img.style.margin = 'auto'

    // Adicionar regras de media query
    if (window.matchMedia('(max-width: 767px)').matches) {
      img.style.maxWidth = '80%'
    }
  }

  // Associe a função verificar ao evento de clique do botão
  document
    .querySelector('.verificar-button')
    .addEventListener('click', verificar)
})
