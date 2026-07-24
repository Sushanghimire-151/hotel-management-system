import React, { useEffect, useState } from 'react';
import { getAllRooms, addRoom, updateRoom, deleteRoom } from '../api/services';

const emptyForm = { roomNumber: '', type: 'SINGLE', pricePerNight: '', description: '', imageUrl: '', capacity: 1, available: true };

export default function AdminRooms() {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const load = async () => {
    const res = await getAllRooms();
    setRooms(res.data);
  };

  useEffect(() => { load(); }, []);

  const resetForm = () => { setForm(emptyForm); setEditingId(null); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      const payload = { ...form, pricePerNight: Number(form.pricePerNight), capacity: Number(form.capacity) };
      if (editingId) {
        await updateRoom(editingId, payload);
        setMessage('Room updated.');
      } else {
        await addRoom(payload);
        setMessage('Room added.');
      }
      resetForm();
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed.');
    }
  };

  const handleEdit = (room) => {
    setForm({ ...room });
    setEditingId(room.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this room?')) return;
    try {
      await deleteRoom(id);
      load();
    } catch (err) {
      setError('Delete failed.');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Manage Rooms</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <div className="card p-3 mb-4">
        <h5>{editingId ? 'Edit Room' : 'Add New Room'}</h5>
        <form onSubmit={handleSubmit} className="row g-2">
          <div className="col-md-2">
            <input className="form-control" placeholder="Room Number" required
              value={form.roomNumber} onChange={(e) => setForm({ ...form, roomNumber: e.target.value })} />
          </div>
          <div className="col-md-2">
            <select className="form-select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="SINGLE">Single</option>
              <option value="DOUBLE">Double</option>
              <option value="DELUXE">Deluxe</option>
              <option value="SUITE">Suite</option>
            </select>
          </div>
          <div className="col-md-2">
            <input type="number" step="0.01" className="form-control" placeholder="Price/night" required
              value={form.pricePerNight} onChange={(e) => setForm({ ...form, pricePerNight: e.target.value })} />
          </div>
          <div className="col-md-2">
            <input type="number" className="form-control" placeholder="Capacity"
              value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} />
          </div>
          <div className="col-md-4">
            <input className="form-control" placeholder="Description"
              value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="col-12 d-flex gap-2 mt-2">
            <button className="btn btn-primary">{editingId ? 'Update Room' : 'Add Room'}</button>
            {editingId && <button type="button" className="btn btn-secondary" onClick={resetForm}>Cancel Edit</button>}
          </div>
        </form>
      </div>

      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead>
            <tr><th>#</th><th>Type</th><th>Price</th><th>Capacity</th><th>Available</th><th></th></tr>
          </thead>
          <tbody>
            {rooms.map((r) => (
              <tr key={r.id}>
                <td>{r.roomNumber}</td>
                <td>{r.type}</td>
                <td>${r.pricePerNight}</td>
                <td>{r.capacity}</td>
                <td>{r.available ? 'Yes' : 'No'}</td>
                <td className="d-flex gap-2">
                  <button className="btn btn-sm btn-outline-primary" onClick={() => handleEdit(r)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(r.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
