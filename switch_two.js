/* Escreva um algoritmo que leia o Nome do Colaborador (string), o Código do Cargo do Colaborador (número inteiro entre 1 e 6) e o Salário (número real). A seguir, mostre na tela o Nome do Colaborador, o Cargo e o novo Salário reajustado */

const recebe = require('readline-sync')

let nome, codigo, cargo, reajuste, salario, salarioAtualizado

console.log('----------------------------------------Reajuste Salarial----------------------------------------')
console.log('1 = Gerente | 2 = Vendedor | 3 = Supervisor | 4 = Motorista | 5 = Estoquista | 6 = Técnico de TI ')

nome = recebe.question('Insira o nome do colaborador: ')
codigo = recebe.questionInt('Insira o codigo do colaborador: ')
salario = recebe.questionFloat('Insira o salario atual do colaborador: ')

switch (codigo){
    case 1:
        cargo = 'Gerente'
        reajuste = 10
        break
    case 2:
        cargo = 'Vendedor'
        reajuste = 7
        break
    case 3:
        cargo = 'Supervisor'
        reajuste = 9
        break
    case 4:
        cargo = 'Motorista'
        reajuste = 6
        break
    case 5: 
        cargo = 'Estoquista'
        reajuste =  5
        break
    case 6: 
        cargo = 'Técnico de TI'
        reajuste = 8
        break
    default:
        console.log('Opção inválida.')
        break

}

salarioAtualizado = salario + (reajuste * salario / 100)

console.log(`Colaborador: ${nome} | Cargo: ${cargo} | Salário Atualizado: ${salarioAtualizado.toFixed(2)}`)