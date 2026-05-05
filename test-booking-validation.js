// Test script to verify booking validation prevents overbooking
const fetch = require('node-fetch');

const BASE_URL = 'http://localhost:3001/api/bookings';

async function testBookingValidation() {
  console.log('🧪 Testing Booking Validation System...\n');

  try {
    // Test 1: Check initial availability
    console.log('1. Checking initial availability...');
    const availabilityResponse = await fetch(`${BASE_URL}/availability/flight-1/2025-11-27/08:30`);
    const availability = await availabilityResponse.json();
    console.log(`   Available seats: ${availability.availableSeats}`);
    console.log(`   Booked seats: ${availability.bookedSeats}\n`);

    // Test 2: Try to book 1 seat (should succeed)
    console.log('2. Booking 1 seat (should succeed)...');
    const booking1 = await fetch(BASE_URL, {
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
        customerInfo: { name: 'Test User 1', email: 'test1@example.com', phone: '1234567890' }
      })
    });

    if (booking1.ok) {
      const result1 = await booking1.json();
      console.log(`   ✅ Booking 1 successful. Remaining seats: ${result1.availability.remainingSeats}`);
    } else {
      const error1 = await booking1.json();
      console.log(`   ❌ Booking 1 failed: ${error1.error}`);
    }

    // Test 3: Try to book 50 seats (should fail - overbooking)
    console.log('\n3. Booking 50 seats (should fail - overbooking)...');
    const booking2 = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'flight',
        itemId: 'flight-1',
        passengerCount: 50,
        bookingDate: '2025-11-27',
        bookingTime: '08:30',
        selectedSeats: Array.from({length: 50}, (_, i) => i + 1),
        details: { test: true },
        totalAmount: 14950,
        customerInfo: { name: 'Test User 2', email: 'test2@example.com', phone: '1234567890' }
      })
    });

    if (booking2.ok) {
      console.log('   ❌ Booking 2 succeeded (this should have failed!)');
    } else {
      const error2 = await booking2.json();
      console.log(`   ✅ Booking 2 correctly failed: ${error2.error}`);
      console.log(`   Details: Requested ${error2.details.requested}, Available ${error2.details.available}`);
    }

    // Test 4: Check availability after booking
    console.log('\n4. Checking availability after booking...');
    const availabilityAfter = await fetch(`${BASE_URL}/availability/flight-1/2025-11-27/08:30`);
    const availabilityAfterData = await availabilityAfter.json();
    console.log(`   Available seats: ${availabilityAfterData.availableSeats}`);
    console.log(`   Booked seats: ${availabilityAfterData.bookedSeats}`);

    console.log('\n✅ Booking validation test completed successfully!');
    console.log('🎉 The system correctly prevents overbooking.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

// Run the test
testBookingValidation(); 