require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('../config/db');

// Import models
const User = require('../models/User');
const Restaurant = require('../models/Restaurant');
const FoodItem = require('../models/FoodItem');
const Order = require('../models/Order');

/**
 * Seed Database Script
 * 
 * This script populates the MongoDB database with initial data:
 * - 1 Admin User
 * - 2 Restaurants
 * - 6 Food Items
 * 
 * Usage: node seed/seed.js
 * 
 * NOTE: This script clears existing data before seeding.
 * Remove the clearCollections() call if you want to preserve existing data.
 */

async function clearCollections() {
  try {
    console.log('🗑️  Clearing existing data...');
    
    // Delete all documents from collections
    await User.deleteMany({});
    await Restaurant.deleteMany({});
    await FoodItem.deleteMany({});
    await Order.deleteMany({});
    
    console.log('✓ Collections cleared');
  } catch (error) {
    console.error('✗ Error clearing collections:', error.message);
    throw error;
  }
}

async function seedData() {
  try {
    // Connect to database
    await connectDB();
    console.log('\n📊 Starting database seeding...\n');

    // Clear existing data
    await clearCollections();

    // =======================
    // 1. CREATE ADMIN USER
    // =======================
    console.log('👤 Creating admin user...');
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@gmail.com',
      password: 'Rohit@12345', // Will be hashed automatically by pre-save hook
      role: 'admin',
      phone: '9876543210',
      address: '123 Admin Street, Tech City',
    });
    await adminUser.save();
    console.log('✓ Admin user created');
    console.log(`  Email: ${adminUser.email}`);
    console.log(`  Role: ${adminUser.role}\n`);

    // =======================
    // 2. CREATE RESTAURANTS
    // =======================
    console.log('🏪 Creating restaurants...');
    const restaurants = await Restaurant.insertMany([
      {
        name: 'Spice Kitchen',
        description:
          'Authentic Indian cuisine with traditional recipes passed down through generations. Serving delicious curries, breads, and rice dishes.',
        location: 'Downtown Market, Main Street',
        image:
          'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
        rating: 4.5,
      },
      {
        name: 'Sweet Cravings',
        description:
          'Your one-stop destination for delicious sweets, desserts, and ice cream. Made with premium ingredients and traditional recipes.',
        location: 'City Center, Second Avenue',
        image:
          'https://images.unsplash.com/photo-1585518419759-8a4b1c9e6c9e?w=400',
        rating: 4.8,
      },
    ]);
    console.log(`✓ ${restaurants.length} restaurants created\n`);

    // =======================
    // 3. CREATE FOOD ITEMS
    // =======================
    console.log('🍽️  Creating food items...');
    const foodItems = await FoodItem.insertMany([
      // Restaurant 1: Spice Kitchen - Tiffin items
      {
        name: 'Butter Chicken Tiffin',
        description:
          'Tender chicken cooked in creamy tomato-based gravy with butter and spices. Served with rice and roti.',
        price: 250,
        category: 'tiffin',
        image:
          'https://images.unsplash.com/photo-1603894542957-c63f15810e3d?w=400',
        restaurant: restaurants[0]._id,
        isAvailable: true,
      },
      {
        name: 'Paneer Tikka Masala',
        description:
          'Soft paneer cubes in aromatic tikka spiced tomato gravy. Perfectly balanced flavors with cream and kasuri methi.',
        price: 220,
        category: 'tiffin',
        image:
          'https://images.unsplash.com/photo-1565537592335-14375872444d?w=400',
        restaurant: restaurants[0]._id,
        isAvailable: true,
      },
      {
        name: 'Biryani Special',
        description:
          'Fragrant basmati rice cooked with marinated meat and aromatic spices in traditional dum style.',
        price: 300,
        category: 'tiffin',
        image:
          'https://images.unsplash.com/photo-1593833692239-7d6e26b26b34?w=400',
        restaurant: restaurants[0]._id,
        isAvailable: true,
      },
      // Restaurant 2: Sweet Cravings - Sweets and Ice Cream
      {
        name: 'Gulab Jamun',
        description:
          'Soft, spongy milk solid dumplings soaked in sweet rose-flavored sugar syrup. A classic Indian dessert.',
        price: 120,
        category: 'sweets',
        image:
          'https://images.unsplash.com/photo-1585518419759-8a4b1c9e6c9e?w=400',
        restaurant: restaurants[1]._id,
        isAvailable: true,
      },
      {
        name: 'Vanilla Ice Cream Sundae',
        description:
          'Premium vanilla ice cream topped with chocolate sauce, nuts, and a cherry. Perfect for any occasion.',
        price: 150,
        category: 'ice-cream',
        image:
          'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
        restaurant: restaurants[1]._id,
        isAvailable: true,
      },
      {
        name: 'Mango Ice Cream Cone',
        description:
          'Refreshing mango-flavored ice cream in a crispy waffle cone. A summer favorite!',
        price: 100,
        category: 'ice-cream',
        image:
          'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
        restaurant: restaurants[1]._id,
        isAvailable: true,
      },
    ]);
    console.log(`✓ ${foodItems.length} food items created\n`);

    // =======================
    // SEED SUMMARY
    // =======================
    console.log('=' .repeat(50));
    console.log('✅ DATABASE SEEDING COMPLETED SUCCESSFULLY');
    console.log('=' .repeat(50));
    console.log('\n📋 Summary:');
    console.log(`  ✓ 1 Admin User created`);
    console.log(`    - Email: admin@gmail.com`);
    console.log(`    - Password: Rohit@12345`);
    console.log(`  ✓ 2 Restaurants created`);
    console.log(`    - ${restaurants[0].name}`);
    console.log(`    - ${restaurants[1].name}`);
    console.log(`  ✓ 6 Food Items created`);
    foodItems.forEach((item, index) => {
      console.log(`    ${index + 1}. ${item.name} (₹${item.price})`);
    });
    console.log('\n💾 Database is ready for use!\n');

    // Close database connection
    await mongoose.connection.close();
    console.log('🔌 Database connection closed\n');
    process.exit(0);
  } catch (error) {
    console.error('\n✗ Seeding failed:', error.message);
    console.error(error);
    
    // Close connection and exit with error
    await mongoose.connection.close();
    process.exit(1);
  }
}

// Run seeding script
seedData();
