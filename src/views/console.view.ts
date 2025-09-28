import { Filme, SerieTV, FilmeDetalhado, SerieTVDetalhada } from '../types/tmbd.types.js';

export function exibirFilmes(filmes: Filme[], tituloSecao: string): void {
  console.log(`\n--- ${tituloSecao} ---`);
  filmes.forEach(filme => {
    console.log(`ID: ${filme.id}`);
    console.log(`Título: ${filme.title}`);
    console.log(`Nota: ${filme.vote_average.toFixed(1)}`);
    console.log('--------------------');
  });
}

export function exibirSeries(series: SerieTV[]): void {
  console.log("\n--- Séries Populares ---");
  series.forEach(serie => {
    console.log(`ID: ${serie.id}`);
    console.log(`Nome: ${serie.name}`);
    console.log(`Nota: ${serie.vote_average.toFixed(1)}`);
    console.log('--------------------');
  });
}

export function exibirDetalhesFilme(filme: FilmeDetalhado): void {
  console.log("\n--- Detalhes do Filme ---");
  console.log(`Título: ${filme.title} (ID: ${filme.id})`);
  console.log(`Slogan: ${filme.tagline || 'N/A'}`);
  console.log(`Sinopse: ${filme.overview}`);
  console.log(`Gêneros: ${filme.genres.map(g => g.name).join(', ')}`);
  console.log('-------------------------');
}

export function exibirDetalhesSerieTV(serie: SerieTVDetalhada): void {
  console.log("\n--- Detalhes da Série ---");
  console.log(`Nome: ${serie.name} (ID: ${serie.id})`);
  console.log(`Slogan: ${serie.tagline || 'N/A'}`);
  console.log(`Sinopse: ${serie.overview}`);
  console.log(`Temporadas: ${serie.number_of_seasons}`);
  console.log('-------------------------');
}