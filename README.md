# web3-disposable-email

A simple Yopmail-style inbox powered by Web3 wallet authentication.

## Tech Stack
- Frontend: React + Vite, ethers.js, WalletConnect, React Router
- Backend: Node.js + Express, MongoDB (Mongoose), JWT, ethers.js

## Directory Structure

```
web3-disposable-email/
  frontend/
    src/
      components/
        WalletConnect.jsx
        EmailInbox.jsx
        EmailViewer.jsx
        EmailCompose.jsx
      pages/
        LoginPage.jsx
        DashboardPage.jsx
      hooks/
        useWallet.js
        useEmails.js
      services/
        walletService.js
        emailService.js
      App.jsx
      main.jsx
      index.css
    index.html
    vite.config.js
    package.json

  backend/
    src/
      routes/
        auth.js
        emails.js
      controllers/
        authController.js
        emailController.js
      models/
        User.js
        Email.js
      middleware/
        authMiddleware.js
      config/
        database.js
      server.js
    package.json

  README.md
```

## Prerequisites
- Node.js 18+
- MongoDB instance (Local or Atlas)

## Quick Start

### 1) Backend

Create an env file:

```
cp backend/.env.example backend/.env
```

Update `backend/.env` with your MongoDB URI and JWT secret.

Install and run:

```
cd backend
npm install
npm run dev
```

The server runs on `http://localhost:4000`.

### 2) Frontend

Create an env file (optional for overriding API base):

```
cp frontend/.env.example frontend/.env
```

Install and run:

```
cd frontend
npm install
npm run dev
```

The app runs on `http://localhost:5173` with a proxy to the backend for `/api`.

## Notes
- Authentication flow: wallet signs a message; backend verifies signature and returns a JWT.
- Emails are stored per user; a temporary email address is generated and stored on the user document.
