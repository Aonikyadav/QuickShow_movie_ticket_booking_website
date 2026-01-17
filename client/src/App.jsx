import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Movies from './pages/Movies';
import MyBookings from './pages/MyBookings';
import Favorite from './pages/Favorite';
import { Toaster } from 'react-hot-toast';
import MovieDetails from './pages/MovieDetails';
import SeatLayout from './pages/SeatLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import Layout from './pages/admin/Layout';
import Dashboard from './pages/admin/Dashboard';
import AddShows from './pages/admin/AddShows';
import ListShows from './pages/admin/ListShows';
import ListBookings from './pages/admin/ListBookings';
import { useAppContext } from './context/Appcontext';
import Profile from './pages/Profile';
 
import Loading from './components/Loading';

const App = () => {
  const isAdminRoute = useLocation().pathname.startsWith('/admin');
  const { user, isAdmin } = useAppContext();
  
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      {!isAdminRoute && <Navbar />}

     <Routes>
  <Route path='/' element={<Home />} />
  <Route path='/movies' element={<Movies />} />
  <Route path='/movies/:id' element={<MovieDetails />} />
  <Route path='/movies/:id/:date' element={<SeatLayout />} />
  <Route path='/my-bookings' element={<MyBookings />} />
  <Route path='/profile' element={<Profile />} />
  <Route path='/login' element={<Login />} />
  <Route path='/register' element={<Register />} />
    <Route path='/loading/:nextUrl' element={<Loading />} />

  <Route path='/favorite' element={<Favorite />} />
<Route
  path="/admin/*"
  element={isAdmin ? <Layout /> : <Home /> }>
    <Route index element={<Dashboard />} />
    <Route path="add-shows" element={<AddShows />} />
    <Route path="list-shows" element={<ListShows />} />
    <Route path="list-bookings" element={<ListBookings />} />
  </Route>
</Routes>

      {!isAdminRoute && <Footer />}
    </>
  );
};

export default App;
