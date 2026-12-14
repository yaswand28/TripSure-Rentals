# TripSure Rentals 🚗🏍️

**A Smart Vehicle Rental Booking Platform**

TripSure Rentals is a web application that helps travellers explore and book rental vehicles, including bikes, scooters, motorcycles, and cars. Users can select their destination, choose pickup and return dates, browse vehicles, and proceed through the booking process.

## ✨ Features

- 🚗 Browse cars, bikes, scooters, and motorcycles.
- 🔍 Filter vehicles by category and sort listings.
- 📍 Select a travel destination.
- 📅 Choose pickup and return dates.
- 📋 View vehicle details, rental prices, and security deposits.
- 📝 Review booking details and confirmation.
- 🔔 Telegram booking notifications through the Telegram Bot API.
- 📱 Responsive user interface.

## 🛠️ Tech Stack

- **Frontend:** Next.js, React, TypeScript
- **Styling:** Tailwind CSS
- **API:** Next.js App Router API Routes
- **Notifications:** Telegram Bot API
- **Demo Storage:** Browser Local Storage
- **Tools:** Node.js, npm, Git, GitHub

## 🚀 Getting Started

### Prerequisites

Install Node.js, npm, and Git before starting.

### 1. Clone the Repository

```bash
git clone https://github.com/yaswand28/tripsure-rentals.git
cd tripsure-rentals
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_CHAT_ID=your_telegram_chat_id
```

Replace the placeholder values with your actual Telegram credentials. Never upload `.env.local` or share your bot token publicly.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build the Project

```bash
npm run build
```

## 📂 Project Structure

```text
tripsure-rentals/
├── app/
│   ├── api/
│   │   └── send-booking-telegram/
│   │       └── route.ts
│   ├── vehicles/
│   │   └── [id]/
│   │       ├── checkout/
│   │       └── confirm/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── lib/
├── public/
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

*This is a simplified overview of the project structure.*

## 🔄 How It Works

1. Open the homepage.
2. Select a destination and travel dates.
3. Browse and filter available vehicles.
4. Select a vehicle and review its details.
5. Proceed to checkout and confirm the booking.
6. View the booking confirmation.
7. Receive a Telegram notification when the notification integration is configured and working.

## 🔐 Security and Data Storage

- Keep API tokens and credentials in environment variables.
- Never commit `.env.local` to Git.
- Booking records currently use browser Local Storage for the demo.
- A centralized database is not currently included