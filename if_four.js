/* Escreva um algoritmo que leia 3 palavras (string), que definem as características de um tipo de animal. Em seguida, mostre na tela qual dos animais foi escolhido, baseado nas três palavras digitadas pelo usuário. */

const recebe = require('readline-sync')

let estruturaCorporal, tipoDeAnimal, habitosAlimentares

console.log('--------------------------------------------Escolha uma estrutura corporal--------------------------------------------')
console.log('1 = Vertebrados | 2 = Invertebrados')
estruturaCorporal = recebe.questionInt ('Insira o numero da sua estrutura: ')

console.log('\n--------------------------------------------Escolha o tipo de animal--------------------------------------------')
console.log('1 = Ave | 2 = Mamíferos | 3 = Insetos | 4 = Anelídio')
tipoDeAnimal = recebe.questionInt ('Insira o numero do seu tipo de animal: ')

console.log('\n--------------------------------------------Hábitos alimentares--------------------------------------------')
console.log('1 = Carnívoro | 2 = Onívoro | 3 = Herbívoro | 4 = Hematófago')
habitosAlimentares = recebe.questionInt ('Insira o numero da sua estrutura: ')

if (estruturaCorporal === 1 && tipoDeAnimal === 1 && habitosAlimentares === 1){
    console.log('Águia')
} else if (estruturaCorporal === 1 && tipoDeAnimal === 1 && habitosAlimentares === 2) {
    console.log('Pomba')
} else if (estruturaCorporal === 1 && tipoDeAnimal === 2 && habitosAlimentares === 2) {
    console.log('Homem')
} else if (estruturaCorporal === 1 && tipoDeAnimal === 2 && habitosAlimentares === 3) {
    console.log('Vaca')
} else if (estruturaCorporal === 2 && tipoDeAnimal === 3 && habitosAlimentares === 4) {
    console.log('Pulga')
} else if (estruturaCorporal === 2 && tipoDeAnimal === 3 && habitosAlimentares === 3) {
    console.log('Lagarta')
} else if (estruturaCorporal === 2 && tipoDeAnimal === 4 && habitosAlimentares === 4) {
    console.log('Sanguessuga')
} else if (estruturaCorporal === 2 && tipoDeAnimal === 4 && habitosAlimentares === 2) {
    console.log('Minhoca')
} else {
    console.log('Opção inválida.')
}