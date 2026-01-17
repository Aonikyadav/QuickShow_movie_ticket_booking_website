import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StarIcon } from 'lucide-react';
import timeFormat from '../lib/timeFormat';
import { useAppContext } from '../context/Appcontext';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const {image_base_url} = useAppContext();
  return (
    <div className='group relative flex flex-col justify-between p-3 bg-[#141414] rounded-2xl w-66 transition-all duration-300 ease-out hover:shadow-[0_10px_30px_rgba(0,0,0,0.55)] hover:-translate-y-[3px]'>

      <img
        onClick={() => {
          navigate(`/movies/${movie._id ?? movie.id}`);
          window.scrollTo(0, 0);
        }}
        src={(movie.backdrop_path || '').startsWith('http') ? movie.backdrop_path : image_base_url + movie.backdrop_path}
        alt={movie.title}
        className='rounded-xl h-52 w-full object-cover object-right-bottom cursor-pointer transition-transform duration-300 ease-out group-hover:scale-[1.03]'
      />

      <div className='absolute top-3 left-3 right-3 bottom-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/80 via-black/40 to-transparent rounded-xl p-3'>
        <p className='text-sm font-semibold'>{movie.title}</p>
        <p className='text-xs text-gray-300 mt-1 line-clamp-3'>{movie.overview?.slice(0,120) || ''}</p>
      </div>

      <p className='font-semibold mt-2 truncate text-white'>{movie.title}</p>

      <p className='text-sm text-gray-400 mt-2'>
  {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
  &nbsp;•&nbsp;
  {movie.genres?.slice(0, 2).map(genre => genre.name).join(' | ') || 'Unknown Genre'}
  {movie.runtime ? ` • ${timeFormat(movie.runtime)}` : ''}
</p>



      <div className='flex items-center justify-between mt-4 pb-3'>
        <button
          onClick={() => {
          navigate(`/movies/${movie._id ?? movie.id}`);
            window.scrollTo(0, 0);
          }}
          className='px-4 py-2 text-xs bg-primary hover:bg-primary/90 transition rounded-full font-medium cursor-pointer'
        >
          Buy Tickets
        </button>

        <p className='flex items-center gap-1 text-sm text-gray-400 mt-1 pr-1'>
          <StarIcon className="w-4 h-4 text-primary fill-primary" />
          {movie.vote_average?.toFixed(1)}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
