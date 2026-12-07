import PromptSync from "prompt-sync"
const prompt = PromptSync()

let mun = Number(prompt('digite um numero para a tabuada: '))
let op = prompt('digite a operação: + soma, - subtração, * mutiplicação, / divisao')

for(let i = 1; i<=10; i++){
    switch(op) {
case '+':
    console.log(num, op, i, '=', num + i)
break
case '-':
    console.log(num, op, i, '=', num - i)
break
case '+':
    console.log(num, op, i, '=', num + i)
break
case '/':
    console.log(num, op, i, '=', num / i)
break
default
  console.log('operador invalido')

 }
}