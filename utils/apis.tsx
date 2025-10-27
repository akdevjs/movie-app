const BASE_URL = process.env.BASE_URL;
const API_KEY_TOKEN = process.env.API_KEY_TOKEN;

if (!BASE_URL || !API_KEY_TOKEN) {
  throw new Error("BASE_URL or API_KEY_TOKEN is not set");
}

export interface Movie {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface MoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface Genre {
  id: number;
  name: string;
}

export interface GenresResponse {
  genres: Genre[];
}

export interface SearchResult {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title?: string;
  original_name?: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date?: string;
  first_air_date?: string;
  title?: string;
  name?: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
  media_type: "movie" | "tv" | "person";
}

export interface SearchResponse {
  page: number;
  results: SearchResult[];
  total_pages: number;
  total_results: number;
}

export const fetchMovies = async (
  page: number = 1
): Promise<MoviesResponse> => {
  const response = await fetch(
    `${BASE_URL}/discover/movie?include_adult=false&include_video=false&language=en-US&page=${page}&sort_by=popularity.desc`,
    {
      headers: {
        Authorization: `Bearer ${process.env.API_KEY_TOKEN}`,
        accept: "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  return response.json();
};

export const fetchGenres = async (): Promise<GenresResponse> => {
  const response = await fetch(`${BASE_URL}/genre/movie/list?language=en-US`, {
    headers: {
      Authorization: `Bearer ${process.env.API_KEY_TOKEN}`,
      accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch genres");
  }

  return response.json();
};

export const fetchMoviesByGenre = async (
  genreId: number,
  page: number = 1
): Promise<MoviesResponse> => {
  const response = await fetch(
    `${BASE_URL}/discover/movie?language=en-US&sort_by=popularity.desc&with_genres=${genreId}&page=${page}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.API_KEY_TOKEN}`,
        accept: "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movies by genre");
  }

  return response.json();
};

export const searchMulti = async (
  query: string,
  page: number = 1
): Promise<SearchResponse> => {
  const response = await fetch(
    `${BASE_URL}/search/multi?query=${encodeURIComponent(query)}&page=${page}&language=en-US`,
    {
      headers: {
        Authorization: `Bearer ${process.env.API_KEY_TOKEN}`,
        accept: "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to search");
  }

  return response.json();
};

export interface MovieDetails {
  adult: boolean;
  backdrop_path: string;
  belongs_to_collection: any;
  budget: number;
  genres: Genre[];
  homepage: string;
  id: number;
  imdb_id: string;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  production_companies: any[];
  production_countries: any[];
  release_date: string;
  revenue: number;
  runtime: number;
  spoken_languages: any[];
  status: string;
  tagline: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface TVDetails {
  adult: boolean;
  backdrop_path: string;
  created_by: any[];
  episode_run_time: number[];
  first_air_date: string;
  genres: Genre[];
  homepage: string;
  id: number;
  in_production: boolean;
  languages: string[];
  last_air_date: string;
  last_episode_to_air: any;
  name: string;
  next_episode_to_air: any;
  networks: any[];
  number_of_episodes: number;
  number_of_seasons: number;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string;
  production_companies: any[];
  production_countries: any[];
  seasons: any[];
  spoken_languages: any[];
  status: string;
  tagline: string;
  type: string;
  vote_average: number;
  vote_count: number;
}

export const fetchMovieDetails = async (
  movieId: number
): Promise<MovieDetails> => {
  const response = await fetch(`${BASE_URL}/movie/${movieId}?language=en-US`, {
    headers: {
      Authorization: `Bearer ${process.env.API_KEY_TOKEN}`,
      accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch movie details");
  }

  return response.json();
};

export const fetchTVDetails = async (tvId: number): Promise<TVDetails> => {
  const response = await fetch(`${BASE_URL}/tv/${tvId}?language=en-US`, {
    headers: {
      Authorization: `Bearer ${process.env.API_KEY_TOKEN}`,
      accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch TV details");
  }

  return response.json();
};
