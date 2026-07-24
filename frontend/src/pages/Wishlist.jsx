import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getWishlist, removeFromWishlist } from '../api/services';

export default function Wishlist() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const res = await getWishlist();
      setItems(res.data);
    } catch (err) {
      setError('Failed to load wishlist.');
    }
  };

  useEffect(() => { load(); }, []);

  const handleRemove = async (roomId) => {
    try {
      await removeFromWishlist(roomId);
      load();
    } catch (err) {
      setError('Failed to remove item.');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Wishlist</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {items.length === 0 ? (
        <p className="text-muted">Your wishlist is empty. Browse rooms and tap ♥ to save them here.</p>
      ) : (
        <div className="row">
          {items.map((w) => (
            <div className="col-md-4 mb-4" key={w.id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5>Room {w.room.roomNumber} <span className="badge bg-primary">{w.room.type}</span></h5>
                  <p className="text-muted small flex-grow-1">{w.room.description}</p>
                  <p><strong>${w.room.pricePerNight}</strong> / night</p>
                  <div className="d-flex gap-2">
                    <Link to={`/rooms/${w.room.id}`} className="btn btn-primary btn-sm flex-grow-1">View</Link>
                    <button className="btn btn-outline-danger btn-sm" onClick={() => handleRemove(w.room.id)}>Remove</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
