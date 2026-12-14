# TripSure Rentals 🚗🏍️

**A Smart Vehicle Rental Booking Platform**

TripSure Rentals is a web application that helps travellers explore and book rental vehicles, including bikes, scooters, motorcycles, and cars. Users can select their destination, choose pickup and return dates, explore available vehicles, and proceed through a simple booking process.

## ✨ Features

- 🚗 **Multiple Vehicle Types** – Browse cars, bikes, scooters, and motorcycles.
- 🔍 **Vehicle Filtering** – Filter vehicles by category and sort listings.
- 📍 **Destination Selection** – Select a travel destination.
- 📅 **Date Selection** – Choose pickup and return dates.
- 📋 **Vehicle Details** – View vehicle information, rental prices, and security deposits.
- 📝 **Booking Management** – Enter booking details and review booking summaries.
- 🔔 **Telegram Notifications** – API integration for sending booking notifications to the configured Telegram chat.
- 📱 **Responsive Interface** – Designed for a convenient browsing experience across different screen sizes.

## 🛠️ Tech Stack

- **Frontend:** Next.js, React, TypeScript
- **Styling:** Tailwind CSS
- **Backend:** Next.js App Router API Routes
- **Notifications:** Telegram Bot API
- **Storage:** Browser Local Storage for demo booking data
- **Development Tools:** Node.js, npm, Git, GitHub

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/tripsure-rentals.git
```

Replace `YOUR_USERNAME` with your GitHub username.

### 2. Navigate to the Project Folder

```bash
cd tripsure-rentals
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root directory.

Add the following variables:

```env
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_CHAT_ID=your_telegram_chat_id
```

Replace the placeholder values with your own Telegram bot token and chat ID.

**Security:** Never commit `.env.local` or share your Telegram bot token publicly.

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Build for Production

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

*Note: The folder structure above is a simplified overview of the main project files.*

## 🔄 How It Works

1. Open the TripSure Rentals homepage.
2. Select a destination and travel dates.
3. Browse and filter available rental vehicles.
4. Choose a vehicle and review its details.
5. Proceed to checkout and confirm the booking.
6. View the booking confirmation.
7. Receive a Telegram notification when the notification integration is configured and working.

## 🔐 Security and Data Storage

- Environment variables are used to store Telegram credentials.
- `.env.local` should remain private and excluded from Git.
- The current demo uses browser Local Storage for booking records; it does not provide centralized database storage.
- Vehicle listings and prices may be sample data and should be verified before real-world use.

## 🌱 Future Improvements

- User registration and login
- Database integration for persistent bookings
- Admin dashboard for managing vehicles and reservations
- Real vehicle images and availability tracking
- Online payment integration
- Improved booking notifications and error handling
- Deployment with a public production URL

## 👨‍💻 Author

**YOUR NAME**

GitHub: [YOUR_GITHUB_PROFILE](https://github.com/YOUR_USERNAME)

## 📄 License

This project is developed for learning and portfolio purposes. Add a license file if you intend to distribute or reuse the project under specific terms.
