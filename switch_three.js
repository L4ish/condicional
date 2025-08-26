/* Escreva um algoritmo que simule uma Calculadora simples. O programa deverá ler dois números reais: numero1 e numero2, e na sequência ler o código da operação matemática (número inteiro entre 1 e 4). A seguir, mostre na tela o resultado da operação entre os 2 números. Caso o número da operação esteja fora do intervalo entre 1 e 4, mostre a mensagem na tela Operação Inválida! */

const recebe = require('readline-sync')

let numero1, numero2, codigo, operacao

numero1 = recebe.questionFloat('Insira o primeiro numero: ')
numero2 = recebe.questionFloat('Insira o segundo numero: ')

console.log('Insira o número referente ao tipo de operação: 1 = Soma | 2 = Subtração | 3 = Multiplicação | 4 = Divisão')
codigo = recebe.questionInt()

switch (codigo) {
    case 1:
        operacao = numero1 + numero2
        console.log(`Soma: ${numero1} + ${numero2} = ${operacao}`)
        break
    case 2:
        operacao = numero1 - numero2
        console.log(`Subtração: ${numero1} - ${numero2} = ${operacao}`)
        break
    case 3:
        operacao = numero1 * numero2
        console.log(`Multiplicação: ${numero1} * ${numero2} = ${operacao}`)
        break
    case 4:
        operacao = numero1 / numero2
        console.log(`Divisão: ${numero1} / ${numero2} = ${operacao}`)
        break
    default:
        console.log('Operação inválida!')
}