// Quick test to verify booking works
const fetch = require('node-fetch');

async function quickTest() {
  console.log('🚀 Quick Booking Test...\n');

  try {
    // Test 1: Check if server is running
    console.log('1. Testing server connection...');
    const response = await fetch('http://localhost:5001/api/bookings');
    console.log('✅ Server is running!\n');

    // Test 2: Try to book 1 seat
    console.log('2. Testing booking 1 seat...');
    const bookingResponse = await fetch('http://localhost:5001/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'flight',
        itemId: 'flight-1',
        passengerCount: 1,
        bookingDate: '2025-11-27',
        bookingTime: '08:30',
        selectedSeats: [1],
        details: { test: true },
        totalAmount: 299,
        customerInfo: { name: 'Test User', email: 'test@example.com', phone: '1234567890' }
      })
    });

    if (bookingResponse.ok) {
      const result = await bookingResponse.json();
      console.log('✅ Booking successful!');
      console.log(`   Remaining seats: ${result.availability.remainingSeats}`);
    } else {
      const error = await bookingResponse.json();
      console.log('❌ Booking failed:', error.error);
    }

    console.log('\n🎉 Test completed!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

quickTest(); 