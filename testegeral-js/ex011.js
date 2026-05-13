var idade = '67'
console.log(`A sua idade é de ${idade} anos`)

if (idade < 16) {
  console.log('Não vota.')
} else if (idade < 18 || idade > 65) {
  console.log('Voto Opcional')
} else {
  console.log('Voto Obrigatório.')
}
