// BR-CANCEL-OK: cancelling 48 hours before the visit must succeed.
const { cancel } = require('../app/booking.js');
const result = cancel(48);
if (result?.cancelled !== true || result.hoursBeforeVisit !== 48) {
  console.error('BR-CANCEL-OK FAILED: expected a successful cancellation 48 hours before the visit');
  process.exit(1);
}
console.log('BR-CANCEL-OK PASS: cancellation succeeded 48 hours before the visit');
