import express from "express";
import { getFavorites, getUserBookings, updateFavorite, getProfile, updateProfile, changePassword } from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.get('/bookings', getUserBookings);
userRouter.post('/update-favorite', updateFavorite);
userRouter.get('/favorites', getFavorites);
userRouter.get('/profile', getProfile);
userRouter.post('/update-profile', updateProfile);
userRouter.post('/change-password', changePassword);

export default userRouter;
