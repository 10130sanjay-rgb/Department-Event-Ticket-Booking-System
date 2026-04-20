import React, { useState, useEffect } from 'react';
import EventDetails from './components/EventDetails';
import BookingForm from './components/BookingForm';
import BookingSummary from './components/BookingSummary';
import BookingsDashboard from './components/BookingsDashboard';
import './App.css';

const API = 'http://localhost:5000/api';

function App() {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');
  const [bookingConfirmation, setBookingConfirmation] = useState(null);
  const [activeTab, setActiveTab] = useState('book'); // 'book' | 'dashboard'

  const fetchEvent = async () => {
    try {
      const res = await fetch(`${API}/event`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setEvent(data);
      setApiError('');
    } catch {
      setApiError('Could not load event data. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEvent(); }, []);

  const handleBookingSuccess = (confirmation) => {
    setBookingConfirmation(confirmation);
    fetchEvent();
  };

  const handleNewBooking = () => setBookingConfirmation(null);

  if (loading) return <div className="app-loading">Loading event details...</div>;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎟️ Department Event Ticket Booking</h1>

        {/* Tab navigation */}
        <div className="tab-nav">
          <button
            className={`tab-btn ${activeTab === 'book' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('book')}
          >
            Book Tickets
          </button>
          <button
            className={`tab-btn ${activeTab === 'dashboard' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            View Bookings
          </button>
        </div>
      </header>

      <main className="app-main">
        {apiError && <p className="api-error">{apiError}</p>}

        {activeTab === 'book' && event && (
          <>
            <EventDetails event={event} availableTickets={event.available_tickets} />
            {bookingConfirmation ? (
              <BookingSummary
                confirmation={bookingConfirmation}
                availableTickets={event.available_tickets}
                onNewBooking={handleNewBooking}
              />
            ) : (
              <BookingForm
                availableTickets={event.available_tickets}
                ticketPrice={event.ticket_price}
                onBookingSuccess={handleBookingSuccess}
              />
            )}
          </>
        )}

        {activeTab === 'dashboard' && <BookingsDashboard />}
      </main>

      <footer className="app-footer">
        <p>© 2026 {event?.department} | All rights reserved</p>
      </footer>
    </div>
  );
}

export default App;
