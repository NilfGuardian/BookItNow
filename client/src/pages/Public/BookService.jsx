import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, TimeSlotPicker, BookingForm } from '../../components/booking/index';
import { Card, Alert, Spinner } from '../../components/common/index';
import { serviceAPI, bookingAPI } from '../../services/api';
import { addDays, format } from 'date-fns';

const BookServicePage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [error, setError] = useState('');
  const [availableDates, setAvailableDates] = useState([]);
  const [bookingLoading, setBookingLoading] = useState(false);

  // Fetch service details
  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await serviceAPI.getServiceById(serviceId);
        setService(response.data.service);
      } catch (err) {
        setError('Failed to load service details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [serviceId]);

  // Generate available dates (next 30 days, excluding Sundays)
  useEffect(() => {
    const dates = [];
    let currentDate = new Date();

    for (let i = 0; i < 30; i++) {
      currentDate = addDays(currentDate, 1);
      // Skip Sundays (day 0)
      if (currentDate.getDay() !== 0) {
        dates.push(format(currentDate, 'yyyy-MM-dd'));
      }
    }

    setAvailableDates(dates);
  }, []);

  // Fetch available slots when date is selected
  useEffect(() => {
    if (!selectedDate || !serviceId) return;

    const fetchSlots = async () => {
      setSlotsLoading(true);
      try {
        const response = await bookingAPI.getAvailableSlots({
          serviceId,
          date: selectedDate,
        });
        setSlots(response.data.slots);
        setSelectedSlot(null); // Reset selected slot
      } catch (err) {
        setError('Failed to load available slots');
        console.error(err);
        setSlots([]);
      } finally {
        setSlotsLoading(false);
      }
    };

    fetchSlots();
  }, [selectedDate, serviceId]);

  const handleBookingSubmit = async (formData) => {
    if (!selectedSlot || !selectedDate) {
      setError('Please select a date and time');
      return;
    }

    setBookingLoading(true);
    try {
      const bookingData = {
        serviceId,
        date: selectedDate,
        startTime: selectedSlot.startTime,
        customerName: formData.customerName,
        customerEmail: formData.customerEmail,
        customerPhone: formData.customerPhone,
        specialRequests: formData.specialRequests,
      };

      const response = await bookingAPI.createBooking(bookingData);
      navigate(`/confirmation/${response.data.booking._id}`);
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to create booking';
      setError(errorMsg);
      console.error(err);
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <Alert type="error" message="Service not found" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left Side - Service Details & Calendar */}
        <div className="space-y-6">
          {/* Service Card */}
          <Card>
            <img
              src={service.image}
              alt={service.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h1 className="text-3xl font-bold text-gray-800 mb-3">{service.name}</h1>
            <p className="text-gray-600 mb-4">{service.description}</p>

            <div className="grid grid-cols-3 gap-4 p-4 bg-blue-50 rounded-lg">
              <div>
                <p className="text-xs text-gray-500 uppercase">Duration</p>
                <p className="text-xl font-bold text-gray-800">{service.duration} min</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase">Price</p>
                <p className="text-xl font-bold text-gray-800">${service.price}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase">Category</p>
                <p className="text-xl font-bold text-blue-600 capitalize">{service.category}</p>
              </div>
            </div>
          </Card>

          {/* Calendar */}
          <Calendar onDateSelect={setSelectedDate} availableDates={availableDates} />
        </div>

        {/* Right Side - Time Slots & Booking Form */}
        <div className="space-y-6">
          {selectedDate && (
            <>
              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                <p className="text-blue-700">
                  <strong>Selected Date:</strong> {format(new Date(selectedDate), 'EEEE, MMMM d, yyyy')}
                </p>
              </div>

              <TimeSlotPicker
                slots={slots}
                onSlotSelect={setSelectedSlot}
                loading={slotsLoading}
              />

              {selectedSlot && (
                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
                  <p className="text-green-700">
                    <strong>Selected Time:</strong> {selectedSlot.startTime} - {selectedSlot.endTime}
                  </p>
                </div>
              )}
            </>
          )}

          {(!selectedDate || selectedSlot) && (
            <BookingForm
              onSubmit={handleBookingSubmit}
              loading={bookingLoading}
              serviceName={service.name}
            />
          )}

          {selectedDate && !selectedSlot && (
            <Card>
              <p className="text-center text-gray-600 py-6">
                Please select a time slot to continue
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookServicePage;
