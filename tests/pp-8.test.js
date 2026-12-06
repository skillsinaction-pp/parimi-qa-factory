// BR-CANCEL-OK: cancelling a booking 48 hours before the visit must succeed.
const { cancel } = require('../app/booking.js');
const result = cancel(48);
if (result.cancelled !== true || result.hoursBeforeVisit !== 48) {
  console.error('BR-CANCEL-OK FAILED: expected cancelled to be true and hoursBeforeVisit to be 48');
  process.exit(1);
}
console.log('BR-CANCEL-OK PASS: cancel succeeded 48 hours before the visit');
