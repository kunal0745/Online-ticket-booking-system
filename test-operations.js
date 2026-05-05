// Test script to verify cancel and confirm operations
import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:5000/api';

async function testOperations() {
  console.log('🧪 Testing booking operations...\n');

  try {
    // 1. Get all bookings
    console.log('1️⃣ Getting all bookings...');
    const response = await fetch(`${BASE_URL}/bookings`);
    const bookings = await response.json();
    console.log(`Found ${bookings.length} bookings`);
    
    // Find the test pending booking
    const pendingBooking = bookings.find(b => b._id === 'test-pending-123');
    if (!pendingBooking) {
      console.log('❌ Test pending booking not found');
      return;
    }
    
    console.log(`✅ Found test booking: ${pendingBooking.customerInfo.name} - Status: ${pendingBooking.status}\n`);

    // 2. Test confirm operation
    console.log('2️⃣ Testing confirm operation...');
    const confirmResponse = await fetch(`${BASE_URL}/bookings/test-pending-123/confirm`, {
      method: 'PATCH'
    });
    const confirmResult = await confirmResponse.json();
    console.log('Confirm result:', confirmResult.message);
    console.log('New status:', confirmResult.booking.status);

    // 3. Test cancel operation
    console.log('\n3️⃣ Testing cancel operation...');
    const cancelResponse = await fetch(`${BASE_URL}/bookings/test-pending-123/cancel`, {
      method: 'PATCH'
    });
    const cancelResult = await cancelResponse.json();
    console.log('Cancel result:', cancelResult.message);
    console.log('New status:', cancelResult.booking.status);

    // 4. Verify final state
    console.log('\n4️⃣ Verifying final state...');
    const finalResponse = await fetch(`${BASE_URL}/bookings`);
    const finalBookings = await finalResponse.json();
    const finalBooking = finalBookings.find(b => b._id === 'test-pending-123');
    console.log('Final status:', finalBooking.status);

    console.log('\n✅ All tests completed successfully!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testOperations(); 