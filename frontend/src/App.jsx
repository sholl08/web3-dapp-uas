import WalletConnect from "./components/WalletConnect";
import BalanceDisplay from "./components/BalanceDisplay";
import TransactionList from "./components/TransactionList";
import "./App.css";

function App() {
  return (
    <div>
      <h2>Web3 Donation App</h2>

      <WalletConnect />
      <BalanceDisplay />
      <TransactionList />
    </div>
  );
}

export default App;
