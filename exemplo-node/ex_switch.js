// estrutura escolha
import PromptSync from "prompt-sync"
const prompt = PromptSync()

let opcao = Number(prompt('atendimento ao cliente:\ndigite uma opçao: 1- consuta 2-exame 3-agendemento 4-atender\n'))

// estrutura escolha 
switch(opcao){
  case 1:
    console.log('faça a marcaçao da sua consulta!')
        break
  case 2:
    console.log('marque seu exame!')  
        break
  case 3:
        console.log('visualize seus agendamentos!')   
         break
  case 4:   
     console.log('fale com um atendente!')   
        break
   default:
    console.log('numero invalido!')     
}
