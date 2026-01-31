import { ethers } from "ethers";
import { useState } from "react";

function WalletConnect() {
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");

  const connectWallet = async () => {
    if (!window.ethereum) {
      setError("MetaMask belum terpasang");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);

      const signer = await provider.getSigner();
      const walletAddress = await signer.getAddress();

      setAddress(walletAddress);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Gagal menghubungkan ke wallet");
    }
  };

  return (
    <div>
      <button onClick={connectWallet}>Connect MetaMask</button>

      {address && <p>Connected: {address}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default WalletConnect;
