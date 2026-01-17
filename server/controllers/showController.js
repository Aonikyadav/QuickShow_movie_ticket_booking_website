import axios from "axios";
import Movie from "../models/Movie.js";
import Show from "../models/Show.js";
const demoMovies = new Map();
const demoShows = [];
// Fallback: get movie details from TMDB
export const getTmdbMovie = async (req, res) => {
  try {
    const { movieId } = req.params;
    const [movieDetailsResponse, movieCreditsResponse] = await Promise.all([
      axios.get(`https://api.themoviedb.org/3/movie/${movieId}`, {
        headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
      }),
      axios.get(`https://api.themoviedb.org/3/movie/${movieId}/credits`, {
        headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
      }),
    ]);
    const movieApiData = movieDetailsResponse.data;
    const movieCreditsData = movieCreditsResponse.data;
    const movie = {
      _id: movieId,
      title: movieApiData.title,
      overview: movieApiData.overview,
      poster_path: movieApiData.poster_path,
      backdrop_path: movieApiData.backdrop_path,
      genres: movieApiData.genres,
      casts: movieCreditsData.cast,
      release_date: movieApiData.release_date,
      original_language: movieApiData.original_language,
      tagline: movieApiData.tagline || "",
      vote_average: movieApiData.vote_average,
      runtime: movieApiData.runtime,
    };
    return res.json({ success: true, movie });
  } catch (error) {
    console.error(error);
    return res.json({ success: false, message: error.message });
  }
};

// Get now playing movies
export const getNowPlayingMovies = async (req, res) => {
  try {
    const { data } = await axios.get('https://api.themoviedb.org/3/movie/now_playing', {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
      },
    });

    const movies = data.results;
    res.json({ success: true, movies });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};

// Add a new show to the database
export const addShow = async (req, res) => {
  try {
    const { movieId, showsInput, showPrice } = req.body;

    let movie = await Movie.findById(movieId);

    if (!movie) {
      // Fetch movie details and credits from TMDB API
      const [movieDetailsResponse, movieCreditsResponse] = await Promise.all([
        axios.get(`https://api.themoviedb.org/3/movie/${movieId}`, {
          headers: {
            Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
          },
        }),
        axios.get(`https://api.themoviedb.org/3/movie/${movieId}/credits`, {
          headers: {
            Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
          },
        }),
      ]);

      const movieApiData = movieDetailsResponse.data;
      const movieCreditsData = movieCreditsResponse.data;

      const movieDetails = {
        _id: movieId,
        title: movieApiData.title,
        overview: movieApiData.overview,
        poster_path: movieApiData.poster_path,
        backdrop_path: movieApiData.backdrop_path,
        genres: movieApiData.genres,
        casts: movieCreditsData.cast,
        release_date: movieApiData.release_date,
        original_language: movieApiData.original_language,
        tagline: movieApiData.tagline || "",
        vote_average: movieApiData.vote_average,
        runtime: movieApiData.runtime,
      };

      movie = await Movie.create(movieDetails);
    }

    // Create show timings
    const showsToCreate = [];

    showsInput.forEach((show) => {
      const showDate = show.date;

      show.time.forEach((time) => {
        const dateTimeString = `${showDate}T${time}`;
        showsToCreate.push({
          movie: movieId,
          showDateTime: new Date(dateTimeString),
          showPrice,
          occupiedSeats: {},
        });
      });
    });

    if (showsToCreate.length > 0) {
      await Show.insertMany(showsToCreate);
    }

    res.json({ success: true, message: "Show added successfully." });
  } catch (error) {
    try {
      const [movieDetailsResponse, movieCreditsResponse] = await Promise.all([
        axios.get(`https://api.themoviedb.org/3/movie/${req.body.movieId}`, {
          headers: {
            Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
          },
        }),
        axios.get(`https://api.themoviedb.org/3/movie/${req.body.movieId}/credits`, {
          headers: {
            Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
          },
        }),
      ]);
      const movieApiData = movieDetailsResponse.data;
      const movieCreditsData = movieCreditsResponse.data;
      const movieDetails = {
        _id: req.body.movieId,
        title: movieApiData.title,
        overview: movieApiData.overview,
        poster_path: movieApiData.poster_path,
        backdrop_path: movieApiData.backdrop_path,
        genres: movieApiData.genres,
        casts: movieCreditsData.cast,
        release_date: movieApiData.release_date,
        original_language: movieApiData.original_language,
        tagline: movieApiData.tagline || "",
        vote_average: movieApiData.vote_average,
        runtime: movieApiData.runtime,
      };
      demoMovies.set(req.body.movieId, movieDetails);
      const docs = [];
      req.body.showsInput.forEach((show) => {
        const showDate = show.date;
        show.time.forEach((time) => {
          const dateTimeString = `${showDate}T${time}`;
          docs.push({
            _id: `demo_${req.body.movieId}_${dateTimeString}`,
            movie: req.body.movieId,
            showDateTime: new Date(dateTimeString),
            showPrice: req.body.showPrice,
            occupiedSeats: {},
          });
        });
      });
      demoShows.push(...docs);
      res.json({ success: true, message: "Show added successfully." });
    } catch (e) {
      res.json({ success: false, message: e.message });
    }
  }
};


// API to get all unique movies from upcoming shows


