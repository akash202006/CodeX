function splitEarnings(amount, commissionPercent) {
  const platformFee = Number(((amount * commissionPercent) / 100).toFixed(2));
  const workerEarning = Number((amount - platformFee).toFixed(2));
  return { platformFee, workerEarning };
}

module.exports = { splitEarnings };
