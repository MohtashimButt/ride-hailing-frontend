import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { rideService } from '../services/rideService';

const CaptainDashboard = () => {
  const { user, token, logout } = useAuth();
  const [availableRides, setAvailableRides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadAvailableRides();
    // Refresh every 5 seconds
    const interval = setInterval(loadAvailableRides, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadAvailableRides = async () => {
    try {
      const response = await rideService.getAvailableRides(token);
      if (response.success) {
        setAvailableRides(response.data.rides || []);
      }
    } catch (err) {
      console.error('Failed to load available rides:', err);
    }
  };

  const handleAcceptRide = async (rideId) => {
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await rideService.acceptRide(token, rideId);
      if (response.success) {
        setSuccess(`Ride #${rideId} accepted successfully!`);
        loadAvailableRides();
      } else {
        setError(response.error || 'Failed to accept ride');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to accept ride');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Captain Dashboard</h1>
        <div>
          <span style={{ marginRight: '15px' }}>Welcome, {user?.firstName} {user?.lastName}</span>
          <button onClick={logout} style={{ padding: '8px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      </div>

      {error && <div style={{ color: 'red', marginBottom: '15px', padding: '10px', backgroundColor: '#fee', border: '1px solid #fcc' }}>{error}</div>}
      {success && <div style={{ color: 'green', marginBottom: '15px', padding: '10px', backgroundColor: '#efe', border: '1px solid #cfc' }}>{success}</div>}

      <h2>Available Rides</h2>
      <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '5px' }}>
        {availableRides.length === 0 ? (
          <p>No available rides at the moment. Please check back later.</p>
        ) : (
          <div>
            {availableRides.map((ride) => (
              <div key={ride.id} style={{ border: '1px solid #eee', padding: '15px', marginBottom: '15px', borderRadius: '5px', backgroundColor: '#f9f9f9' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
                  <div>
                    <div><strong>Ride ID:</strong> {ride.id}</div>
                    <div><strong>Customer:</strong> {ride.customerFirstName} {ride.customerLastName}</div>
                    <div><strong>Phone:</strong> {ride.customerPhone}</div>
                    <div><strong>Status:</strong> {ride.status}</div>
                  </div>
                  <div>
                    <div><strong>Fare Estimate:</strong> ${ride.fareEstimate}</div>
                    <div><strong>Distance:</strong> {ride.distanceKm} km</div>
                    <div><strong>Duration:</strong> {ride.durationMin} min</div>
                    <div><strong>Created:</strong> {ride.createdAt ? new Date(ride.createdAt).toLocaleString() : ''}</div>
                  </div>
                </div>
                <div style={{ marginTop: '10px' }}>
                  <strong>Source:</strong> [{ride.src?.lon}, {ride.src?.lat}]
                  <br />
                  <strong>Destination:</strong> [{ride.dest?.lon}, {ride.dest?.lat}]
                </div>
                <button
                  onClick={() => handleAcceptRide(ride.id)}
                  disabled={loading || ride.status !== 'requested'}
                  style={{
                    marginTop: '10px',
                    padding: '10px 20px',
                    backgroundColor: ride.status === 'requested' ? '#28a745' : '#6c757d',
                    color: 'white',
                    border: 'none',
                    cursor: ride.status === 'requested' ? 'pointer' : 'not-allowed',
                    borderRadius: '5px'
                  }}
                >
                  {loading ? 'Accepting...' : 'Accept Ride'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CaptainDashboard;

