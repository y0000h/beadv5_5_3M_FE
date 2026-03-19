import { MOCK_MOVIES, MOCK_UPCOMING_MOVIES, CREATOR_MOVIES, MOCK_SCHEDULE_ITEMS, SETTLEMENTS, MOCK_SHOWTIMES, Movie, Creator, Settlement, ScheduleItem, MOCK_ALL_MOVIES, CookieHistory, UserReview, MOCK_WATCHED_MOVIES, MOCK_COOKIE_HISTORY, MOCK_USER_REVIEWS, TOP_CREATORS } from "../data/mockData";

export const movieService = {
  // Movie related
  getMovies: async (): Promise<Movie[]> => {
    return MOCK_MOVIES;
  },

  getUpcomingMovies: async (): Promise<Movie[]> => {
    return MOCK_UPCOMING_MOVIES;
  },

  async getMovieById(id: number): Promise<Movie | undefined> {
    return MOCK_ALL_MOVIES.find(m => m.id === id);
  },

  async getUserWatchedMovies(): Promise<Movie[]> {
    return MOCK_WATCHED_MOVIES;
  },

  async getCookieHistory(): Promise<CookieHistory[]> {
    return MOCK_COOKIE_HISTORY;
  },

  async getUserReviews(): Promise<UserReview[]> {
    return MOCK_USER_REVIEWS;
  },

  // Creator related
  async getCreatorById(id: number): Promise<Creator | undefined> {
    return TOP_CREATORS.find(c => c.id === id);
  },

  async getMoviesByCreator(creatorName: string): Promise<Movie[]> {
    return MOCK_ALL_MOVIES.filter(m => m.creator === creatorName);
  },

  getCreatorMovies: async (): Promise<Movie[]> => {
    return CREATOR_MOVIES;
  },

  // Schedule related
  getSchedules: async (): Promise<ScheduleItem[]> => {
    return MOCK_SCHEDULE_ITEMS;
  },

  getShowtimes: async (movieId: number) => {
    return MOCK_SHOWTIMES;
  },

  // Settlement related
  getSettlements: async (): Promise<Settlement[]> => {
    return SETTLEMENTS;
  },
};
