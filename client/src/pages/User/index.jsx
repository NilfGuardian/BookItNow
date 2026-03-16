import React, { useState, useEffect } from 'react';
import { Button, Card, Modal, Alert, Spinner } from '../../components/common/index';
import { bookingAPI } from '../../services/api';
import { format } from 'date-fns';

export const Dashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState(null);
  const [cancelConfirmModal, setCancelConfirmModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await bookingAPI.getUserBookings();
      setBookings(response.data.bookings);
    } catch (err) {
      setError('Failed to load your bookings');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelClick = (booking) => {
    setSelectedBooking(booking);
    setCancelConfirmModal(true);
  };

  const handleCancelConfirm = async () => {
    if (!selectedBooking) return;

    setCancellingId(selectedBooking._id);
    try {
      await bookingAPI.cancelBooking(selectedBooking._id);
      setBookings(
        bookings.map((b) =>
          b._id === selectedBooking._id ? { ...b, status: 'cancelled' } : b
        )
      );
      setCancelConfirmModal(false);
      setSelectedBooking(null);
    } catch (err) {
      setError('Failed to cancel booking');
      console.error(err);
    } finally {
      setCancellingId(null);
    }
  };

  const upcomingBookings = bookings.filter(
    (b) => new Date(b.date) >= new Date() && b.status === 'confirmed'
  );
  const pastBookings = bookings.filter(
    (b) => new Date(b.date) < new Date() || b.status === 'cancelled'
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">My Bookings</h1>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}

      {/* Upcoming Bookings */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Upcoming Classes</h2>

        {upcomingBookings.length === 0 ? (
          <Card>
            <p className="text-gray-600 text-center py-8">
              No upcoming bookings. <a href="/services" className="text-blue-500 hover:underline">
                Browse classes
              </a>
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {upcomingBookings.map((booking) => (
              <BookingCard
                key={booking._id}
                booking={booking}
                onCancel={handleCancelClick}
                status="upcoming"
                cancelling={cancellingId === booking._id}
              />
            ))}
          </div>
        )}
      </section>

      {/* Past Bookings */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Past Classes & Cancelled</h2>

        {pastBookings.length === 0 ? (
          <Card>
            <p className="text-gray-600 text-center py-8">No past bookings yet.</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {pastBookings.map((booking) => (
              <BookingCard
                key={booking._id}
                booking={booking}
                status="past"
              />
            ))}
          </div>
        )}
      </section>

      {/* Cancel Confirmation Modal */}
      <Modal
        isOpen={cancelConfirmModal}
        onClose={() => setCancelConfirmModal(false)}
        title="Cancel Booking?"
      >
        {selectedBooking && (
          <div className="text-gray-700 mb-4">
            <p className="mb-2">
              Are you sure you want to cancel your booking for{' '}
              <strong>{selectedBooking.serviceId.name}</strong> on{' '}
              <strong>{format(new Date(selectedBooking.date), 'PPP')}</strong> at{' '}
              <strong>{selectedBooking.startTime}</strong>?
            </p>
            <p className="text-sm text-gray-500">This action cannot be undone.</p>
          </div>
        )}
        <div className="flex gap-3 mt-6">
          <Button
            variant="danger"
            onClick={handleCancelConfirm}
            disabled={cancellingId === selectedBooking?._id}
            className="flex-1"
          >
            {cancellingId === selectedBooking?._id ? 'Cancelling...' : 'Cancel Booking'}
          </Button>
          <Button
            variant="secondary"
            onClick={() => setCancelConfirmModal(false)}
            className="flex-1"
          >
            Keep Booking
          </Button>
        </div>
      </Modal>
    </div>
  );
};

const BookingCard = ({ booking, onCancel, status, cancelling }) => {
  const statusColors = {
    confirmed: 'text-green-600 bg-green-50',
    cancelled: 'text-red-600 bg-red-50',
    completed: 'text-gray-600 bg-gray-50',
  };

  return (
    <Card>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{booking.serviceId.name}</h3>
          <p className="text-gray-600">{booking.serviceId.description.substring(0, 100)}...</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColors[booking.status]}`}>
          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
        </span>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-4 text-gray-700">
        <div>
          <p className="text-sm text-gray-500">Date</p>
          <p className="font-semibold">{format(new Date(booking.date), 'PPP')}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Time</p>
          <p className="font-semibold">
            {booking.startTime} - {booking.endTime}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Duration</p>
          <p className="font-semibold">{booking.serviceId.duration} minutes</p>
        </div>
      </div>

      {booking.specialRequests && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>Special Requests:</strong> {booking.specialRequests}
          </p>
        </div>
      )}

      {status === 'upcoming' && booking.status === 'confirmed' && (
        <Button
          variant="danger"
          onClick={() => onCancel(booking)}
          disabled={cancelling}
          className="w-full"
        >
          {cancelling ? 'Cancelling...' : 'Cancel Booking'}
        </Button>
      )}
    </Card>
  );
};
