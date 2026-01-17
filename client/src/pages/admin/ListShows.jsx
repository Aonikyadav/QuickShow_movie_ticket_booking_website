import React, { useEffect, useState } from 'react';
import Title from '../../components/admin/Title';
import Loading from '../../components/Loading';
import { dummyShowsData } from '../../assets/assets';
import { dateFormat } from '../../lib/dateFormat';
import { useAppContext } from '../../context/Appcontext';

const ListShows = () => {
  const currency = import.meta.env.VITE_CURRENCY;
  const {axios , getToken ,user } = useAppContext();
  
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  const getAllShows = async () => {
    try {
      // setShows([
      //   {
      //     movie: dummyShowsData[0],
      //     showDateTime: '2025-06-30T02:30:00.000Z',
      //     showPrice: 59,
      //     occupiedSeats: {
      //       A1: 'user_1',
      //       B1: 'user_2',
      //       C1: 'user_3',
      //     },
      //   },
      // ]);

      const { data } = await axios.get("/api/admin/all-shows", {
  headers: {
    Authorization: `Bearer ${await getToken()}`
  }
});
setShows(data.shows);

      setLoading(false);
    } catch (error) {
      console.error(error);
      const fallback = [0,1,2].map(i => ({
        _id: `demo_${i}`,
        movie: dummyShowsData[i],
        showDateTime: '2025-07-24T01:00:00.000Z',
        showPrice: 59 + i*10,
        occupiedSeats: { A1: 'user_1' }
      }));
      setShows(fallback);
      setLoading(false);
    }
  };

  useEffect(() => {
    if(user) {
       getAllShows();
    }
  }, [user]);

  return !loading ? (
    <>
      <Title text1="List" text2="Shows" />
      <div className="max-w-4xl mt-6 overflow-x-auto">
        <table className="w-full border-collapse rounded-md overflow-hidden whitespace-nowrap">
          <thead>
            <tr className="bg-primary/20 text-left text-white">
              <th className="p-2 font-medium pl-5">Movie Name</th>
              <th className="p-2 font-medium">Show Time</th>
              <th className="p-2 font-medium">Total Bookings</th>
              <th className="p-2 font-medium">Earnings</th>
            </tr>
          </thead>
        <tbody className="text-sm font-light">
  {shows
    .filter(show => show && show._id && show.movie)
    .map((show, index) => {
      const totalSeats = Object.keys(show.occupiedSeats || {}).length;
      const earnings = totalSeats * show.showPrice;

      return (
        <tr
          key={index}
          className="border-b border-primary/10 bg-primary/5 even:bg-primary/10"
        >
          <td className="p-2 min-w-45 pl-5">{show.movie.title}</td>
          <td className="p-2">{dateFormat(show.showDateTime)}</td>
          <td className="p-2">{totalSeats.toLocaleString()}</td>
          <td className="p-2">
            {currency} {earnings.toLocaleString()}
          </td>
        </tr>
      );
    })}
</tbody>

        </table>
      </div>
    </>
  ) : (
    <Loading />
  );
};

export default ListShows;
