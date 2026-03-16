import React from 'react';
import { Link } from 'react-router-dom';
import { Card, Button } from '../../components/common/index';
import { FaFire, FaHeart, FaCalendar } from 'react-icons/fa';
import { serviceAPI } from '../../services/api';

export const Home = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-400 to-blue-600 text-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Welcome to BookItNow</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Book your perfect yoga and wellness experience at ZenFlow Studio
          </p>
          <Link to="/services">
            <Button className="px-8 py-3 text-lg bg-white text-blue-600 hover:bg-gray-100">
              View Schedule & Book →
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Why Choose Us?</h2>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center">
            <FaFire className="text-4xl text-blue-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2 text-gray-800">Expert Classes</h3>
            <p className="text-gray-600">
              Professional instructors leading transformative yoga and wellness sessions.
            </p>
          </Card>

          <Card className="text-center">
            <FaHeart className="text-4xl text-blue-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2 text-gray-800">Mindful Living</h3>
            <p className="text-gray-600">
              Discover inner peace through meditation, stretching, and wellness practices.
            </p>
          </Card>

          <Card className="text-center">
            <FaCalendar className="text-4xl text-blue-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2 text-gray-800">Easy Booking</h3>
            <p className="text-gray-600">
              Simple, quick booking process. Check availability and reserve your spot instantly.
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-800">Ready to Transform Your Wellness?</h2>
          <Link to="/services">
            <Button className="px-8 py-4 text-lg bg-blue-500 text-white hover:bg-blue-600">
              Browse Classes Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export const ServicesList = () => {
  const [services, setServices] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [category, setCategory] = React.useState('');

  React.useEffect(() => {
    const fetchServices = async () => {
      try {
        const params = category ? { category } : {};
        const response = await serviceAPI.getAllServices(params);
        setServices(response.data.services);
      } catch (error) {
        console.error('Failed to fetch services:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [category]);

  const categories = ['yoga', 'meditation', 'stretching', 'wellness'];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Our Services</h1>

      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap gap-3">
        <Button
          variant={!category ? 'primary' : 'secondary'}
          onClick={() => setCategory('')}
        >
          All Classes
        </Button>
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={category === cat ? 'primary' : 'secondary'}
            onClick={() => setCategory(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </Button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-600">Loading services...</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service._id} service={service} />
          ))}
        </div>
      )}
    </div>
  );
};

const ServiceCard = ({ service }) => {
  return (
    <Card>
      <img
        src={service.image}
        alt={service.name}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <div className="mb-4">
        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-2">
          {service.category}
        </span>
        <h3 className="text-xl font-bold text-gray-800 mb-2">{service.name}</h3>
        <p className="text-gray-600 text-sm mb-3">{service.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-gray-700 font-semibold">${service.price}</span>
          <span className="text-gray-500 text-sm">{service.duration} min</span>
        </div>
      </div>
      <Link to={`/book/${service._id}`}>
        <Button className="w-full bg-blue-500 text-white hover:bg-blue-600">
          Book Now
        </Button>
      </Link>
    </Card>
  );
};

export const Confirmation = () => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12 text-center">
      <div className="bg-green-50 border-2 border-green-200 rounded-xl p-8 mb-6">
        <div className="text-6xl text-green-500 mb-4">✓</div>
        <h1 className="text-4xl font-bold text-green-700 mb-2">Booking Confirmed!</h1>
        <p className="text-green-600 text-lg">
          Your yoga class has been successfully booked.
        </p>
      </div>

      <Card>
        <p className="text-gray-600 mb-6">
          A confirmation email has been sent to your registered email address. Check your inbox
          for details about your class.
        </p>

        <div className="space-y-4">
          <Link to="/dashboard" className="block">
            <Button className="w-full bg-blue-500 text-white hover:bg-blue-600">
              View My Bookings
            </Button>
          </Link>

          <Link to="/services" className="block">
            <Button variant="secondary" className="w-full">
              Browse More Classes
            </Button>
          </Link>

          <Link to="/" className="block">
            <Button variant="secondary" className="w-full">
              Return Home
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};
