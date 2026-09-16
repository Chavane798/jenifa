//Exercicio 1
const vendas = [
  { produto: "arroz",  quantidade: 6,  precoUnitario: 200,  cidade: "Maputo" },
  { produto: "batata", quantidade: 1,  precoUnitario: 100,  cidade: "Xai-Xai" },
  { produto: "manga",  quantidade: 2,  precoUnitario: 50,   cidade: "Inhambane" },
  { produto: "frango", quantidade: 5,  precoUnitario: 2000, cidade: "Beira" },
  { produto: "agua",   quantidade: 10, precoUnitario: 100,  cidade: "Tete" },
  { produto: "feijao", quantidade: 3,  precoUnitario: 300,  cidade: "Maputo" }
];
console.log(vendas);

/*Exercicio 2 - map: acrescentar campo "total" sem alterar o array original*/
const vendasComTotal = vendas.map((venda) => ({
  ...venda,
  total: venda.quantidade * venda.precoUnitario
}));
console.log(vendasComTotal);
console.log(vendas); // continua igual, sem "total"

/*Exercicio 3 - filter: vendas de Maputo e vendas acima de 1000 MT*/
const vendasMaputo = vendasComTotal.filter((venda) => venda.cidade === "Maputo");
console.log(vendasMaputo);

const vendasAcima1000 = vendasComTotal.filter((venda) => venda.total > 1000);
console.log(vendasAcima1000);

/*Exercicio 4 - reduce: receita total e média por venda*/
const receitaTotal = vendasComTotal.reduce((acc, venda) => acc + venda.total, 0);
console.log(receitaTotal);

const mediaPorVenda = receitaTotal / vendasComTotal.length;
console.log(mediaPorVenda);

/*Exercicio 5 - forEach + destructuring: relatório linha a linha*/
vendasComTotal.forEach(({ produto, quantidade, precoUnitario, cidade, total }) => {
  console.log(`${produto} (${cidade}): ${quantidade} x ${precoUnitario} MT = ${total} MT`);
});

console.log(`\nReceita total: ${receitaTotal} MT`);
console.log(`Média por venda: ${mediaPorVenda.toFixed(2)} MT`);