import readline from 'readline';
import * as model from './services/tmbd.service.js';
import * as view from './views/console.view.js';

function perguntar(query: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise(resolve => rl.question(query, ans => {
    rl.close();
    resolve(ans);
  }));
}

function exibirMenu(): void {
  console.log("\n====== Catálogo TMDB ======");
  console.log("1. Listar Filmes e Séries Populares");
  console.log("2. Buscar Filme por ID");
  console.log("3. Buscar Série por ID");
  console.log("4. Sair");
  console.log("===========================");
}

async function main() {
  while (true) {
    exibirMenu();
    const opcao = await perguntar("Escolha uma opção: ");

    try {
      switch (opcao) {
        case '1':
          console.log("\nBuscando itens populares...");
          const [filmes, series] = await Promise.all([
            model.buscarFilmesPopulares(),
            model.buscarSeriesPopulares()
          ]);
          
          const filmesComNotaAlta = filmes.results.filter(f => f.vote_average > 7.5);

          view.exibirFilmes(filmesComNotaAlta, "Filmes Populares com Nota Acima de 7.5");
          view.exibirSeries(series.results);
          break;

        case '2':
          const idFilmeInput = await perguntar("Digite o ID do filme: ");
          const idFilme = parseInt(idFilmeInput);
          if (isNaN(idFilme)) {
            console.log("ID inválido. Por favor, digite um número.");
          } else {
            const detalhesFilme = await model.buscarDetalhesFilme(idFilme);
            view.exibirDetalhesFilme(detalhesFilme);
          }
          break;

        case '3':
          const idSerieInput = await perguntar("Digite o ID da série: ");
          const idSerie = parseInt(idSerieInput);
          if (isNaN(idSerie)) {
            console.log("ID inválido. Por favor, digite um número.");
          } else {
            const detalhesSerie = await model.buscarDetalhesSerieTV(idSerie);
            view.exibirDetalhesSerieTV(detalhesSerie);
          }
          break;

        case '4':
          console.log("Saindo... Até mais!");
          return;

        default:
          console.log("Opção inválida. Tente novamente.");
          break;
      }
    } catch (error) {
      if (error instanceof Error) {
        console.error(`\nERRO: ${error.message}`);
      } else {
        console.error("\nOcorreu um erro inesperado.");
      }
    }
    await perguntar("\nPressione ENTER para continuar...");
  }
}

main();