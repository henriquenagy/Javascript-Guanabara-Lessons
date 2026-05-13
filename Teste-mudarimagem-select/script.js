let modelo = document.getElementById('pa_modelo')
let trocar = document.getElementById('phota')

function escolha() {
  if (modelo.value == 's10') {
    trocar.src =
      'https://consorciodigital.online/wp-content/uploads/2024/02/S10.webp'
  } else if (modelo.value == 'onixplus') {
    trocar.src =
      'https://consorciodigital.online/wp-content/uploads/2024/02/Onix-Plus.webp'
  } else if (modelo.value == 'onixjoy') {
    trocar.src =
      'https://consorciodigital.online/wp-content/uploads/2024/02/Onix-Joy.webp'
  } else {
    trocar.src = '' // ou alguma imagem padrão se nenhum modelo for selecionado
  }
}

// Adicionando um event listener para chamar a função escolha() quando a seleção mudar
modelo.addEventListener('change', escolha)
/*Um event listener é um recurso que permite que você "ouça" determinados eventos em elementos HTML e execute uma função quando esses eventos ocorrem. No seu caso, você quer que a função escolha() seja chamada sempre que houver uma mudança na seleção do elemento <select>. O evento que estamos interessados é o evento de mudança de valor, que é acionado quando o valor do <select> é alterado.

A linha modelo.addEventListener('change', escolha); faz exatamente isso. Aqui está o que cada parte significa:

modelo: refere-se ao elemento <select> que você selecionou anteriormente usando document.getElementById('pa_modelo').
addEventListener('change', escolha): Este é um método que é chamado no elemento <select>. Ele diz ao navegador para ouvir o evento de mudança ('change') no elemento <select>. Quando esse evento ocorre (ou seja, quando uma opção é selecionada), a função escolha() será chamada.
Então, basicamente, essa linha está dizendo: "Quando houver uma mudança na seleção do elemento <select>, chame a função escolha()". Isso garante que sua função escolha() seja chamada sempre que uma nova opção for selecionada, permitindo que a imagem seja atualizada de acordo com a seleção feita pelo usuário.*/
