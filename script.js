/* 
 variaveis são de forma resumida aonde armazenamos algumas informações com uma parte da memoria

 let de forma resumida é uma variavel que posso alterar o valor quantas vezes eu quiser
 const const de forma resumida é uma variavel que eu não posso mudar o valor
 var é um tipo de variavel que foi "descontinuada" de certa forma, vista em codigos antigos 

 string é um texto, que nem vimos em "Testando a variavel const" isso ja é uma string e o texto tem que ser com aspas ou crase, por que se não o js 
 vai achar que é uma variavel. com isso você pode usar as aspas " ou ' não importa, porem com aspas vc não pode pular linha, com crase, vc pode, 
 e com crase voce pode colocar coisas em js, ex: console.log(`Essa cidade é grande, possui ${habitantes} Habitantes`) esse ${habitantes} vem de uma const que eu criei no js (criado na aula3)

 number é um numero, que nem vimos em "10" e vc pode usar operadores aritméticos

 Boolean ou buleano é basicamente true ou false 

 object ou objetos é resumidamente uma forma de agrupar varias informações em um lugar só, e se quiser podemos pegar uma informação só do 
 agrupamento 

 null e undefined ou nulo e indefinido é basicamente a falta de informação, vc ainda não tem informação, so que o undefined é quando a gente faz
 algo errado, ja o null é quando decidimos deixar sem informação

 array é uma matriz para agrupar muitas informações (não é igual object, o array faz isso de forma diferente)
*/

// exemplo let com string e number

let textolet = "Testando a variavel let"
console.log(textolet)
textolet = 20
console.log(textolet)

// exemplo const com string e number

const texto = "Testando a variavel const"
const numero = 10
console.log(texto)
console.log(numero)

// exemplo buleano

const buleano = true

// exemplo object e null (os 2 estão no const usuario1 e 2)

const usuario = {
    nome: "matheus",
    idade: 17,
    casado: false,
    conjuge: null,
}

console.log(usuario)
console.log(usuario.nome)
console.log(usuario.status)

//exemplo de undefined está na linha de cima (não temos status, vai dar undefined)
//exemplo de array

const meuArray = [{
    cpf: 12345678,
    rua: "rua são bento",
    cidade: "são paulo",
}, {
    cpf: 87654321,
    rua: "rua mariokart",
    cidade: "Belo Horizonte",
}]
console.log(meuArray[1])

//exemplo de array de number

const arrayNumeros = [10,20,30,40,50]
console.log(arrayNumeros[1])

//exemplo de array de string

const arrayString = ["Marina","Aline","Nicolas","Arthur"]
console.log(arrayString[0])
