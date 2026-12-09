import PromptSync from "prompt-sync"
const prompt = PromptSync()

let nome = prompt('digite seu nome: ')
console.log('nome: ', nome)

let turma = []
for(let i = 0; i<9; ++i){
turma[i] = prompt('digite seu nome: ')
}

console.log('turma: ', turma)
turma[1] = 'z'
console.log('turma: ', truma)
turma.push('x')
turma.unshift('m')
console.log('turma: ', turma)
console.log('qantidade de elementos do arry: ', truma.length)
truma.pop() // retira o valor final
turma.shift() // retira o valor inicial
console.log('turma: ', turma.toSorted())   //comverte os array em texto
console.log('laura: ', truma,includes('laura'))  //verifica se o valor passar dentro do arry retormando true ou false q nao
console.log('a: ', turma.includes('a'))
console.log('gisele: ', truma.indexOF('gisele'))
console.log('gisele; ', truma.indexOF('g')) //retoma a posiçao do elemento passado quando encontra,ou -1 nao encontra
console.log('truma ao contrario: ', truma.reverse()) //inverte a ordem
let texto = 'programação é bom demais'
console.log('arry novo: ', texto.split(''))