export const getShows = async (req, res) => {
  try {
    const shows = await Show.find({
      showDateTime: { $gte: new Date() }
    })
      .populate("movie")
      .sort({ showDateTime: 1 });

    const uniqueMoviesMap = new Map();
    shows.forEach(show => {
      if (show.movie && !uniqueMoviesMap.has(show.movie._id.toString())) {
        uniqueMoviesMap.set(show.movie._id.toString(), show.movie);
      }
    });

    const demoFutureShows = demoShows.filter(s => s.showDateTime >= new Date());
    demoFutureShows.forEach(s => {
      const m = demoMovies.get(s.movie);
      if (m && !uniqueMoviesMap.has(m._id.toString())) {
        uniqueMoviesMap.set(m._id.toString(), m);
      }
    });

    const uniqueMovies = Array.from(uniqueMoviesMap.values());

    res.json({ success: true, shows: uniqueMovies });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};


export const getShow = async (req, res) => {
  try {
    const { movieId } = req.params;

    let shows = await Show.find({
      movie: movieId,
      showDateTime: { $gte: new Date() }
    });

    let movie = await Movie.findById(movieId);
    if (!movie) {
      try {
        const [movieDetailsResponse, movieCreditsResponse] = await Promise.all([
          axios.get(`https://api.themoviedb.org/3/movie/${movieId}`, {
            headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
          }),
          axios.get(`https://api.themoviedb.org/3/movie/${movieId}/credits`, {
            headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
          }),
        ]);
        const movieApiData = movieDetailsResponse.data;
        const movieCreditsData = movieCreditsResponse.data;
        const m = {
          _id: movieId,
          title: movieApiData.title,
          overview: movieApiData.overview,
          poster_path: movieApiData.poster_path,
          backdrop_path: movieApiData.backdrop_path,
          genres: movieApiData.genres,
          casts: movieCreditsData.cast,
          release_date: movieApiData.release_date,
          original_language: movieApiData.original_language,
          tagline: movieApiData.tagline || "",
          vote_average: movieApiData.vote_average,
          runtime: movieApiData.runtime,
        };
        movie = await Movie.create(m).catch(() => {
          demoMovies.set(movieId, m);
          return m;
        });
      } catch (_) {
        const dm = demoMovies.get(movieId);
        if (!dm) return res.json({ success: false, message: "Movie not found" });
        movie = dm;
      }
    }

    if (shows.length === 0 && process.env.AUTO_SEED_SHOWS === 'true') {
      const today = new Date();
      const dates = [0,1,2].map(offset => {
        const d = new Date(today);
        d.setDate(today.getDate()+offset);
        return d.toISOString().split('T')[0];
      });
      const times = ['14:00:00.000Z','17:00:00.000Z','20:00:00.000Z'];
      const docs = [];
      dates.forEach(date => {
        times.forEach(time => {
          const dateTimeString = `${date}T${time}`;
          docs.push({
            movie: movieId,
            showDateTime: new Date(dateTimeString),
            showPrice: 100,
            occupiedSeats: {},
          });
        });
      });
      if (docs.length) {
        await Show.insertMany(docs).catch(() => {
          const withIds = docs.map(d => ({...d, _id: `demo_${movieId}_${d.showDateTime.toISOString()}`}));
          demoShows.push(...withIds);
        });
      }
      shows = await Show.find({
        movie: movieId,
        showDateTime: { $gte: new Date() }
      }).catch(() => {
        return demoShows.filter(s => s.movie === movieId && s.showDateTime >= new Date());
      });
    }

    const dateTime = {};

    shows.forEach((show) => {
      const date = new Date(show.showDateTime).toISOString().split("T")[0];

      if (!dateTime[date]) {
        dateTime[date] = [];
      }

      dateTime[date].push({
        time: show.showDateTime,
        showId: show._id
      });
    });

    res.json({ success: true, show: { movie, dateTime } });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};

// Discover TV shows (Series)
export const getDiscoverTV = async (req, res) => {
  try {
    const { data } = await axios.get('https://api.themoviedb.org/3/discover/tv', {
      headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
      params: { sort_by: 'popularity.desc' }
    });
    const shows = (data.results || []).map(item => ({
      id: item.id,
      _id: item.id,
      title: item.name || item.original_name,
      overview: item.overview,
      poster_path: item.poster_path,
      backdrop_path: item.backdrop_path,
      release_date: item.first_air_date,
      vote_average: item.vote_average,
      runtime: null,
      genres: []
    }));
    return res.json({ success: true, movies: shows });
  } catch (error) {
    console.error(error);
    return res.json({ success: false, message: error.message });
  }
};

export const getPopularTV = async (req, res) => {
  try {
    const { data } = await axios.get('https://api.themoviedb.org/3/tv/popular', {
      headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
      params: { language: 'en-US', page: 1 }
    });
    const shows = (data.results || []).map(item => ({
      id: item.id,
      _id: item.id,
      title: item.name || item.original_name,
      overview: item.overview,
      poster_path: item.poster_path,
      backdrop_path: item.backdrop_path,
      release_date: item.first_air_date,
      vote_average: item.vote_average,
      runtime: null,
      genres: []
    }));
    return res.json({ success: true, movies: shows });
  } catch (error) {
    try {
      // Fallback to movie now playing when TV API fails
      const { data } = await axios.get('https://api.themoviedb.org/3/movie/now_playing', {
        headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
      });
      const movies = (data.results || []).map(m => ({
        id: m.id,
        _id: m.id,
        title: m.title,
        overview: m.overview,
        poster_path: m.poster_path,
        backdrop_path: m.backdrop_path,
        release_date: m.release_date,
        vote_average: m.vote_average,
        runtime: m.runtime,
        genres: m.genres
      }));
      return res.json({ success: true, movies });
    } catch (_) {
      // Final fallback: demoMovies map
      const movies = Array.from(demoMovies.values());
      return res.json({ success: true, movies });
    }
  }
};