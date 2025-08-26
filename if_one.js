/* Desenvolva um algoritmo que leia 3 valores inteiros A, B e C e imprima na tela se a soma de A + B é maior, menor ou igual a C */


//Chama a biblioteca
const recebe = require('readline-sync')

// declara as variáveis
let a, b, c, soma

//recebe os dados
a = recebe.questionInt('Digite o valor corresponde ao A: ')
b = recebe.questionInt('Digite o valor correspondente ao B: ')
c = recebe.questionInt('Digite o valor correspondente ao C: ')

//processa 
soma = a + b

if (soma > c) {
    console.log(`A soma de A + B é maior que C. Ou seja, ${a} + ${b} é > ${c}.`)
} else if (soma < c) {
    console.log(`A soma de A + B é menor que C. Ou seja, ${a} + ${b} é < ${c}.`)
} else if (soma === c) {
    console.log(`A soma de A + B é igual a C. Ou seja, ${a} + ${b} é === ${c}.`)
}

