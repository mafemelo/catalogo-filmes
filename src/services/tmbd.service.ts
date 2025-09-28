import axios from 'axios';
import dotenv from 'dotenv';
import { 
  RespostaFilmes, 
  RespostaSeriesTV, 
  FilmeDetalhado,
  SerieTVDetalhada
} from '../types/tmbd.types.js';

dotenv.config();

const apiClient = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    'Accept': 'application/json',
    'Authorization': `Bearer ${process.env.TMDB_API_TOKEN}`
  },
  params: {
    language: 'pt-BR'
  }
});

export async function buscarFilmesPopulares(): Promise<RespostaFilmes> {
  const response = await apiClient.get<RespostaFilmes>('/movie/popular');
  return response.data;
}

export async function buscarSeriesPopulares(): Promise<RespostaSeriesTV> {
  const response = await apiClient.get<RespostaSeriesTV>('/tv/popular');
  return response.data;
}

export async function buscarDetalhesFilme(id: number): Promise<FilmeDetalhado> {
  try {
    const response = await apiClient.get<FilmeDetalhado>(`/movie/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('Não foi possível encontrar o filme. Verifique o ID.');
  }
}

export async function buscarDetalhesSerieTV(id: number): Promise<SerieTVDetalhada> {
  try {
    const response = await apiClient.get<SerieTVDetalhada>(`/tv/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('Não foi possível encontrar a série. Verifique o ID.');
  }
}