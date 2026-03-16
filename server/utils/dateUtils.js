// Helper function to add minutes to time string (HH:MM)
export const addMinutesToTime = (timeStr, minutes) => {
  const [hours, mins] = timeStr.split(':').map(Number);
  let totalMinutes = hours * 60 + mins + minutes;

  if (totalMinutes >= 24 * 60) {
    totalMinutes -= 24 * 60; // Handle day overflow
  }

  const newHours = Math.floor(totalMinutes / 60);
  const newMins = totalMinutes % 60;

  return `${String(newHours).padStart(2, '0')}:${String(newMins).padStart(2, '0')}`;
};

// Format time from HH:MM to readable format (e.g., 9:00 AM)
export const formatTime = (timeStr) => {
  const [hours, mins] = timeStr.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
  return `${displayHours}:${String(mins).padStart(2, '0')} ${period}`;
};

// Generate available time slots for a given date
export const generateTimeSlots = (serviceDuration, dayOfWeek) => {
  // Business hours: Weekdays 9-5, Saturday 10-2
  const slots = [];
  let startHour, endHour;

  if (dayOfWeek === 6) {
    // Saturday: 10 AM - 2 PM
    startHour = 10;
    endHour = 14;
  } else {
    // Weekdays: 9 AM - 5 PM
    startHour = 9;
    endHour = 17;
  }

  for (let hour = startHour; hour < endHour; hour++) {
    for (let min = 0; min < 60; min += 30) {
      const startTime = `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
      const endTime = addMinutesToTime(startTime, serviceDuration);

      // Check if slot fits within business hours
      const [endHourNum] = endTime.split(':').map(Number);
      if (endHourNum <= endHour) {
        slots.push({ startTime, endTime, isBooked: false, bookedBy: null, bookingId: null });
      }
    }
  }

  return slots;
};

// Check if a date is Sunday (no availability)
export const isSunday = (dateStr) => {
  const date = new Date(dateStr);
  return date.getDay() === 0;
};

// Get the day of week (0=Sunday, 6=Saturday)
export const getDayOfWeek = (dateStr) => {
  const date = new Date(dateStr);
  return date.getDay();
};
