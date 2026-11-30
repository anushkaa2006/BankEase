# BankEase Net Banking

An online banking web app built with Java 21, Spring Boot 3, Angular 17 and MySQL 8.

## What you can do
- **Open an account** and sign in securely. Every new account gets an account number and a welcome deposit.
- **Overview** with your balance, money in and out this month, and recent activity.
- **Send money** to other BankEase accounts, with a review step and a receipt.
- **Pay bills** (electricity, water, mobile, broadband, gas, credit card) and keep a payment history.
- **Loans** with a live EMI estimate and application tracking.
- **Invest** in deposits and mutual funds: browse rates, minimums and risk levels.
- **Statement** with filters for money in / money out and search.

## Project structure
```
BankEase/
├── backend/src/main/java/com/bankease/
│   ├── controller/   REST endpoints
│   ├── service/      business rules
│   ├── repository/   database access
│   ├── model/        database tables as Java classes
│   ├── dto/          request and response shapes
│   ├── security/     login tokens (JWT)
│   ├── config/       security and CORS settings
│   └── exception/    friendly error messages
└── frontend/src/app/
    ├── core/         API calls, login, route guard, types, formatting helpers
    ├── layout/       sidebar around the signed-in pages
    ├── pages/        one folder per screen
    └── shared/       transaction list and icons
```
Request flow: Angular page -> ApiService -> Controller -> Service -> Repository -> MySQL.

## Run it
Needs JDK 21, Maven 3.9+, Node 20+ and MySQL 8.

Backend (http://localhost:8080):
```bash
export DB_PASSWORD='your-mysql-password'      # Windows PowerShell: $env:DB_PASSWORD='...'
cd backend
mvn spring-boot:run
```
The database `bankease_db` and its tables are created on first start. `DB_USERNAME` defaults to `root`.

Frontend (http://localhost:4200), in a second terminal:
```bash
cd frontend
npm install
npm start
```

### Settings
| Variable | Purpose | Default |
|---|---|---|
| `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` | MySQL connection | local MySQL, `root`, empty |
| `JWT_SECRET` | Token signing key (32+ characters) | development key, change it |
| `OPENING_DEPOSIT` | Welcome deposit for new accounts | `25000.00` |

If you are upgrading an existing database, the new `tenure_months` column on loan applications
is added automatically and older applications simply show no tenure.

## API
| Method | Path | Purpose |
|---|---|---|
| POST | /api/auth/register | Create user and account |
| POST | /api/auth/login | Get a token |
| GET | /api/dashboard | Name, account, balance, monthly totals, last 5 entries |
| GET | /api/transactions | Last 50 entries |
| POST | /api/transfers | Send money, returns a receipt |
| GET | /api/bills | Bill history |
| POST | /api/bills/pay | Pay a bill |
| GET / POST | /api/loans | List or apply (type, amount, tenure) |
| GET | /api/investments/products | Deposit and fund catalogue |

## Before going live
- Set a strong `JWT_SECRET` and keep all passwords out of source control.
- Replace `ddl-auto=update` with proper database migrations.
- Serve both apps over HTTPS and update the allowed origins in `SecurityConfig`.
- Add multi-factor authentication, rate limiting, fraud checks and an audit trail.
