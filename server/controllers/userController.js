import Booking from "../models/Booking.js";
import Movie from "../models/Movie.js";
import User from "../models/User.js";
import bcrypt from 'bcryptjs'


// API Controller Function to Get User Bookings
export const getUserBookings = async (req, res) => {
  try {
    const user = req.userId;

    const bookings = await Booking.find({ user })
      .populate({
        path: "show",
        populate: { path: "movie" },
      })
      .sort({ createdAt: -1 });

    res.json({ success: true, bookings });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};
 


export const updateFavorite = async (req, res) => {
  try {
    const { movieId } = req.body;
    const userId = req.userId;

    // Fetch user data from Clerk
      const dbUser = await User.findById(userId);
      if (!dbUser.favorites) dbUser.favorites = [];
      if (!dbUser.favorites.includes(movieId)) {
        dbUser.favorites.push(movieId);
      } else {
        dbUser.favorites = dbUser.favorites.filter((item) => item !== movieId);
      }
      await dbUser.save();
      return res.json({ success: true, message: "Movie added to favorites." });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};



export const getFavorites = async (req, res) => {
  try {
    const dbUser = await User.findById(req.userId);
    const favorites = dbUser?.favorites || [];

    const movies = await Movie.find({ _id: { $in: favorites } });

    res.json({ success: true, movies });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const dbUser = await User.findById(req.userId);
    if (!dbUser) {
      return res.json({ success: true, user: { _id: req.userId, name: req.userRole === 'admin' ? 'Admin' : 'User', email: req.userEmail, image: '' } });
    }
    return res.json({ success: true, user: { _id: dbUser._id, name: dbUser.name, email: dbUser.email, image: dbUser.image || '' } });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { name, image } = req.body;
    if (!req.userId && !req.userEmail) {
      return res.json({ success: false, message: 'Not authorized' });
    }
    let dbUser = req.userId ? await User.findById(req.userId) : await User.findOne({ email: req.userEmail });
    if (!dbUser) {
      const newDoc = {
        _id: req.userId || String(Date.now()),
        name: name || 'User',
        email: req.userEmail,
        image: image || '',
        role: req.userRole || 'user',
      };
      dbUser = await User.create(newDoc);
      return res.json({ success: true, message: 'Profile updated', user: { _id: dbUser._id, name: dbUser.name, email: dbUser.email, image: dbUser.image || '' } });
    }
    if (name) dbUser.name = name;
    if (image !== undefined) dbUser.image = image;
    await dbUser.save();
    return res.json({ success: true, message: 'Profile updated', user: { _id: dbUser._id, name: dbUser.name, email: dbUser.email, image: dbUser.image || '' } });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const dbUser = await User.findById(req.userId);
    if (!dbUser || !dbUser.password) {
      return res.json({ success: false, message: 'Password change unavailable for this account' });
    }
    const ok = await bcrypt.compare(currentPassword, dbUser.password);
    if (!ok) return res.json({ success: false, message: 'Current password is incorrect' });
    const hash = await bcrypt.hash(newPassword, 10);
    dbUser.password = hash;
    await dbUser.save();
    return res.json({ success: true, message: 'Password updated' });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
