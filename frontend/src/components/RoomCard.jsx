import React from 'react';
import { Link } from 'react-router-dom';

export default function RoomCard({ room, onWishlistToggle, isWishlisted }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start">
            <h5 className="card-title">Room {room.roomNumber}</h5>
            <span className="badge bg-primary">{room.type}</span>
          </div>
          <p className="card-text text-muted small flex-grow-1">{room.description}</p>
          <p className="mb-1"><strong>${room.pricePerNight}</strong> / night</p>
          <p className="mb-2 small text-secondary">Capacity: {room.capacity} guest(s)</p>
          <div className="d-flex gap-2">
            <Link to={`/rooms/${room.id}`} className="btn btn-primary btn-sm flex-grow-1">View Details</Link>
            {onWishlistToggle && (
              <button
                className={`btn btn-sm ${isWishlisted ? 'btn-danger' : 'btn-outline-danger'}`}
                onClick={() => onWishlistToggle(room.id)}
                title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                ♥
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
