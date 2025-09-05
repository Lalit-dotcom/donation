export const processPayment = async (method, amount) => {
  // Simulate different payment methods
  switch(method) {
    case 'UPI':
      return { success: true, txId: `UPI-${Date.now()}` };
    case 'GPay':
      return { success: true, txId: `GPay-${Date.now()}` };
    case 'Crypto':
      return { success: true, txId: `CRYPTO-${Date.now()}` };
    default:
      return { success: false };
  }
};
