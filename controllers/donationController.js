import supabase from '../config/supabaseClient.js';
import { recordDonationOnBlockchain } from '../services/blockchainService.js';
import { processPayment } from '../services/paymentService.js';

export const createDonation = async (req, res) => {
  const { user_id, report_id, amount, currency, payment_method, purpose } = req.body;

  if (!user_id || !amount || !payment_method) {
    return res.status(400).json({ message: "Incomplete donation details" });
  }

  try {
    // 1️⃣ Process Payment
    const paymentResult = await processPayment(payment_method, amount);

    if (!paymentResult.success) {
      return res.status(400).json({ message: "Payment failed" });
    }

    // 2️⃣ Record Donation on Blockchain
    const txHash = await recordDonationOnBlockchain({ user_id, report_id, amount, currency, payment_method, purpose });

    // 3️⃣ Save to Supabase
    const { data, error } = await supabase
      .from('donations')
      .insert([{
        user_id,
        report_id,
        amount,
        currency,
        payment_method,
        purpose,
        transaction_hash: txHash,
        status: 'Success'
      }]);

    if (error) throw error;

    res.status(200).json({ message: "Donation successful", donation: data[0] });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};
