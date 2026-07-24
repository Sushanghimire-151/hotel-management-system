import React, { useEffect, useState } from 'react';
import { searchRooms, getWishlist, addToWishlist, removeFromWishlist } from '../api/services';
import RoomCard from '../components/RoomCard';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user, isAdmin } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [filters, setFilters] = useState({ type: '', minPrice: '', maxPrice: '', checkIn: '', checkOut: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchRooms = async (params = {}) => {
    setLoading(true);
    setError('');
    try {
      const cleaned = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== ''));
      const res = await searchRooms(cleaned);
      setRooms(res.data);
    } catch (err) {
      setError('Failed to load rooms.');
    } finally {
      setLoading(false);
    }
  };

  const fetchWishlist = async () => {
    if (!user || isAdmin) return;
    try {
      const res = await getWishlist();
      setWishlistIds(res.data.map((w) => w.room.id));
    } catch (err) {
      // ignore
    }
  };

  useEffect(() => {
    fetchRooms();
    fetchWishlist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRooms(filters);
  };

  const toggleWishlist = async (roomId) => {
    try {
      if (wishlistIds.includes(roomId)) {
        await removeFromWishlist(roomId);
        setWishlistIds(wishlistIds.filter((id) => id !== roomId));
      } else {
        await addToWishlist(roomId);
        setWishlistIds([...wishlistIds, roomId]);
      }
    } catch (err) {
      // ignore
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Browse Rooms</h2>

      <form className="row g-2 mb-4 align-items-end" onSubmit={handleSearch}>
        <div className="col-md-2">
          <label className="form-label small">Type</label>
          <select className="form-select" value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })}>
            <option value="">All</option>
            <option value="SINGLE">Single</option>
            <option value="DOUBLE">Double</option>
            <option value="DELUXE">Deluxe</option>
            <option value="SUITE">Suite</option>
          </select>
        </div>
        <div className="col-md-2">
          <label className="form-label small">Min Price</label>
          <input type="number" className="form-control" value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })} />
        </div>
        <div className="col-md-2">
          <label className="form-label small">Max Price</label>
          <input type="number" className="form-control" value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} />
        </div>
        <div className="col-md-2">
          <label className="form-label small">Check-in</label>
          <input type="date" className="form-control" value={filters.checkIn}
            onChange={(e) => setFilters({ ...filters, checkIn: e.target.value })} />
        </div>
        <div className="col-md-2">
          <label className="form-label small">Check-out</label>
          <input type="date" className="form-control" value={filters.checkOut}
            onChange={(e) => setFilters({ ...filters, checkOut: e.target.value })} />
        </div>
        <div className="col-md-2">
          <button className="btn btn-primary w-100">Search</button>
        </div>
      </form>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading ? (
        <p>Loading rooms...</p>
      ) : rooms.length === 0 ? (
        <p className="text-muted">No rooms found matching your criteria.</p>
      ) : (
        <div className="row">
          {rooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onWishlistToggle={user && !isAdmin ? toggleWishlist : null}
              isWishlisted={wishlistIds.includes(room.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
