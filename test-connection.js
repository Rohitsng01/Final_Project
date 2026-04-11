require('dotenv').config();
const connectDB = require('./config/db');
const { User, Restaurant, FoodItem, Order } = require('./models');

/**
 * Database Connection Test Script
 * 
 * Verifies that your MongoDB connection is working and shows database stats.
 * Run this to test before running the seed script.
 * 
 * Usage: node test-connection.js
 */

async function testConnection() {
  try {
    console.log('🔍 Testing MongoDB Connection...\n');

    // Connect to database
    await connectDB();

    console.log('✓ Connection Successful!\n');

    // Get collection stats
    console.log('📊 Collection Statistics:');

    const userCount = await User.countDocuments();
    console.log(`  - Users: ${userCount}`);

    const restaurantCount = await Restaurant.countDocuments();
    console.log(`  - Restaurants: ${restaurantCount}`);

    const foodCount = await FoodItem.countDocuments();
    console.log(`  - Food Items: ${foodCount}`);

    const orderCount = await Order.countDocuments();
    console.log(`  - Orders: ${orderCount}\n`);

    // Show sample data if available
    if (userCount > 0) {
      console.log('👤 Sample User:');
      const user = await User.findOne().select('-password');
      console.log(`  - Name: ${user.name}`);
      console.log(`  - Email: ${user.email}`);
      console.log(`  - Role: ${user.role}\n`);
    }

    if (restaurantCount > 0) {
      console.log('🏪 Sample Restaurant:');
      const restaurant = await Restaurant.findOne();
      console.log(`  - Name: ${restaurant.name}`);
      console.log(`  - Rating: ${restaurant.rating}/5\n`);
    }

    console.log('✅ Database connection is working correctly!');
    console.log('\n💡 Next Steps:');
    console.log('   1. If collections are empty, run: npm run seed');
    console.log('   2. Ready to build your backend API!\n');

    process.exit(0);
  } catch (error) {
    console.error(
      '✗ Connection Failed:',
      error.message
    );
    console.error('\n🔧 Troubleshooting:');
    console.error('   1. Check if .env file exists and has MONGODB_URI');
    console.error('   2. Verify connection string is correct');
    console.error('   3. Check if your IP is whitelisted in MongoDB Atlas');
    console.error('   4. Ensure MongoDB Atlas cluster is running\n');
    process.exit(1);
  }
}

testConnection();
