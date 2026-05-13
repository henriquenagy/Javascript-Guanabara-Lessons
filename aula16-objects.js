let amigo = {
  nome: 'abreu',
  sexo: 'M',
  peso: 85.4,
  engordar(p = 0) {
    console.log('Engordou')
    this.peso += p
  }
}

amigo.engordar(2)
console.log(
  `Após ir a churrascada, o ${amigo.nome} comeu muito e passou a pesa ${amigo.peso}kg`
)
