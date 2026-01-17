import React from 'react';
import HeroSection from '../components/HeroSection';
import FeaturedSection from '../components/FeaturedSection';
import TrailersSection from '../components/TrailersSection';

const Home = () => {
  return (
    <>
      <HeroSection />
      <div className='fade-in'>
        <FeaturedSection title='New Releases' chips={['Adventure','Sci-Fi','Comedy','Drama']} fetchPath='/api/show/now-playing' />
      </div>
      <div className='fade-in'>
        <FeaturedSection title='Popular Now' chips={['Action','Comedy','Drama','Documentary']} fetchPath='/api/show/now-playing' />
      </div>
      <div className='fade-in'>
        <FeaturedSection title='Trending' chips={['Action','Adventure','Thriller']} fetchPath='/api/show/now-playing' />
      </div>
      <div className='fade-in'>
        <FeaturedSection title='Top Picks for You' chips={['Action','Sci-Fi','Comedy']} fetchPath='/api/show/now-playing' />
      </div>
      <div className='fade-in'>
        <FeaturedSection title='Series' chips={['Popular','Trending','Drama','Comedy']} fetchPath='/api/show/popular-tv' />
      </div>
      <TrailersSection/>
    </>
  );
};

export default Home;
