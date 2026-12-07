// Exemplos
import PromptSync from "prompt-sync"

const prompt = PromptSync()

console.log('Iniciando node.js...')
console.log('teste')

let nome = "Aparecida"
let sobrenome = 'Lopes'

console.log('Olá', nome, sobrenome)

let num1 = 10
let num2 = 20

console.log('Soma:', num1+num2)
console.log(`Soma: ${num1 + num2}`)

num1 = Number(prompt('Digite um numero: '))
num2 = Number(prompt('Digite um numero: '))

let mult = num1 * num2

console.log('Multiplicação: ', mult)

if(mult > 100){
    console.log('Resultado maior que 100')
}else{
    console.log('Resultado menor que 100')
}

nome = prompt('Digite seu nome:')

if(nome === 'Aparecida'){
    console.log('Login liberado!')
}else{
    console.log('Login incorreto!')
}


