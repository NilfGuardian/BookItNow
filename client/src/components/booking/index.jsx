import React, { useState } from 'react';
import { format, addDays, startOfToday, getDay } from 'date-fns';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export const Calendar = ({ onDateSelect, availableDates = [] }) => {
  const [currentDate, setCurrentDate] = useState(startOfToday());

  const days = [];
  for (let i = 0; i < 7; i++) {
    const date = addDays(currentDate, i);
    days.push(date);
  }

  const handleDateClick = (date) => {
    // Don't allow Sundays
    if (getDay(date) === 0) return;
    onDateSelect(format(date, 'yyyy-MM-dd'));
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-gray-800">Select Date</h3>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentDate(addDays(currentDate, -7))}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={() => setCurrentDate(addDays(currentDate, 7))}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center font-semibold text-gray-600 text-sm py-2">
            {day}
          </div>
        ))}

        {days.map((date, idx) => {
          const dateStr = format(date, 'yyyy-MM-dd');
          const dayOfWeek = getDay(date);
          const isAvailable = availableDates.includes(dateStr);
          const isSunday = dayOfWeek === 0;

          return (
            <button
              key={idx}
              onClick={() => handleDateClick(date)}
              disabled={isSunday || !isAvailable}
              className={`p-3 rounded-lg font-semibold transition-all ${
                isSunday || !isAvailable
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-50 text-blue-700 hover:bg-blue-500 hover:text-white border-2 border-blue-200'
              }`}
            >
              <div className="text-xs">{format(date, 'EEE')}</div>
              <div className="text-lg">{format(date, 'd')}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const TimeSlotPicker = ({ slots = [], onSlotSelect, loading = false }) => {
  if (loading) {
    return <div className="text-center py-6 text-gray-600">Loading available times...</div>;
  }

  if (slots.length === 0) {
    return <div className="text-center py-6 text-gray-600">No available slots for this date</div>;
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Select Time</h3>
      <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
        {slots.map((slot, idx) => {
          const startHour = parseInt(slot.startTime.split(':')[0]);
          const startMin = parseInt(slot.startTime.split(':')[1]);
          const period = startHour >= 12 ? 'PM' : 'AM';
          const displayHour = startHour > 12 ? startHour - 12 : startHour === 0 ? 12 : startHour;
          const timeDisplay = `${displayHour}:${String(startMin).padStart(2, '0')} ${period}`;

          return (
            <button
              key={idx}
              onClick={() => onSlotSelect(slot)}
              className="p-3 rounded-lg border-2 border-blue-200 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all font-medium text-sm"
            >
              {timeDisplay}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const BookingForm = ({ onSubmit, loading = false, serviceName = '' }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    specialRequests: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate
    const newErrors = {};
    if (!formData.customerName.trim()) newErrors.customerName = 'Name is required';
    if (!formData.customerEmail.trim()) newErrors.customerEmail = 'Email is required';
    if (!/\S+@\S+\.\S+/.test(formData.customerEmail))
      newErrors.customerEmail = 'Email is invalid';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 space-y-4">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Complete Your Booking</h3>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Service: <span className="text-blue-600 font-semibold">{serviceName}</span>
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="customerName"
          value={formData.customerName}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.customerName ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="John Doe"
        />
        {errors.customerName && <p className="text-red-500 text-sm mt-1">{errors.customerName}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          name="customerEmail"
          value={formData.customerEmail}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.customerEmail ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="john@example.com"
        />
        {errors.customerEmail && (
          <p className="text-red-500 text-sm mt-1">{errors.customerEmail}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Phone <span className="text-gray-500 text-xs">(Optional)</span>
        </label>
        <input
          type="tel"
          name="customerPhone"
          value={formData.customerPhone}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="+1 (555) 123-4567"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Special Requests <span className="text-gray-500 text-xs">(Optional)</span>
        </label>
        <textarea
          name="specialRequests"
          value={formData.specialRequests}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="3"
          placeholder="Any special requests or accommodations?"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-blue-300 font-semibold transition-all"
      >
        {loading ? 'Confirming...' : 'Confirm Booking'}
      </button>
    </form>
  );
};
