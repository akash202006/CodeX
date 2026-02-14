const Razorpay = require('razorpay');
const Stripe = require('stripe');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'dummy',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy'
});

const stripe = Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy');

async function createRazorpayOrder(amount) {
  if (!process.env.RAZORPAY_KEY_ID) return { id: `mock_rzp_${Date.now()}`, amount };
  return razorpay.orders.create({ amount: Math.round(amount * 100), currency: 'INR' });
}

async function createStripeIntent(amount) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return { id: `mock_pi_${Date.now()}`, client_secret: 'mock_secret' };
  }
  return stripe.paymentIntents.create({ amount: Math.round(amount * 100), currency: 'inr' });
}

module.exports = { createRazorpayOrder, createStripeIntent };
