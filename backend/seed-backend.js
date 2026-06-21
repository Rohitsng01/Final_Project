/**
 * Backend Seed Script
 * Creates admin user and restaurants
 */

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Restaurant = require('./models/Restaurant');
const FoodItem = require('./models/FoodItem');

const connectDB = require('./config/db');

async function seedData() {
  try {
    await connectDB();
    console.log('\n📊 Starting backend database seeding...\n');

    // Clear existing data
    console.log('🗑️  Clearing collections...');
    await User.deleteMany({});
    await Restaurant.deleteMany({});
    await FoodItem.deleteMany({});
    console.log('✓ Collections cleared\n');

    // Create Super Admin User
    console.log('👑 Creating super admin user...');
    const superAdmin = new User({
      name: 'Super Admin',
      email: 'superadmin@foodapp.com',
      password: 'Rohit@12345',
      role: 'super_admin',
      isSuperAdmin: true,
      phone: '9999999999',
      addresses: [{
        houseNo: 'HQ',
        landmark: 'Near City Center',
        area: 'Central District',
        city: 'Metropolis',
        state: 'State',
        pincode: '400001',
        fullAddress: 'Central HQ Building, Central District, Metropolis'
      }]
    });
    await superAdmin.save();
    console.log('✓ Super admin user created\n');

    // Create Admin User
    console.log('👤 Creating admin user...');
    const admin = new User({
      name: 'Admin User',
      email: 'admin@gmail.com',
      password: 'Rohit@12345',
      role: 'admin',
      phone: '9876543210',
      addresses: [{
        houseNo: '123',
        landmark: 'Near Tech Park',
        area: 'Tech City',
        city: 'Tech City',
        state: 'Tech State',
        pincode: '400001',
        fullAddress: '123 Admin Street, Tech City'
      }]
    });
    await admin.save();
    console.log('✓ Admin user created\n');


    // Create Restaurants
    console.log('🏪 Creating restaurants...');
    const restaurants = await Restaurant.insertMany([
      {
        name: 'Spice Kitchen',
        description: 'Authentic Indian cuisine with traditional recipes',
        location: 'Downtown Market, Main Street',
        image: 'https://via.placeholder.com/400x300?text=Spice+Kitchen',
        rating: 4.5
      },
      {
        name: 'Sweet Cravings',
        description: 'Delicious sweets, desserts, and ice cream',
        location: 'City Center, Second Avenue',
        image: 'https://via.placeholder.com/400x300?text=Sweet+Cravings',
        rating: 4.8
      }
    ]);
    console.log(`✓ ${restaurants.length} restaurants created\n`);

    // Create Food Items
    console.log('🍽️  Creating food items...');
    const foodItems = await FoodItem.insertMany([
      {
        name: 'Butter Chicken Tiffin',
        description: 'Tender chicken in creamy tomato-based gravy',
        price: 250,
        category: 'tiffin',
        image: 'https://via.placeholder.com/400x300?text=Butter+Chicken',
        restaurant: restaurants[0]._id,
        isAvailable: true
      },
      {
        name: 'Paneer Tikka Masala',
        description: 'Soft paneer in aromatic tikka spiced tomato gravy',
        price: 220,
        category: 'tiffin',
        image: 'https://via.placeholder.com/400x300?text=Paneer+Tikka',
        restaurant: restaurants[0]._id,
        isAvailable: true
      },
      {
        name: 'Biryani Special',
        description: 'Fragrant basmati rice with marinated meat',
        price: 300,
        category: 'tiffin',
        image: 'https://via.placeholder.com/400x300?text=Biryani',
        restaurant: restaurants[0]._id,
        isAvailable: true
      },
      {
        name: 'Gulab Jamun',
        description: 'Soft milk dumplings in sweet rose-flavored syrup',
        price: 120,
        category: 'sweets',
        image: 'https://via.placeholder.com/400x300?text=Gulab+Jamun',
        restaurant: restaurants[1]._id,
        isAvailable: true
      },
      {
        name: 'Vanilla Ice Cream Sundae',
        description: 'Premium vanilla with chocolate sauce and nuts',
        price: 150,
        category: 'ice-cream',
        image: 'https://via.placeholder.com/400x300?text=Ice+Cream',
        restaurant: restaurants[1]._id,
        isAvailable: true
      },
      {
        name: 'Mango Ice Cream Cone',
        description: 'Refreshing mango-flavored ice cream in waffle cone',
        price: 100,
        category: 'ice-cream',
        image: 'https://via.placeholder.com/400x300?text=Mango+Cone',
        restaurant: restaurants[1]._id,
        isAvailable: true
      }
    ]);
    console.log(`✓ ${foodItems.length} food items created\n`);

    console.log('═'.repeat(50));
    console.log('✅ SEEDING COMPLETED SUCCESSFULLY');
    console.log('═'.repeat(50));
    console.log('\n📋 Summary:');
    console.log(`  ✓ 1 Super Admin User (superadmin@foodapp.com / Rohit@12345)`);
    console.log(`  ✓ 1 Admin User (admin@gmail.com / Rohit@12345)`);
    console.log(`  ✓ 2 Restaurants`);
    console.log(`  ✓ 6 Food Items\n`);

    await mongoose.connection.close();
    console.log('🔌 Database connection closed\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
}

seedData();
