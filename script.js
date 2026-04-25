const catalogo = [
    { id: 1, titulo: "Inception", tipo: "filme", ano: 2010, generos: ["Ficção", "Ação"], nota: 9.0, assistido: true },
    { id: 2, titulo: "Breaking Bad", tipo: "serie", ano: 2008, generos: ["Drama", "Crime"], nota: 10.0, assistido: true },
    { id: 3, titulo: "O Poderoso Chefão", tipo: "filme", ano: 1972, generos: ["Drama", "Policial"], nota: 9.5, assistido: false },
    { id: 4, titulo: "Stranger Things", tipo: "serie", ano: 2016, generos: ["Terror", "Ficção Científica"], nota: 8.7, assistido: true },
    { id: 5, titulo: "Parasita", tipo: "filme", ano: 2019, generos: ["Suspense", "Drama"], nota: 8.6, assistido: false },
    { id: 6, titulo: "The Boys", tipo: "serie", ano: 2019, generos: ["Ação", "Sátira"], nota: 8.7, assistido: false }
];

console.log(catalogo);
console.log(catalogo[0].titulo);
console.log(catalogo[catalogo.length - 1].ano);
console.log(catalogo[2].generos[1] || "Este item possui apenas um gênero.");

catalogo.forEach(item => console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`));

const titulosEmCaixaAlta = catalogo.map(item => item.titulo.toUpperCase());
console.log(titulosEmCaixaAlta);

const naoAssistidos = catalogo.filter(item => !item.assistido);
console.log(naoAssistidos.length);

const notaAlta = catalogo.find(item => item.nota >= 9);
if (notaAlta) console.log(`${notaAlta.titulo} - ${notaAlta.nota}`);

const mediaGeral = catalogo.reduce((acc, item) => acc + item.nota, 0) / catalogo.length;
const assistidos = catalogo.filter(item => item.assistido);
const mediaAssistidos = assistidos.reduce((acc, item) => acc + item.nota, 0) / assistidos.length;
console.log(mediaGeral.toFixed(2));
console.log(mediaAssistidos.toFixed(2));

console.log(catalogo.some(item => item.ano < 2000));
console.log(catalogo.every(item => item.generos.length >= 1));

const totalFilmes = catalogo.filter(item => item.tipo === "filme").length;
const totalSeries = catalogo.filter(item => item.tipo === "serie").length;
const ranking = [...catalogo].sort((a, b) => b.nota - a.nota).slice(0, 3);

const output = document.getElementById("output");
output.innerHTML = `
    <h2>Resumo do Catálogo</h2>
    <p>Total de itens: ${catalogo.length}</p>
    <p>Filmes: ${totalFilmes} | Séries: ${totalSeries}</p>
    <p>Não assistidos: ${naoAssistidos.length}</p>
    <p>Média Geral: ${mediaGeral.toFixed(2)}</p>
    <h3>Top 3 Ranking</h3>
    <ul>
        ${ranking.map(item => `<li>${item.titulo} - Nota: ${item.nota}</li>`).join('')}
    </ul>
`;