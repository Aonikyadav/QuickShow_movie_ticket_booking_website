import React, { useEffect, useState } from 'react';
import BlurCircle from '../components/BlurCircle';
import MovieCard from '../components/MovieCard';
import { useAppContext } from '../context/Appcontext';
import { dummyShowsData } from '../assets/assets';


const Movies = () => {
  const { axios } = useAppContext();
  const [tmdbMovies, setTmdbMovies] = useState([]);

  useEffect(() => {
    const loadNowPlaying = async () => {
      try {
        const { data } = await axios.get('/api/show/now-playing');
        if (data.success) {
          setTmdbMovies(data.movies);
          return;
        }
      } catch (_) {}
      setTmdbMovies(dummyShowsData);
    };
    loadNowPlaying();
  }, [axios]);

  const list = tmdbMovies;
  return list.length > 0 ? (
    <div className='relative my-40 mb-60 px-6 md:px-16 lg:px-40 xl:px-44 overflow-hidden min-h-[80vh]'>
      <BlurCircle top="150px" left="0px" />
      <BlurCircle bottom="50px" right="50px" />

      <h1 className="text-lg font-medium my-4">Now Showing</h1>
      <div className="flex flex-wrap max-sm:justify-center gap-8">
        {list
          .filter((movie) => movie && (movie._id || movie.id))
          .map((movie, index) => (
            <MovieCard movie={movie} key={`${movie._id ?? movie.id}-${index}`} />
          ))}
      </div>
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl font-bold text-center">No movies available</h1>
    </div>
  );
};

export default Movies;
