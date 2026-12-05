// Demo booking app - lesson 7.2
// cancel(hoursBeforeVisit): cancel a booking.
// DEFECT (by design): the app allows cancellation at any time,
// even inside 24 hours before the visit.
function cancel(hoursBeforeVisit) {
  return { cancelled: true, hoursBeforeVisit };
}
module.exports = { cancel };
