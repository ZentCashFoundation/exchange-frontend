# LibreSwapNet — Exchange Frontend

**Exchange freely. Build freely.**

LibreSwapNet is an open-source cryptocurrency exchange frontend developed by the ZentCash Foundation. It provides a web-based interface for accessing cryptocurrency markets, managing wallets, placing trading orders, and managing user accounts.

The project is built with HTML, CSS, and vanilla JavaScript, communicating with an external REST API to retrieve market information and perform exchange operations.

## Features

### Trading and Markets
- Browse available cryptocurrency trading pairs.
- View market prices and 24-hour market statistics.
- Access interactive candlestick charts.
- View real-time market information.
- Inspect market order books (bids and asks).
- Place market and limit buy/sell orders.
- Monitor open orders and trading history.
- View recent market trades.

### User Account
- User registration and authentication.
- Session management.
- User profile management.
- KYC verification interface.
- Account information and settings.

### Wallet Management
- View wallet information.
- Generate cryptocurrency deposit information.
- Request cryptocurrency withdrawals.
- Review deposit and withdrawal history.
- Manage transactions.

### Additional Pages
- Exchange fees.
- Cryptocurrency listing requests.
- System status.
- Cookie policy.
- Privacy policy.
- Terms of service.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Frontend logic and API integration |
| Bootstrap 5 | UI components and responsive design |
| Lightweight Charts | Trading charts |
| REST API | Backend communication |

## Project Structure

```text
exchange-frontend/
│
├── admin/                  # Administration interface
│
├── assets/
│   ├── css/                # Stylesheets
│   ├── js/                 # Application JavaScript
│   ├── images/             # Images and logos
│   └── vendors/            # Third-party libraries
│
├── index.html              # Homepage
├── auth.html               # Authentication
├── markets.html            # Cryptocurrency markets
├── trade.html              # Trading interface
├── wallet.html              # Wallet management
├── deposit.html             # Deposits
├── withdraw.html            # Withdrawals
├── transactions.html        # Transaction history
├── profile.html             # User profile
├── kyc.html                 # KYC verification
├── fees.html                # Exchange fees
├── listing.html             # Asset listing
├── system-status.html       # System status
│
├── add-you-asset.html       # Asset listing information
├── cookie-policy.html       # Cookie policy
├── privacy-policy.html      # Privacy policy
├── terms-of-service.html    # Terms of service
│
└── README.md
```

## Getting Started

### Prerequisites

You need:

- Git
- A modern web browser.
- A local HTTP server.
- Access to a compatible LibreSwapNet backend API.

No frontend package installation is required for the currently included static application.

### Installation

Clone the repository:

```bash
git clone https://github.com/ZentCashFoundation/exchange-frontend.git
```

Navigate to the project directory:

```bash
cd exchange-frontend
```

### Running Locally

You can serve the frontend using Python:

```bash
python3 -m http.server 8080
```

Open your browser and navigate to:

```text
http://localhost:8080
```

Alternatively, use any static HTTP server or web server capable of serving HTML, CSS, and JavaScript files.

## API Configuration

The frontend communicates with the exchange backend through a REST API.

The API endpoint is configured in:

```text
assets/js/api.js
```

Current configuration:

```javascript
const API = "https://superblockchain.zapto.org/example-api";
```

To connect to another backend, update the API URL:

```javascript
const API = "https://your-api-domain.com/api";
```

Make sure the backend implements the endpoints and response formats expected by the frontend.

Authentication uses Bearer tokens stored in the browser's local storage.

**Important:** Do not use the example API endpoint as a production backend without verifying its availability, security, and compatibility.

## Development

The application uses a modular JavaScript structure:

- `api.js`: API communication, authentication, wallet operations, and exchange requests.
- `main.js`: Shared application functionality.
- `auth.js`: Authentication-related functionality.
- `markets.js`: Market information.
- `trade.js`: Trading operations and interface.
- `chart.js`: Trading chart functionality.
- `homepage.js`: Homepage functionality.

Pages load the JavaScript modules required for their respective features.

## Security

Security is particularly important for cryptocurrency exchange applications.

Before deploying this frontend in a production environment, ensure that:

- All API communications use HTTPS.
- Authentication tokens are handled securely.
- Sensitive operations are validated by the backend.
- Withdrawal and trading requests are protected against unauthorized access.
- KYC information is transmitted and stored securely.
- The backend implements appropriate rate limiting and access controls.
- No private keys, API secrets, or sensitive credentials are exposed in frontend code.

The frontend alone does not provide custody, transaction validation, or exchange security. These responsibilities must be implemented by the backend infrastructure.

## Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/my-feature
   ```

3. Commit your changes:

   ```bash
   git commit -m "Add my feature"
   ```

4. Push your branch:

   ```bash
   git push origin feature/my-feature
   ```

5. Open a Pull Request.

## License

Please refer to the repository's license information for the applicable licensing terms.

## Links

- **GitHub:** https://github.com/ZentCashFoundation/exchange-frontend
- **ZentCash Foundation:** https://zent.cash/
- **LibreSwapNet:** https://www.zent.cash/exchange-frontend/

---

Developed by the **ZentCash Foundation**.

**LibreSwapNet — Exchange freely. Build freely.**