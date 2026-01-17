import Booking from "../models/Booking.js";
import Show from "../models/Show.js";
import Movie from "../models/Movie.js";
import { inngest } from "../inngest/index.js";
import stripe from 'stripe';
const demoOccupiedSeats = {};

// ✅ Fixed function name to match usage
const checkSeatsAvailability = async (showId, selectedSeats) => {
  try {
    const showData = await Show.findById(showId);
    if (!showData) {
      const occupied = demoOccupiedSeats[showId] || {};
      const isAnySeatTaken = selectedSeats.some(seat => occupied[seat]);
      return !isAnySeatTaken;
    }
    const occupiedSeats = showData.occupiedSeats || {};
    const isAnySeatTaken = selectedSeats.some(seat => occupiedSeats[seat]);
    return !isAnySeatTaken;
  } catch (error) {
    console.log(error.message);
    return false;
  }
};

export const createBooking = async (req, res) => {
  try {
    const userId = req.userId;
    const { showId, selectedSeats } = req.body;

    let showData = await Show.findById(showId);
    const isDemo = !showData;
    if (isDemo) {
      showData = { _id: showId, showPrice: 100, movie: null, occupiedSeats: {} };
    }

    const isAvailable = await checkSeatsAvailability(showId, selectedSeats);
    if (!isAvailable) {
      return res.json({ success: false, message: "Selected seats are not available." });
    }

    const amount = showData.showPrice * selectedSeats.length;
    let booking;
    if (!isDemo) {
      booking = await Booking.create({
        user: userId,
        show: showId,
        amount,
        bookedSeats: selectedSeats,
      });
    }

    if (!isDemo) {
      selectedSeats.forEach((seat) => {
        showData.occupiedSeats[seat] = userId;
      });
      showData.markModified("occupiedSeats");
      await showData.save();
    } else {
      const occupied = demoOccupiedSeats[showId] || {};
      selectedSeats.forEach((seat) => { occupied[seat] = userId; });
      demoOccupiedSeats[showId] = occupied;
    }
   
   
const secretKey = process.env.STRIPE_SECRET_KEY;
const stripeInstance = secretKey ? new stripe(secretKey) : null;
const origin = req.headers.origin || process.env.CLIENT_URL || 'http://localhost:5174';
let movie = null;
if (showData.movie) movie = await Movie.findById(showData.movie);

// Creating line items for Stripe
const line_items = [
  {
    price_data: {
      currency: 'usd',
      product_data: {
        name: movie?.title || 'Movie Ticket',
      },
      unit_amount: Math.floor(booking.amount * 100), // Convert dollars to cents
    },
    quantity: 1,
  }
];

if (stripeInstance) {
  const session = await stripeInstance.checkout.sessions.create({
    success_url: `${origin}/loading/my-bookings`,
    cancel_url: `${origin}/my-bookings`,
    line_items: line_items,
    mode: 'payment',
    metadata: booking ? { bookingId: booking._id.toString() } : {},
    expires_at: Math.floor(Date.now() / 1000) + 30 * 60
  });
  if (booking) {
    booking.paymentLink = session.url;
    await booking.save();
    await inngest.send({ name: "app/checkpayment", data: { bookingId: booking._id.toString() } });
  }
  return res.json({ success: true, url: session.url });
} else {
  return res.json({ success: true, url: `${origin}/loading/my-bookings` });
}


  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};

export const getOccupiedSeats = async (req, res) => {
  try {
    const { showId } = req.params;

    const showData = await Show.findById(showId);
    let occupiedSeats = [];
    if (showData) {
      occupiedSeats = Object.keys(showData.occupiedSeats || {});
    } else {
      occupiedSeats = Object.keys(demoOccupiedSeats[showId] || {});
    }
    
    res.json({ success: true, occupiedSeats });
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};
