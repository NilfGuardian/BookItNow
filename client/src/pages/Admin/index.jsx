import React, { useState, useEffect } from 'react';
import { Button, Card, Modal, Alert, Spinner, Input } from '../../components/common/index';
import { adminAPI, serviceAPI, bookingAPI } from '../../services/api';
import { format } from 'date-fns';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await adminAPI.getAdminStats();
      setStats(response.data.stats);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Admin Panel</h1>

      {/* Stats Grid */}
      {stats && (
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Bookings" value={stats.totalBookings} />
          <StatCard label="Confirmed" value={stats.confirmedBookings} color="green" />
          <StatCard label="Cancelled" value={stats.cancelledBookings} color="red" />
          <StatCard label="Today" value={stats.todayBookings} color="blue" />
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b">
        <button
          onClick={() => setActiveTab('bookings')}
          className={`px-4 py-2 font-semibold border-b-2 transition-all ${
            activeTab === 'bookings'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-800'
          }`}
        >
          All Bookings
        </button>
        <button
          onClick={() => setActiveTab('services')}
          className={`px-4 py-2 font-semibold border-b-2 transition-all ${
            activeTab === 'services'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-800'
          }`}
        >
          Manage Services
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'bookings' && <BookingViewer />}
      {activeTab === 'services' && <ServiceManager />}
    </div>
  );
};

const StatCard = ({ label, value, color = 'default' }) => {
  const colors = {
    default: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600',
  };

  return (
    <Card className={colors[color]}>
      <p className="text-gray-600 text-sm font-semibold">{label}</p>
      <p className="text-4xl font-bold">{value}</p>
    </Card>
  );
};

const BookingViewer = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ status: '', date: '' });
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, [filters]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.date) params.date = filters.date;

      const response = await adminAPI.getAllBookings(params);
      setBookings(response.data.bookings);
    } catch (err) {
      setError('Failed to load bookings');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    setCancellingId(bookingId);
    try {
      await adminAPI.adminCancelBooking(bookingId);
      setBookings(bookings.map((b) => (b._id === bookingId ? { ...b, status: 'cancelled' } : b)));
    } catch (err) {
      setError('Failed to cancel booking');
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div>
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}

      {/* Filters */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Statuses</option>
          <option value="confirmed">Confirmed</option>
          <option value="cancelled">Cancelled</option>
          <option value="completed">Completed</option>
        </select>

        <input
          type="date"
          value={filters.date}
          onChange={(e) => setFilters({ ...filters, date: e.target.value })}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {loading ? (
        <div className="text-center py-8">
          <Spinner />
        </div>
      ) : bookings.length === 0 ? (
        <Card>
          <p className="text-center text-gray-600 py-8">No bookings found</p>
        </Card>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Customer</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Service</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Date</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Time</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Status</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{booking.customerName}</td>
                  <td className="px-4 py-3">{booking.serviceId.name}</td>
                  <td className="px-4 py-3">{format(new Date(booking.date), 'MMM d')}</td>
                  <td className="px-4 py-3">{booking.startTime}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-sm font-semibold ${
                        booking.status === 'confirmed'
                          ? 'bg-green-100 text-green-700'
                          : booking.status === 'cancelled'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {booking.status === 'confirmed' && (
                      <Button
                        variant="danger"
                        onClick={() => handleCancel(booking._id)}
                        disabled={cancellingId === booking._id}
                        className="text-sm px-3 py-1"
                      >
                        {cancellingId === booking._id ? '...' : 'Cancel'}
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const ServiceManager = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    duration: '',
    price: '',
    category: 'yoga',
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await serviceAPI.getAllServices({ limit: 100 });
      setServices(response.data.services);
    } catch (err) {
      setError('Failed to load services');
    } finally {
      setLoading(false);
    }
  };

  const handleAddClick = () => {
    setEditingId(null);
    setFormData({ name: '', description: '', duration: '', price: '', category: 'yoga' });
    setShowModal(true);
  };

  const handleEditClick = (service) => {
    setEditingId(service._id);
    setFormData({
      name: service.name,
      description: service.description,
      duration: service.duration.toString(),
      price: service.price.toString(),
      category: service.category,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to deactivate this service?')) {
      try {
        await serviceAPI.deleteService(id);
        setServices(services.filter((s) => s._id !== id));
      } catch (err) {
        setError('Failed to delete service');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await serviceAPI.updateService(editingId, formData);
        setServices(
          services.map((s) => (s._id === editingId ? { ...s, ...formData } : s))
        );
      } else {
        const response = await serviceAPI.createService(formData);
        setServices([...services, response.data.service]);
      }
      setShowModal(false);
    } catch (err) {
      setError('Failed to save service');
    }
  };

  return (
    <div>
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}

      <Button onClick={handleAddClick} className="mb-6">
        + Add New Service
      </Button>

      {loading ? (
        <div className="text-center py-8">
          <Spinner />
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {services.filter((s) => s.isActive).map((service) => (
            <Card key={service._id}>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{service.name}</h3>
              <p className="text-gray-600 text-sm mb-3">{service.description}</p>
              <div className="grid grid-cols-3 gap-2 mb-4 text-sm text-gray-700">
                <div>
                  <p className="text-gray-500 text-xs">Duration</p>
                  <p className="font-semibold">{service.duration} min</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Price</p>
                  <p className="font-semibold">${service.price}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Category</p>
                  <p className="font-semibold">{service.category}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => handleEditClick(service)}
                  className="flex-1 bg-blue-500 text-white hover:bg-blue-600"
                >
                  Edit
                </Button>
                <Button
                  onClick={() => handleDelete(service._id)}
                  variant="danger"
                  className="flex-1"
                >
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Service Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingId ? 'Edit Service' : 'Add New Service'}
        className="max-w-md"
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            label="Service Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <Input
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
          <Input
            label="Duration (minutes)"
            type="number"
            value={formData.duration}
            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
            required
          />
          <Input
            label="Price"
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option>yoga</option>
              <option>meditation</option>
              <option>stretching</option>
              <option>wellness</option>
            </select>
          </div>
          <Button type="submit" className="w-full bg-blue-500 text-white hover:bg-blue-600">
            {editingId ? 'Update Service' : 'Create Service'}
          </Button>
        </form>
      </Modal>
    </div>
  );
};
