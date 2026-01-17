import { useState } from 'react';
import BlurCircle from './BlurCircle';
import { dummyTrailers } from '../assets/assets';
import { PlayCircleIcon, PlayIcon, PauseIcon, Volume2Icon } from 'lucide-react';

const TrailersSection = () => {
  const [currentVideo, setCurrentVideo] = useState(dummyTrailers[0]);

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-44 py-10 overflow-hidden'>
      <div className='relative'>
        <BlurCircle top='-40px' right='-60px' />
      </div>

      <div className='relative w-full max-w-7xl mx-auto mt-6 bg-[#141414] rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.55)]'>
        <img src={currentVideo.image} alt='feature' className='w-full h-[300px] md:h-[420px] object-cover' />
        <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent'></div>
        <div className='absolute bottom-0 left-0 right-0 p-4'>
          <div className='flex items-center gap-3'>
            <button className='px-4 py-2 bg-primary rounded-full text-sm'>Play</button>
            <button className='px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm'>More Info</button>
          </div>
          <div className='mt-4 flex items-center gap-3'>
            <PlayIcon className='w-5 h-5 text-white/70' />
            <div className='flex-1 h-1 bg-white/20 rounded-full'>
              <div className='w-2/5 h-1 bg-primary rounded-full'></div>
            </div>
            <Volume2Icon className='w-5 h-5 text-white/70' />
          </div>
        </div>
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-8 max-w-7xl mx-auto'>
        {dummyTrailers.map((trailer, index) => (
          <div
            key={index}
            className='relative group transition-transform transform hover:-translate-y-1 cursor-pointer'
            onClick={() => setCurrentVideo(trailer)}
          >
            <img
              src={trailer.image}
              alt={`Trailer thumbnail ${index + 1}`}
              className='rounded-lg w-full h-full object-cover brightness-75'
            />
            <PlayCircleIcon
              strokeWidth={1.6}
              className='absolute top-1/2 left-1/2 w-6 h-6 md:w-8 md:h-8 transform -translate-x-1/2 -translate-y-1/2 text-white'
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrailersSection;