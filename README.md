# Web3 Donation DApp - UAS Pemrograman Web

Aplikasi donasi terdesentralisasi (DApp) berbasis blockchain Ethereum yang memungkinkan pengguna untuk melakukan donasi menggunakan MetaMask dan melihat statistik donasi secara real-time.

## 📋 Deskripsi Project

Project ini adalah aplikasi full-stack Web3 yang terdiri dari:
- **Smart Contract** (Solidity) - Contract donasi yang di-deploy ke blockchain Ethereum
- **Frontend** (React + Vite) - User interface untuk berinteraksi dengan smart contract
- **Backend** (Node.js + Express) - API server untuk data transaksi tambahan

## 🏗️ Struktur Project

```
web3-dapp-uas/
├── smart-contract/          # Smart contract Solidity
│   └── DonationContract.sol
├── frontend/                # Aplikasi React
│   ├── src/
│   │   ├── components/     # Komponen React
│   │   │   ├── WalletConnect.jsx
│   │   │   ├── BalanceDisplay.jsx
│   │   │   └── TransactionList.jsx
│   │   ├── assets/
│   │   │   └── DonationContractABI.json
│   │   ├── App.jsx
│   │   ├── App.css         # Styling responsif
│   │   └── main.jsx
│   └── package.json
└── backend/                 # API Backend
    ├── index.js
    └── package.json
```

## ⚙️ Teknologi yang Digunakan

### Smart Contract
- **Solidity** ^0.8.0
- **Ethereum Blockchain**
- Contract Address: `0x0EF495511bd9E5772Dd267513e6568d6cEaD55a2`

### Frontend
- **React** 19.2.0
- **Vite** 7.2.4 (Build tool)
- **Ethers.js** 6.16.0 (Web3 library)
- **CSS3** (Responsive design)

### Backend
- **Node.js**
- **Express** 5.2.1
- **CORS** 2.8.6

## 🚀 Cara Menjalankan Project

### Prerequisites
- Node.js dan npm terinstall
- MetaMask extension terinstall di browser
- Akun MetaMask dengan test ETH (untuk testnet)

### 1. Clone Repository
```bash
git clone <repository-url>
cd web3-dapp-uas
```

### 2. Setup Backend
```bash
cd backend
npm install
node index.js
```
Backend akan berjalan di `http://localhost:3000`

### 3. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend akan berjalan di `http://localhost:5173`

### 4. Konfigurasi MetaMask
- Pastikan MetaMask terhubung ke network yang sesuai dengan deployment contract
- Pastikan memiliki ETH untuk gas fee

## 📱 Fitur-Fitur

### 1. **Wallet Connection** (WalletConnect.jsx)
- Koneksi ke MetaMask wallet
- Menampilkan address wallet yang terhubung
- Error handling untuk MetaMask yang belum terinstall

### 2. **Balance Display** (BalanceDisplay.jsx)
- Menampilkan total donasi yang terkumpul (dalam ETH)
- Menampilkan jumlah donor yang telah berdonasi
- Real-time data dari smart contract
- Loading state saat fetch data

### 3. **Transaction List** (TransactionList.jsx)
- Menampilkan daftar transaksi donasi
- Format: `from address → to address : amount ETH`

### 4. **Responsive Design** (App.css)
- Desain sederhana dan clean
- Responsif untuk desktop, tablet, dan mobile
- Breakpoints:
  - Desktop: ≤1200px
  - Tablet: ≤768px
  - Mobile: ≤480px

## 💎 Smart Contract Details

### DonationContract.sol
```solidity
contract DonationContract {
    // Struktur data donor
    struct Donor {
        address addr;
        uint256 amount;
    }
    
    // State variables
    Donor[] public donors;
    uint256 public totalDonations;
    
    // Functions
    function donate() external payable
    function getDonorCount() public view returns (uint256)
}
```

### Fungsi Utama:
- `donate()` - Menerima donasi dalam ETH
- `getDonorCount()` - Mengembalikan jumlah donor
- `totalDonations` - Total donasi yang terkumpul
- `donors[]` - Array berisi data semua donor

### Event:
- `DonationReceived(address indexed donor, uint256 amount)` - Event yang emit saat ada donasi baru

## 🔌 API Endpoints (Backend)

### GET /transactions
Mengembalikan daftar transaksi donasi (dummy data untuk demonstrasi)

**Response:**
```json
[
  {
    "id": 1,
    "from": "0x1234abcd...",
    "to": "0xabcd5678...",
    "amount": "0.5 ETH",
    "date": "2026-01-26"
  }
]
```

## 🎨 Styling

File `App.css` menggunakan:
- Layout responsif dengan max-width container
- Color scheme sederhana (biru dan abu-abu)
- Card design untuk setiap section
- Button styling dengan hover effects
- Media queries untuk berbagai ukuran layar

## 🔧 Konfigurasi Contract

Contract address dikonfigurasi di `BalanceDisplay.jsx`:
```javascript
const CONTRACT_ADDRESS = "0x0EF495511bd9E5772Dd267513e6568d6cEaD55a2";
```

ABI contract tersimpan di:
```
frontend/src/assets/DonationContractABI.json
```

## 📝 Cara Menggunakan Aplikasi

1. **Hubungkan Wallet**
   - Klik tombol "Connect MetaMask"
   - Approve koneksi di MetaMask popup
   - Address wallet akan ditampilkan

2. **Lihat Statistik**
   - Total donasi yang terkumpul
   - Jumlah donor yang telah berdonasi
   - Data diambil langsung dari blockchain

3. **Lihat Transaksi**
   - Daftar transaksi donasi yang telah dilakukan
   - Menampilkan pengirim, penerima, dan jumlah

## 🛠️ Development

### Frontend Development
```bash
cd frontend
npm run dev       # Development server
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # Check linting
```

### Backend Development
```bash
cd backend
node index.js     # Start server
```

## 📦 Dependencies

### Frontend
```json
{
  "ethers": "^6.16.0",
  "react": "^19.2.0",
  "react-dom": "^19.2.0"
}
```

### Backend
```json
{
  "express": "^5.2.1",
  "cors": "^2.8.6"
}
```

## ⚠️ Troubleshooting

### MetaMask Tidak Terdeteksi
- Pastikan MetaMask extension terinstall
- Refresh halaman browser
- Check browser console untuk error

### Contract Tidak Bisa Dibaca
- Pastikan terhubung ke network yang benar
- Verify contract address sudah benar
- Check balance ETH untuk gas fee

### Backend Tidak Berjalan
- Pastikan port 3000 tidak digunakan aplikasi lain
- Check dependencies sudah terinstall (`npm install`)
- Verify Node.js version compatible

## 📄 License

ISC

## 👨‍💻 Author

Project UAS - Pemrograman Web Semester III

## 📅 Timeline Project

- **Setup Project** - Inisialisasi struktur folder dan dependencies
- **Smart Contract** - Develop dan deploy DonationContract.sol
- **Frontend Components** - Build WalletConnect, BalanceDisplay, TransactionList
- **Backend API** - Setup Express server untuk transaksi
- **Responsive Design** - Implementasi CSS responsif
- **Testing** - Testing integrasi Web3 dan UI
- **Documentation** - README dan dokumentasi

---

**Catatan:** Project ini dibuat untuk keperluan pembelajaran Web3 development dan interaksi dengan blockchain Ethereum.
