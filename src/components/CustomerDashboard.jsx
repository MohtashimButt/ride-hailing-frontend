import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { rideService } from '../services/rideService';

const CustomerDashboard = () => {
  const { user, token, logout } = useAuth();
  const [src, setSrc] = useState({ lon: '', lat: '' });
  const [dest, setDest] = useState({ lon: '', lat: '' });
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadRides();
  }, []);

  const loadRides = async () => {
    try {
      const response = await rideService.getCustomerRides(token);
      if (response.success) {
        setRides(response.data.rides || []);
      }
    } catch (err) {
      console.error('Failed to load rides:', err);
    }
  };

  const handleRequestRide = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const srcCoords = { lon: parseFloat(src.lon), lat: parseFloat(src.lat) };
      const destCoords = { lon: parseFloat(dest.lon), lat: parseFloat(dest.lat) };

      if (isNaN(srcCoords.lon) || isNaN(srcCoords.lat) || isNaN(destCoords.lon) || isNaN(destCoords.lat)) {
        setError('Please enter valid coordinates');
        setLoading(false);
        return;
      }
      console.log("COORDINATES ENTERD SUCCEFULLY")
      const response = await rideService.requestRide(token, srcCoords, destCoords);
      if (response.success) {
        setSuccess('Ride requested successfully!');
        setSrc({ lon: '', lat: '' });
        setDest({ lon: '', lat: '' });
        loadRides();
      } else {
        setError(response.error || 'Failed to request ride');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to request ride');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Customer Dashboard</h1>
        <div>
          <span style={{ marginRight: '15px' }}>Welcome, {user?.firstName} {user?.lastName}</span>
          <button onClick={logout} style={{ padding: '8px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        <div>
          <h2>Request a Ride</h2>
          <form onSubmit={handleRequestRide} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '5px' }}>
            <div style={{ marginBottom: '15px' }}>
              <label>Source Longitude:</label>
              <input
                type="number"
                step="any"
                value={src.lon}
                onChange={(e) => setSrc({ ...src, lon: e.target.value })}
                placeholder="e.g., -122.4194"
                required
                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label>Source Latitude:</label>
              <input
                type="number"
                step="any"
                value={src.lat}
                onChange={(e) => setSrc({ ...src, lat: e.target.value })}
                placeholder="e.g., 37.7749"
                required
                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label>Destination Longitude:</label>
              <input
                type="number"
                step="any"
                value={dest.lon}
                onChange={(e) => setDest({ ...dest, lon: e.target.value })}
                placeholder="e.g., -122.4094"
                required
                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label>Destination Latitude:</label>
              <input
                type="number"
                step="any"
                value={dest.lat}
                onChange={(e) => setDest({ ...dest, lat: e.target.value })}
                placeholder="e.g., 37.7849"
                required
                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              />
            </div>
            {error && <div style={{ color: 'red', marginBottom: '15px' }}>{error}</div>}
            {success && <div style={{ color: 'green', marginBottom: '15px' }}>{success}</div>}
            <button
              type="submit"
              disabled={loading}
              style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}
            >
              {loading ? 'Requesting...' : 'Request Ride'}
            </button>
          </form>
        </div>

        <div>
          <h2>My Rides</h2>
          <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '5px', maxHeight: '500px', overflowY: 'auto' }}>
            {rides.length === 0 ? (
              <p>No rides yet. Request a ride to get started!</p>
            ) : (
              <div>
                {rides.map((ride) => (
                  <div key={ride.id} style={{ border: '1px solid #eee', padding: '15px', marginBottom: '10px', borderRadius: '5px' }}>
                    <div><strong>Status:</strong> {ride.status}</div>
                    <div><strong>Fare:</strong> ${ride.fare_estimate}</div>
                    <div><strong>Distance:</strong> {ride.distance_km} km</div>
                    <div><strong>Duration:</strong> {ride.duration_min} min</div>
                    <div><strong>Created:</strong> {new Date(ride.created_at).toLocaleString()}</div>
                    {ride.captain_id && <div><strong>Captain ID:</strong> {ride.captain_id}</div>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;

