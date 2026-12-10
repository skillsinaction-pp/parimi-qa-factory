// Demo voucher app - lesson 9.5
// price(amount, member): BR-MEMBER-10 - members get ten percent off.
function price(amount, member) {
  var finalPrice = member ? (amount * 9) / 10 : amount;
  return { amount: amount, member: member, finalPrice: finalPrice };
}
module.exports = { price };
