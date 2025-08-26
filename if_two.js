/* Escreva um algoritmo que leia um número inteiro via teclado e mostre na tela uma mensagem 
indicando se este número é par ou ímpar e se o número é positivo ou negativo */

const recebe = require('readline-sync')

let numero

numero = recebe.questionInt('Digite um numero: ')

if (numero % 2 === 0 && numero >= 0) {
    console.log(`Número ${numero} é par e positivo.`)
} else if (numero % 2 != 0 && numero <=-1){
    console.log(`Número ${numero} é ímpar e negativo.`)
}else if (numero % 2 === 0 && numero <=-1) {
    console.log(`Número ${numero} é par e negativo.`)
} else if (numero % 2 != 0 && numero >=0) {
    console.log(`Numero ${numero} é ímpar e positivo.`)
}