/* Desenvolva um algoritmo que simule as operações básicas de uma Conta Bancária. O programa deverá ler o tipo da operação a ser realizada (número inteiro entre 1 e 3) e o valor a ser depositado ou sacado (somente nas opções 2 e 3). Considere que um saque só pode ser realizado caso haja saldo suficiente. Ao final de cada operação, exiba o novo Saldo na tela. A variável saldo (número real), será inicializada com o valor de R$ 1000.00. Caso o número da operação esteja fora do intervalo de números, mostre a mensagem na tela Operação Inválida! */

const recebe = require('readline-sync')

let saldo, saque, deposito, codigo, insuficiente

saldo = 1000.00

console.log('Insira o código de acordo com a operação que deseja: 1 = Saldo | 2 = Saque | 3 = Deposito')
codigo = recebe.questionInt()

switch (codigo) {
    case 1:
        console.log('Seu saldo inicial é: ' + saldo.toFixed(2))
        break
    case 2: 
        console.log('Insira o valor do saque: ')
        saque = recebe.questionFloat()

        //Validação para saber se o saldo é suficiente ou não para saque. Ternário
        insuficiente = saque > saldo ? 'A' : 'B'

        switch(insuficiente){ 
            case 'A':
                console.log('Saldo insuficiente. Você possui apenas ' + saldo.toFixed(2) + ' na conta.')
                break
            case 'B':
                saldo = saldo - saque
                console.log('Saque realizado. Seu novo saldo é: ' + saldo.toFixed(2))
        } break
    case 3:
        console.log('Insira o valor do depósito: ')
        deposito = recebe.questionFloat()
        saldo = deposito + saldo
        console.log('Seu saldo após o deposito ficou: ' + saldo.toFixed(2))
        break
    default:
        console.log('Opção inválida.')
    
}