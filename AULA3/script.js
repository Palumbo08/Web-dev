// tipos primitivos
//boolean
var boolean = false ;
console.log("Texto " + boolean + " texto");
// template string
console.log(`A variavel ${boolean} tem o tipo ${typeof(boolean)}`);
//shift alt seta= duplica a linha
//alt seta= movimenta a linha inteira pelo codigo
//ctrl d = seleciono a mesma palavra em lugares diferentes dependendo de quantas vezes apertar D


var numero = 1;
console.log(`A variavel ${numero} tem o tipo ${typeof(numero)}`);

// var; //variavel global ou local - valor inicial pode ser nulo
// let; //variavel local de bloco - valor inicial pode ser nulo
// const; //variavel local de bloco - valor inicial é obrigatorio

// usando varivavel global
var nome = 'Enzo';

// usando variavel local
function nomeDaFuncao()
{
    var sobrenome = 'Palumbo';
    console.log(sobrenome);
}

console.log(nome);
nomeDaFuncao();

// operadores de comparaçao
var comparacao = '0' == 0;
console.log(comparacao);

var comparacaoIdentica = '0' === 0;
console.log(comparacaoIdentica);


// operadaores aritmeticos
// +, -, *, /, %, **

var mult = 5 * 9; 
console.log(mult)

var div = 15 / 3;
console.log(div);

// operadaores relacionais
// >, <, >=, <=, !=
// maior ou igual
var maiorOuIgual = 5>= 16;
console.log(maiorOuIgual);

var diferente = 5 != 8;
console.log(diferente);


// operadores logicos
// && - E, || - OU, ! - NAO ou "INVERTE" ou CONTRARIO
var e = true && true;
console.log(e);

var ou = true || false;
console.log(ou);

var nao = !true
console.log(nao);
