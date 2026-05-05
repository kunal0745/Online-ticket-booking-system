// Test script to verify confirm operation
import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:5000/api';

async function testConfirm() {
  console.log('🧪 Testing confirm operation...\n');

  try {
    // 1. First, let's create a new pending booking
    console.log('1️⃣ Creating a new pending booking...');
    const newBooking = {
      type: 'train',
      status: 'pending',
      details: {
        train: {
          company: 'Express Train',
          route: 'Mumbai to Delhi',
          departure: '10:00',
          arrival: '22:00',
          price: 1200
        }
      },
      totalAmount: 1200,
      customerInfo: {
        name: 'Confirm Test User',
        email: 'confirm@test.com',
        phone: '+919876543211'
      }
    };

    const createResponse = await fetch(`${BASE_URL}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newBooking)
    });
    const createdBooking = await createResponse.json();
    console.log('✅ Created booking with ID:', createdBooking._id);
    console.log('Initial status:', createdBooking.status);

    // 2. Test confirm operation
    console.log('\n2️⃣ Testing confirm operation...');
    const confirmResponse = await fetch(`${BASE_URL}/bookings/${createdBooking._id}/confirm`, {
      method: 'PATCH'
    });
    const confirmResult = await confirmResponse.json();
    console.log('Confirm result:', confirmResult.message);
    console.log('New status:', confirmResult.booking.status);

    // 3. Verify final state
    console.log('\n3️⃣ Verifying final state...');
    const finalResponse = await fetch(`${BASE_URL}/bookings`);
    const finalBookings = await finalResponse.json();
    const finalBooking = finalBookings.find(b => b._id === createdBooking._id);
    console.log('Final status:', finalBooking.status);

    console.log('\n✅ Confirm test completed successfully!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testConfirm(); 