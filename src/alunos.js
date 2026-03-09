const alunos = [
    {nome: "Robson", nota: 8.0},
    {nome: "Luana", nota: 6.0},
    {nome: "Eduardo", nota: 4.0},
    {nome: "Clara", nota: 7.0},
    {nome: "Junior", nota: 3.0},
    {nome: "Karen", nota: 9.0}
]

const alunosAprovados = alunos.filter(aprovados => aprovados.nota >= 6)

console.log(alunosAprovados)