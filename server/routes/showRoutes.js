import express from "express";
import { addShow, getNowPlayingMovies, getShow, getShows, getTmdbMovie, getDiscoverTV, getPopularTV } from "../controllers/showController.js";
import { protectAdmin } from "../middleware/auth.js";
import { jwtAuth } from "../middleware/jwtAuth.js";


const showRouter = express.Router();

showRouter.get('/now-playing', getNowPlayingMovies);
showRouter.get('/discover-tv', getDiscoverTV);
showRouter.get('/popular-tv', getPopularTV);
showRouter.post('/add', jwtAuth, protectAdmin, addShow)
showRouter.get('/all', getShows); // use GET for fetching all shows
showRouter.get('/:movieId', getShow); // use GET for fetching a specific movie's shows
showRouter.get('/tmdb/:movieId', getTmdbMovie);


export default showRouter;
