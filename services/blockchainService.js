import { ethers } from 'ethers';
import dotenv from 'dotenv';

dotenv.config();

const provider = new ethers.JsonRpcProvider(process.env.ETH_PROVIDER);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

export const recordDonationOnBlockchain = async (donationDetails) => {
  try {
    const tx = await wallet.sendTransaction({
      to: wallet.address, // self transaction to log the donation
      value: 0, // just logging, no actual transfer
      data: ethers.toUtf8Bytes(JSON.stringify(donationDetails)),
    });
    await tx.wait();
    return tx.hash;
  } catch (err) {
    console.error("Blockchain Error:", err);
    throw new Error("Failed to record donation on blockchain");
  }
};
