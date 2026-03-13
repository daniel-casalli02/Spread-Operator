//1

const numeros = [1, 2, 3];

const copia = [...numeros];

console.log ("Normal:" + numeros);

console.log ("Copia:" + copia);

console.log ("------------------------");

//2

const frutas = ["Maçã", "Banana"]

const novaLista = [...frutas, "Laranja"]

console.log(novaLista);

console.log ("------------------------");

//3

const cores = ["Azul", "Verde"]

const novaCores = ["Vermelho", ...cores]

console.log(novaCores);

console.log ("------------------------");

//4
const frontend = ["HTML", "CSS"]
const backend = ["Node", "SQL"]

const cursos = [...frontend, ...backend]

console.log(cursos);
console.log ("------------------------");

//5
const alunos = ["Ana", "Carlos", "Marina"]

const atualizado = [...alunos, "João"]

console.log(atualizado);

console.log ("------------------------");

//6
const tarefas = ["Estudar", "Treinar"]

const novasTarefas = [...tarefas, "Ler livro"]

console.log(novasTarefas);

console.log ("------------------------");

//7
const aluno = {
  nome: "Daniel",
  idade: 17
}

const alunoAtualizado = {
  ...aluno,
  curso: "Desenvolvimento de Sistemas"
}

console.log(alunoAtualizado)

console.log ("------------------------");

//8
const produto = {
  nome: "Notebook",
  preco: 3000
}

const produtoAtualizado = {
  ...produto,
  preco: 3500
}

console.log(produtoAtualizado);

console.log ("------------------------");

//9
const atividade = []

const lista1 = [...atividade, "Estudar JS"]
const lista2 = [...lista1, "Fazer exercício"]
const listaFinal = [...lista2, "Dormir cedo"]

console.log(listaFinal);

console.log ("------------------------");

//10
const compras = ["Arroz", "Feijão"]

const novasCompras = [...compras, "Macarrão", "Leite", "Ovos"]

console.log(novasCompras);

//Extra
let obrigações = ["Estudar", "Treinar"]

obrigações = [...obrigações, "Programar"]
obrigações = [...obrigações, "Assistir aula"]

console.log(obrigações);