var now = new Date()
var time = now.getHours()
if (time < 12) {
  console.log(`O horário agora é ${time} AM`)
} else {
  console.log(`O horário agora é ${time} PM`)
}
if (time < 6) {
  console.log('Que madrugada top!')
} else if (time < 12) {
  console.log('Bom dia!')
} else if (time < 18) {
  console.log('Boa tarde!')
} else {
  console.log('Boa Noitcheeê')
}
