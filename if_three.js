/* Para doar sangue é necessário ter entre 18 e 69 anos. Pessoas com idade entre 60 e 69 anos, só podem doar sangue se não for a sua primeira doação. Escreva um Algoritmo que leia via teclado o nome do doador (string), a idade (número inteiro) do doador e se já fez outras doações de sangue (boolean). Conforme as Regras para a doação de sangue citadas acima, mostre na tela se o doador está Apto ou Não Apto para doar sangue. */


const recebe = require('readline-sync')

let nome, idade, doador

nome = recebe.question('Insira o nome do doador: ')
idade = recebe.questionInt('Insira a idade do doador: ')
doador = recebe.keyInYN('Primeira doacao de sangue: ') //os valores aqui são booleanos e não strings

if ((idade <= 17 || idade > 69) && doador) { //se idade for menor ou igual a 17 ou idade for maior que 69 e doador for verdadeiro.
    console.log(`${nome} não está apto(a) para doar sangue.`)
}else if ((idade <= 17 || idade > 69) && !doador) { //aqui doador seria falso.
    console.log('Passarei seu caso para o RH.')
} else if (idade >= 18 && idade <= 69) {
    console.log(`${nome} está apto(a) para doar sangue.`)
} else {
    console.log('Opção inválida.')
}
