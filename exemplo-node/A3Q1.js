import PromptSync from "prompt-sync"
const prompt = PromptSync()

let animais = ['galinha', 'pato', 'cavalo', 'ovenha', 'gato']
console.log('lista de animais: ', animais)
let qtdade = Number(prompt('quer inserir quantos animais?'))
for(let i = 1; i<qtdade; i++){
    animais.push(prompt('dirige o nome do animal: '))
}
console.log('qantidade de animais: ', animais.length)
console.log('lista de animais: ', animais)

let opcao = Number(prompt('digite de 1 a 3:'))
switch(opcao){
    case 1:
        console.log('remover o primeiro animal: ', animal.shift() )
        break
    case 2:
        console.log('remover o utimo animal: ', animal.pop())   
        break 
    case 3:    
    console.log('buscar animal: ', animais,includes(''))
         break

         default:
        console.log ('animal não cadastrado')
}



