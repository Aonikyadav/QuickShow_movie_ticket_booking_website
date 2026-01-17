import React, { useEffect, useState } from 'react';
import { assets } from '../assets/assets';
import { CalendarIcon, ClockIcon, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/Appcontext';

const HeroSection = () => {
  const navigate = useNavigate();
  const { axios, image_base_url } = useAppContext();
  const [feature, setFeature] = useState(null);

  const loadFeature = async () => {
    try {
      const { data } = await axios.get('/api/show/now-playing');
      if (data.success && data.movies?.length) {
        setFeature(data.movies[0]);
      }
    } catch (_) {}
  };

  useEffect(() => {
    loadFeature();
  }, []);

  return (
    <div className='relative w-full min-h-[72vh] md:min-h-[88vh] bg-cover bg-center' style={{backgroundImage: `url(${feature?.backdrop_path ? (feature.backdrop_path.startsWith('http') ? feature.backdrop_path : image_base_url + feature.backdrop_path) : '/backgroundImage.png'})`}}>
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-transparent z-0"></div>

      <div className='relative z-10 flex flex-col items-start justify-center h-full gap-4 px-6 pt-24 md:px-16 lg:px-36'>
        <img src="/MarvelLogo.png" alt="Logo" className='w-60 mx-2 max-md:w-40 drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]' />
        <h1 className='text-5xl md:text-[70px] md:leading-[4.5rem] font-extrabold max-w-[28rem] text-white'>
          {feature?.title || 'Featured'}
        </h1>

        <div className='flex items-center gap-4 text-gray-300'>
          <span>{feature?.genres?.slice(0,2).map(g=>g.name).join(' | ') || 'Action | Adventure'}</span>
          <div className='flex items-center gap-1'>
            <CalendarIcon className='w-5 h-5' />
            <span>{feature?.release_date ? new Date(feature.release_date).getFullYear() : ''}</span>
          </div>
          <div className='flex items-center gap-1'>
            <ClockIcon className='w-5 h-5' />
            <span>{feature?.runtime ? `${Math.floor(feature.runtime/60)}h ${feature.runtime%60}m` : ''}</span>
          </div>
        </div>

        <p className='max-w-md text-gray-300'>
          {feature?.overview || 'Bold, cinematic, and content-focused.'}
        </p>

        <div className='flex gap-3'>
          <button
            onClick={() => navigate(`/movies/${feature?._id ?? feature?.id ?? ''}`)}
            className='flex items-center gap-2 px-6 py-3 text-sm bg-primary hover:bg-primary/90 transition rounded-full font-medium text-white'
          >
            Watch Now
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => navigate(`/movies/${feature?._id ?? feature?.id ?? ''}`)}
            className='flex items-center gap-2 px-6 py-3 text-sm bg-white/10 hover:bg-white/20 transition rounded-full font-medium text-white'
          >
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
