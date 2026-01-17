import { ArrowRight } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BlurCircle from './BlurCircle';
import MovieCard from './MovieCard';
import { useAppContext } from '../context/Appcontext';
import { dummyShowsData } from '../assets/assets';

const FeaturedSection = ({ title = 'Now Showing', chips = [], fetchPath = '/api/show/now-playing' }) => {
  const navigate = useNavigate();
  const { axios, image_base_url } = useAppContext();

  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const [activeChip, setActiveChip] = useState(chips[0] || null);

  const fetchNowPlayingMovies = async () => {
    try {
      const { data } = await axios.get(fetchPath);
      if (data.success && Array.isArray(data.movies) && data.movies.length) {
        setNowPlayingMovies(data.movies);
      } else {
        setNowPlayingMovies(dummyShowsData);
      }
    } catch (error) {
      setNowPlayingMovies(dummyShowsData);
    }
  };

  useEffect(() => {
    fetchNowPlayingMovies();
  }, []);

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden gradient-section'>
      <div className='relative flex items-center justify-between pt-16 md:pt-20 pb-3'>
        <BlurCircle top='0' right='-80px' />
        <p className='text-white font-semibold text-xl'>{title}</p>
        <button
          onClick={() => navigate('/movies')}
          className='group flex items-center gap-2 text-sm text-gray-300 cursor-pointer'
        >
          View All
          <ArrowRight className='group-hover:translate-x-0.5 transition w-4.5 h-4.5' />
        </button>
      </div>

      {chips?.length > 0 && (
        <div className='flex flex-wrap gap-2 mt-2'>
          {chips.map((chip, idx) => (
            <button
              key={idx}
              onClick={() => setActiveChip(chip)}
              className={`px-4 py-1 text-xs rounded-full border ${activeChip===chip ? 'bg-primary text-white border-transparent' : 'bg-white/5 text-gray-300 border-white/10'} transition`}
            >
              {chip}
            </button>
          ))}
        </div>
      )}

      <div className='mt-6'>
        <div className='flex gap-4 overflow-x-auto no-scrollbar scroll-snap-x scroll-smooth py-2'>
          {nowPlayingMovies.slice(0, 15).map((movie, index) => (
            <div key={`${movie._id ?? movie.id}-${index}`} className='snap-start flex-shrink-0'>
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </div>

      <div className='flex justify-center mt-20'>
        <button
          onClick={() => {
            navigate('/movies');
            scrollTo(0, 0);
          }}
          className='px-10 py-3 text-sm bg-primary hover:bg-primary/90 transition rounded-md font-medium cursor-pointer'
        >
          Show more
        </button>
      </div>
    </div>
  );
};

export default FeaturedSection;
