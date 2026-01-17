import { Heart, PlayCircleIcon, StarIcon } from 'lucide-react';
import { dummyDateTimeData, dummyShowsData } from '../assets/assets';
import BlurCircle from '../components/BlurCircle';
import { useNavigate, useParams } from 'react-router-dom';
import React , { useEffect, useState } from 'react';
import timeFormat from '../lib/timeFormat';
import DateSelect from '../components/DateSelect';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';
import { useAppContext } from '../context/Appcontext';

const MovieDetails = () => {
  const navigate = useNavigate()
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const {shows , axios , getToken , user , fetchFavoriteMovies , favoriteMovies ,image_base_url} = useAppContext();

  const getShow = async () => {
  try {
    const { data } = await axios.get(`/api/show/${id}`);
    if (data.success) {
      setShow(data.show);
    } else {
      const tmdb = await axios.get(`/api/show/tmdb/${id}`)
      if (tmdb.data.success) {
        setShow({ movie: tmdb.data.movie, dateTime: dummyDateTimeData })
      }
    }
  } catch (error) {
    try {
      const tmdb = await axios.get(`/api/show/tmdb/${id}`)
      if (tmdb.data.success) {
        setShow({ movie: tmdb.data.movie, dateTime: dummyDateTimeData })
      }
    } catch (_) {}
  }
};

const handleFavorite = async () => {
  try {
    if (!user) return toast.error("Please login to proceed");

    const { data } = await axios.post(
      "/api/user/update-favorite",
      { movieId: id },
      {
        headers: {
          Authorization: `Bearer ${await getToken()}`,
        },
      }
    );

    if (data.success) {
      await fetchFavoriteMovies();
      toast.success(data.message);
    }
  } catch (error) {
    console.log(error)  }
};


  useEffect(() => {
    getShow();
  }, [id]);

  return show ? (
    <div className='px-6 md:px-16 lg:px-40 pt-30 md:pt-50'>
      <div className='flex flex-col md:flex-row gap-8 max-w-6xl mx-auto'>
        <img
          src={(show.movie.poster_path || '').startsWith('http') ? show.movie.poster_path : image_base_url + show.movie.poster_path}
          alt={show.movie.title || "Movie Poster"}
          className='max-md:mx-auto rounded-xl h-104 max-w-70 object-cover'
        />
        <div className='relative flex flex-col gap-5'>
          <BlurCircle top="-100px" left="-100px" />
          <p className='text-primary'>ENGLISH</p>
          <h1 className='text-4xl font-semibold max-w-96 text-balance'>
            {show.movie.title}
          </h1>
          <div className='flex items-center gap-2 text-gray-300'>
            <StarIcon className='w-5 h-5 text-primary fill-primary' />
            {show.movie.vote_average?.toFixed(1)} User Rating
          </div>
          <p className='text-gray-400 mt-2 text-sm leading-tight max-w-xl'>
            {show.movie.overview}
          </p>

         <p> {timeFormat(show.movie.runtime)} • {show.movie.genres.map(genre => genre.name).join(", ")} • {show.movie.release_date.split("-")[0]}
          </p>

          <div className='flex items-center flex-wrap gap-4 mt-4'>
            <button onClick={handleFavorite} className='flex items-center gap-2 px-7 py-3 text-sm bg-gray-800 hover:bg-gray-900 transition rounded-md font-medium cursor-pointer active:scale-95'>
              <PlayCircleIcon className='w-5 h-5' />
              Watch Trailer
            </button>
            <a href="#dateSelect" className='px-10 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-md font-medium cursor-pointer active:scale-95'>
              Buy Tickets
            </a>
            <button className='bg-gray-700 p-2.5 rounded-full transition cursor-pointer active:scale-95'>
             <Heart
  className={`w-5 h-5 ${
    favoriteMovies.find(movie => movie === id) ? "fill-primary text-primary" : ""
  }`}
/>

            </button>
          </div>
        </div>
      </div>

        <p className='text-gray-300 font-medium text-lg mt-24 mb-4 max-md:text-base max-md:mt-15'>Movie Cast</p>
<div id="cast" className='overflow-x-auto no-scrollbar'>
  <div className="flex items-center gap-5 w-max px-1 pb-2">
        {show.movie.casts.slice(0, 10).map((cast, index) => (
          <div key={index} className="flex flex-col items-center text-center min-w-[80px]">
        <img
          src={(cast.profile_path || '').startsWith('http') ? cast.profile_path : image_base_url + cast.profile_path}
          alt={cast.name}
          className='rounded-full h-20 w-20 md:h-24 md:w-24 object-cover'
        />
        <p className='text-xs md:text-sm text-white mt-2 font-medium truncate w-20'>{cast.name}</p>
      </div>
    ))}
  </div>
</div>


      <DateSelect datetime={show.dateTime} id={id} />

<p className='text-lg font-medium mt-20 mb-8'>You May Also Like</p>
<div className='flex flex-wrap max-sm:justify-center gap-8'>
  {shows.slice(0, 4).map((movie, index) => (
    <MovieCard key={index} movie={movie} />
  ))}
</div>
<div className='flex justify-center mt-20'>
  <button onClick={() => { navigate('/movies') }} className='px-10 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-md font-medium cursor-pointer'>
    Show more
  </button>
</div>


    </div>
  ) : <Loading/>
};

export default MovieDetails;
