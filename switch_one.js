/* Escreva um algoritmo que leia o código de um item (número inteiro entre 1 e 6) e a quantidade comprada deste item (número inteiro). A seguir, mostre na tela o valor total da conta e o nome do produto que foi comprado  */

const recebe = require('readline-sync')

let codigo, produto, quantidade, preco, total

console.log('--------------------------------------Escolha seu produto--------------------------------------') 
console.log(' 1 = Cachorro quente | 2 = X-Salada | 3 = X-Bacon | 4 = Bauru | 5 = Refri | 6 = Suco de laranja')

codigo = recebe.questionInt('Insira o codigo do seu produto: ')
quantidade = recebe.questionInt('Insira a quantidade de cada item: ')


switch (codigo) {
    case 1:
        produto = 'Cachorro quente'
        preco = 10.00
        break
    case 2:
        produto = 'X-Salada'
        preco = 15.00
        break
    case 3:
        produto = 'X-Bacon'
        preco = 18.00
        break
    case 4:
        produto = 'Bauru'
        preco = 12.00
        break
    case 5: 
        produto = 'Refri'
        preco = 8.00
        break
    case 6:
        produto = 'Suco de laranja'
        preco = 13.00
        break
    default:
        console.log('Opção inválida.')
        break
}

total = preco * quantidade

console.log(`Produto: ${produto} | Quantidade: ${quantidade} | Valor da compra: ${total.toFixed(2)} realidades.`)

