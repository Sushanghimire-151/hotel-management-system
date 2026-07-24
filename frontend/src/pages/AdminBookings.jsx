import React, { useEffect, useState } from 'react';
import { getAllBookings, setBookingStatus } from '../api/services';

const statusColor = { CONFIRMED: 'success', CANCELLED: 'danger', COMPLETED: 'secondary' };

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const res = await getAllBookings();
      setBookings(res.data);
    } catch (err) {
      setError('Failed to load bookings.');
    }
  };

  useEffect(() => { load(); }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await setBookingStatus(id, status);
      load();
    } catch (err) {
      setError('Status update failed.');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">All Bookings</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>Guest</th><th>Room</th><th>Check-in</th><th>Check-out</th>
              <th>Total</th><th>Status</th><th>Update</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{b.user.fullName}</td>
                <td>{b.room.roomNumber} ({b.room.type})</td>
                <td>{b.checkInDate}</td>
                <td>{b.checkOutDate}</td>
                <td>${b.totalPrice.toFixed(2)}</td>
                <td><span className={`badge bg-${statusColor[b.status]}`}>{b.status}</span></td>
                <td>
                  <select className="form-select form-select-sm" value={b.status}
                    onChange={(e) => handleStatusChange(b.id, e.target.value)}>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="CANCELLED">Cancelled</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
