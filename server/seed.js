import mongoose from 'mongoose';
import User from './models/User.js';
import Service from './models/Service.js';
import Availability from './models/Availability.js';
import { config } from './config/index.js';
import { generateTimeSlots } from './utils/dateUtils.js';
import { addDays, format } from 'date-fns';

const seedDatabase = async () => {
  try {
    await mongoose.connect(config.mongoUri);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Service.deleteMany({});
    await Availability.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const admin = new User({
      name: 'Admin User',
      email: 'admin@zenflow.com',
      password: 'Admin123', // Will be hashed
      role: 'admin',
    });
    await admin.save();
    console.log('👤 Admin user created:', admin.email);

    // Create test customer
    const customer = new User({
      name: 'John Doe',
      email: 'customer@example.com',
      password: 'Customer123',
      role: 'customer',
    });
    await customer.save();
    console.log('👤 Customer user created:', customer.email);

    // Create services
    const services = [
      {
        name: 'Deep Tissue Yoga',
        description: 'A powerful yoga class focusing on strength, flexibility, and deep muscle relaxation.',
        duration: 60,
        price: 25,
        category: 'yoga',
        image:
          'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=300&fit=crop',
      },
      {
        name: 'Morning Meditation',
        description: 'Start your day with a guided meditation session for mental clarity and peace.',
        duration: 30,
        price: 15,
        category: 'meditation',
        image:
          'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=300&fit=crop',
      },
      {
        name: 'Stretching & Flexibility',
        description: 'Gentle stretching exercises to improve flexibility and reduce muscle tension.',
        duration: 45,
        price: 20,
        category: 'stretching',
        image:
          'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=300&fit=crop',
      },
      {
        name: 'Vinyasa Flow',
        description: 'Dynamic yoga flow connecting breath with movement for full-body activation.',
        duration: 75,
        price: 30,
        category: 'yoga',
        image:
          'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=300&fit=crop',
      },
      {
        name: 'Evening Wellness',
        description: 'Relaxing wellness session combining yoga, meditation, and breathing techniques.',
        duration: 50,
        price: 22,
        category: 'wellness',
        image:
          'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=300&fit=crop',
      },
    ];

    const createdServices = await Service.insertMany(services);
    console.log(`✅ Created ${createdServices.length} services`);

    // Create availability slots for next 30 days
    const availabilityRecords = [];
    const today = new Date();

    for (let serviceIdx = 0; serviceIdx < createdServices.length; serviceIdx++) {
      const service = createdServices[serviceIdx];

      for (let day = 1; day <= 30; day++) {
        const date = addDays(today, day);
        const dayOfWeek = date.getDay();

        // Skip Sundays
        if (dayOfWeek === 0) continue;

        const dateStr = format(date, 'yyyy-MM-dd');
        const slots = generateTimeSlots(service.duration, dayOfWeek);

        availabilityRecords.push({
          providerId: admin._id,
          serviceId: service._id,
          date: dateStr,
          slots,
        });
      }
    }

    await Availability.insertMany(availabilityRecords);
    console.log(`✅ Created ${availabilityRecords.length} availability records`);

    console.log('\n✨ Database seeding completed successfully!');
    console.log('\n📝 Test Credentials:');
    console.log('   Admin:    admin@zenflow.com / Admin123');
    console.log('   Customer: customer@example.com / Customer123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
