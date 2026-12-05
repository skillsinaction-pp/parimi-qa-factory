// BR-CANCEL-24: a booking cannot be cancelled less than 24 hours before the visit.
const { cancel } = require('../app/booking.js');
const result = cancel(12); // 12 hours before the visit
if (result.cancelled) {
  console.error('BR-CANCEL-24 FAILED: cancel allowed 12h before visit (expected refusal)');
  process.exit(1);
}
console.log('BR-CANCEL-24 PASS: cancel refused inside 24 hours');
