
export interface Filme {
  id: number;
  title: string;
  release_date: string;
  vote_average: number;
  overview: string;
}

export interface SerieTV {
  id: number;
  name: string;
  first_air_date: string;
  vote_average: number;
  overview: string;
}

export interface RespostaFilmes {
  results: Filme[];
}

export interface RespostaSeriesTV {
  results: SerieTV[];
}

export interface FilmeDetalhado extends Filme {
  genres: { name: string }[];
  runtime: number;
  tagline: string;
}

export interface SerieTVDetalhada extends SerieTV {
  genres: { name: string }[];
  number_of_seasons: number;
  number_of_episodes: number;
  tagline: string;
}