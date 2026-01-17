import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import { MenuIcon, SearchIcon, TicketPlus, XIcon } from 'lucide-react';
import { useAppContext } from '../context/Appcontext';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAppContext();
  const navigate = useNavigate();
  const { logout } = useAppContext();
  const [profileOpen, setProfileOpen] = useState(false);

  const {favoriteMovies} = useAppContext();

  return (
    <div className='fixed top-0 left-0 z-50 w-full flex items-center justify-between px-6 md:px-16 lg:px-36 py-5 bg-[#0b0b0f]/90 backdrop-blur border-b border-white/10'>
      {/* Logo */}
      <Link to='/' className='max-md:flex-1' onClick={() => setMenuOpen(false)}>
        <img src={assets.logo} alt="Logo" className='w-36 h-auto brightness-110' />
      </Link>

      {/* Navigation Links */}
      <div className={`
        ${menuOpen ? 'flex' : 'hidden'} 
        md:flex 
        max-md:absolute max-md:top-0 max-md:left-0 max-md:w-full max-md:h-screen 
        bg-[#0b0b0f] text-white z-40 flex-col md:flex-row items-center justify-center 
        gap-8 transition-all duration-300
      `}>
        <XIcon 
          className='md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer'
          onClick={() => setMenuOpen(false)} 
        />
        <Link to='/' onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to='/movies' onClick={() => setMenuOpen(false)}>Movies</Link>
        <Link to='/movies' onClick={() => setMenuOpen(false)}>Series</Link>
        <Link to='/favorite' onClick={() => setMenuOpen(false)}>My List</Link>
             </div>

      {/* Right Side Icons */}
      <div className='flex items-center gap-4 text-white'>
        <SearchIcon className='max-md:hidden w-6 h-6 cursor-pointer' />
        {
          !user ? (
            <>
              <button 
                onClick={() => navigate('/login')} 
                className='px-4 py-1 sm:px-7 sm:py-2 bg-primary hover:bg-primary/80 transition rounded-full font-medium cursor-pointer'
              >
                Login
              </button>
              <button 
                onClick={() => navigate('/register')} 
                className='px-4 py-1 sm:px-7 sm:py-2 bg-gray-700 hover:bg-gray-600 transition rounded-full font-medium cursor-pointer'
              >
                Register
              </button>
            </>
          ) : (
            <div className='relative'>
              <img
                src={user?.image || assets.profile}
                alt='profile'
                className='h-9 w-9 rounded-full cursor-pointer object-cover ring-2 ring-white/10'
                onClick={() => setProfileOpen(v => !v)}
              />
              {profileOpen && (
                <div className='absolute right-0 mt-2 w-44 bg-gray-900 border border-gray-700 rounded-md shadow-lg z-50'>
                  <button onClick={() => { setProfileOpen(false); navigate('/profile'); }} className='block w-full text-left px-4 py-2 hover:bg-gray-800'>Profile</button>
                  <button onClick={() => { setProfileOpen(false); navigate('/my-bookings'); }} className='block w-full text-left px-4 py-2 hover:bg-gray-800'>My Bookings</button>
                  <button onClick={() => { setProfileOpen(false); logout(); }} className='block w-full text-left px-4 py-2 hover:bg-gray-800'>Logout</button>
                </div>
              )}
            </div>
          )
        }
        <MenuIcon 
          className='max-md:ml-4 md:hidden w-8 h-8 cursor-pointer'
          onClick={() => setMenuOpen(true)} 
        />
      </div>
    </div>
  );
};

export default Navbar;
