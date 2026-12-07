import PromptSync from "prompt-sync"
const prompt = PromptSync()

console.log(`## CARDAPIO ##
    1- burguer - R$ 19,50
    2- x-burguer - R$ 21,50
    3- x-salada - R$ 23,50
    4- x-bancon - R$ 24,50
    5- x-bancon Egg - 25,50
    6- x-tudo - 25,50
    7- caipira - 22,50
`)

let opcao = Number(prompt('digite de 1 a 7 para escolher seu pedido:  '))
let qtdade = Number(prompt('digite a quantidade:  '))
switch(opcao){
 case 1:
    console.log('periodo: ', qtdade, 'burguer\ntotal: ',qtdade*19.50) 
    break
 case 2:
    console.log('pedido: ', qtdade, 'x-burguer\ntotal: ', qtdade*21.50 )    
    break
 case 3:
    console.log('pedido: ', qtdade, 'x-salada\ntotal: ', qtdade*23.50 )
    break
 case 4: 
    console.log('pedido: ', qtdade, 'x-bancon\ntotal: ', qtdade*24.50 )   
    break
 case 5:
    console.log('pedido: ', qtdade, 'x-bancon Egg\ntotal: ', qtdade*25.50 )
    break
 case 6:
    console.log('pedido: ', qtdade, 'x-tudo\ntotal: ', qtdade*25.50 ) 
    break
case 7:
    console.log('pedido: ', qtdade, 'caipira\ntotal: ', qtdade*22.50 )
    break

    default:
        console.log ('numero invalido! escolha de 1 a 7.')
}