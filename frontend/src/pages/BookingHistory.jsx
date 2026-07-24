import React, { useEffect, useState } from 'react';
import { getMyBookings, cancelBooking } from '../api/services';

const statusColor = { CONFIRMED: 'success', CANCELLED: 'danger', COMPLETED: 'secondary' };

export default function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const res = await getMyBookings();
      setBookings(res.data);
    } catch (err) {
      setError('Failed to load bookings.');
    }
  };

  useEffect(() => { load(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await cancelBooking(id);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Cancel failed.');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Booking History</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {bookings.length === 0 ? (
        <p className="text-muted">No bookings yet.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th>Room</th><th>Type</th><th>Check-in</th><th>Check-out</th>
                <th>Total</th><th>Status</th><th></th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.room.roomNumber}</td>
                  <td>{b.room.type}</td>
                  <td>{b.checkInDate}</td>
                  <td>{b.checkOutDate}</td>
                  <td>${b.totalPrice.toFixed(2)}</td>
                  <td><span className={`badge bg-${statusColor[b.status]}`}>{b.status}</span></td>
                  <td>
                    {b.status === 'CONFIRMED' && (
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleCancel(b.id)}>Cancel</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
