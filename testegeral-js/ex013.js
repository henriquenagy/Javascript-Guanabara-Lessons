var now = new Date()
var time = now.getHours()
/* Aula começa abaixo, i just insert the last code here to see how it works together*/

var now = new Date()
var weekday = now.getDay()
/* getday dá os dias em números, sendo 0 Dom e 6 sábado */
switch (weekday) {
  case 0:
    console.log('Sunday')
    break
  case 1:
    console.log('Monday')
    break
  case 2:
    console.log('Tuesday')
    break
  case 3:
    console.log('Wednesday')
    break
  case 4:
    console.log('Thursday')
    break
  case 5:
    console.log('Friday')
    break
  case 6:
    console.log('Saturday')
    break
  default:
    console.log('[ERROR] wrong date')
    break
}

/*old code*/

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
