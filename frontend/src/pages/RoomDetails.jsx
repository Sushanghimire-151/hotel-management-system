import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRoomById, checkAvailability, createBooking } from '../api/services';
import { useAuth } from '../context/AuthContext';

export default function RoomDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [room, setRoom] = useState(null);
  const [dates, setDates] = useState({ checkIn: '', checkOut: '' });
  const [availability, setAvailability] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    getRoomById(id).then((res) => setRoom(res.data)).catch(() => setError('Room not found.'));
  }, [id]);

  const handleCheckAvailability = async () => {
    if (!dates.checkIn || !dates.checkOut) return;
    try {
      const res = await checkAvailability(id, dates.checkIn, dates.checkOut);
      setAvailability(res.data.available);
    } catch (err) {
      setError('Could not check availability.');
    }
  };

  const handleBook = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setBooking(true);
    setError('');
    setMessage('');
    try {
      await createBooking({ roomId: Number(id), checkInDate: dates.checkIn, checkOutDate: dates.checkOut });
      setMessage('Booking confirmed! Check your email for details.');
      setAvailability(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed.');
    } finally {
      setBooking(false);
    }
  };

  if (error && !room) return <div className="container mt-4"><div className="alert alert-danger">{error}</div></div>;
  if (!room) return <div className="container mt-4">Loading...</div>;

  const nights = dates.checkIn && dates.checkOut
    ? Math.max(0, (new Date(dates.checkOut) - new Date(dates.checkIn)) / 86400000)
    : 0;

  return (
    <div className="container mt-4" style={{ maxWidth: 700 }}>
      <h2>Room {room.roomNumber} <span className="badge bg-primary">{room.type}</span></h2>
      <p className="text-muted">{room.description}</p>
      <p><strong>${room.pricePerNight}</strong> / night · Capacity: {room.capacity} guest(s)</p>

      <div className="card p-3 mt-3">
        <h5>Check Availability & Book</h5>
        {error && <div className="alert alert-danger">{error}</div>}
        {message && <div className="alert alert-success">{message}</div>}
        <div className="row g-2 align-items-end">
          <div className="col-md-4">
            <label className="form-label small">Check-in</label>
            <input type="date" className="form-control" value={dates.checkIn}
              onChange={(e) => { setDates({ ...dates, checkIn: e.target.value }); setAvailability(null); }} />
          </div>
          <div className="col-md-4">
            <label className="form-label small">Check-out</label>
            <input type="date" className="form-control" value={dates.checkOut}
              onChange={(e) => { setDates({ ...dates, checkOut: e.target.value }); setAvailability(null); }} />
          </div>
          <div className="col-md-4">
            <button className="btn btn-outline-primary w-100" onClick={handleCheckAvailability}>Check Availability</button>
          </div>
        </div>

        {availability !== null && (
          <div className={`alert mt-3 ${availability ? 'alert-success' : 'alert-warning'}`}>
            {availability ? `Available! Total for ${nights} night(s): $${(nights * room.pricePerNight).toFixed(2)}` : 'Not available for these dates.'}
          </div>
        )}

        <button
          className="btn btn-success mt-2"
          disabled={!availability || booking}
          onClick={handleBook}
        >
          {booking ? 'Booking...' : 'Book Now'}
        </button>
      </div>
    </div>
  );
}
