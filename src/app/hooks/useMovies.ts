import { useState, useEffect } from "react";
import { movieService } from "../services/movieService";
import { Movie, ScheduleItem, Settlement, CookieHistory, UserReview, Creator } from "../data/mockData";

export function useMyPageData() {
  const [watchedMovies, setWatchedMovies] = useState<Movie[]>([]);
  const [cookieHistory, setCookieHistory] = useState<CookieHistory[]>([]);
  const [userReviews, setUserReviews] = useState<UserReview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [w, c, r] = await Promise.all([
        movieService.getUserWatchedMovies(),
        movieService.getCookieHistory(),
        movieService.getUserReviews(),
      ]);
      setWatchedMovies(w);
      setCookieHistory(c);
      setUserReviews(r);
      setLoading(false);
    };
    fetchData();
  }, []);

  return { watchedMovies, cookieHistory, setCookieHistory, userReviews, loading };
}

export function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    movieService.getMovies().then(data => {
      setMovies(data);
      setLoading(false);
    });
  }, []);

  return { movies, loading };
}

export function useUpcomingMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    movieService.getUpcomingMovies().then(data => {
      setMovies(data);
      setLoading(false);
    });
  }, []);

  return { movies, loading };
}

export function useCreatorDashboardData() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [schedules, setSchedules] = useState<ScheduleItem[]>([]);
  const [settlements, setSettlements] = useState<Settlement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [m, s, sett] = await Promise.all([
        movieService.getCreatorMovies(),
        movieService.getSchedules(),
        movieService.getSettlements(),
      ]);
      setMovies(m);
      setSchedules(s);
      setSettlements(sett);
      setLoading(false);
    };
    fetchData();
  }, []);

  return { movies, setMovies, schedules, setSchedules, settlements, loading };
}
export function useMovieDetail(id: string | undefined) {
  const [movie, setMovie] = useState<Movie | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    movieService.getMovieById(Number(id)).then(data => {
      setMovie(data);
      setLoading(false);
    });
  }, [id]);

  return { movie, loading };
}

export function useCreatorProfile(id: string | undefined) {
  const [creator, setCreator] = useState<Creator | undefined>(undefined);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
      const c = await movieService.getCreatorById(Number(id));
      if (c) {
        setCreator(c);
        const m = await movieService.getMoviesByCreator(c.name);
        setMovies(m);
      }
      setLoading(false);
    };
    fetchData();
  }, [id]);

  return { creator, movies, loading };
}
