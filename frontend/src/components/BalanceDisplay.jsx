import { ethers } from "ethers";
import { useEffect, useState } from "react";
import abi from "../assets/DonationContractABI.json";

const CONTRACT_ADDRESS = "0x0EF495511bd9E5772Dd267513e6568d6cEaD55a2";

function BalanceDisplay() {
  const [total, setTotal] = useState(null);
  const [donorCount, setDonorCount] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        if (!window.ethereum) {
          setError("MetaMask tidak terdeteksi");
          return;
        }

        const provider = new ethers.BrowserProvider(window.ethereum);
        const contract = new ethers.Contract(
          CONTRACT_ADDRESS,
          abi,
          provider
        );

        const totalDonations = await contract.totalDonations();
        const count = await contract.getDonorCount();

        setTotal(ethers.formatEther(totalDonations));
        setDonorCount(Number(count));
      } catch (err) {
        console.error(err);
        setError("Gagal membaca data smart contract");
      }
    };

    loadData();
  }, []);

  if (total === null || donorCount === null) {
    return <p>Memuat data blockchain...</p>;
  }

  return (
    <div>
      <h3>Statistik Donasi</h3>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <p>Total Donasi: {total} ETH</p>
      <p>Jumlah Donor: {donorCount}</p>

      {donorCount === 0 && (
        <p style={{ fontStyle: "italic", color: "#64748b" }}>
          Belum ada donasi yang masuk
        </p>
      )}
    </div>
  );
}

export default BalanceDisplay;
