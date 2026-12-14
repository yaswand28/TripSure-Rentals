
"use client";

import { Suspense, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";

const vehicles: Record<
  string,
  { name: string; price: number; deposit: number; icon: string }
> = {
  "honda-activa-6g": {
    name: "Honda Activa 6G",
    price: 450,
    deposit: 1500,
    icon: "🛵",
  },
  "royal-enfield-classic-350": {
    name: "Royal Enfield Classic 350",
    price: 900,
    deposit: 3000,
    icon: "🏍️",
  },
  "tvs-jupiter": {
    name: "TVS Jupiter",
    price: 400,
    deposit: 1200,
    icon: "🛵",
  },
  "maruti-swift": {
    name: "Maruti Swift",
    price: 1800,
    deposit: 5000,
    icon: "🚗",
  },
  "yamaha-fz": {
    name: "Yamaha FZ",
    price: 650,
    deposit: 2000,
    icon: "🏍️",
  },
  "hyundai-i10": {
    name: "Hyundai i10",
    price: 1600,
    deposit: 4000,
    icon: "🚙",
  },
  "tvs-ntorq-125": {
    name: "TVS Ntorq 125",
    price: 500,
    deposit: 1500,
    icon: "🛵",
  },
  "suzuki-access-125": {
    name: "Suzuki Access 125",
    price: 450,
    deposit: 1500,
    icon: "🛵",
  },
  "honda-dio": {
    name: "Honda Dio",
    price: 400,
    deposit: 1200,
    icon: "🛵",
  },
  "yamaha-r15-v4": {
    name: "Yamaha R15 V4",
    price: 1000,
    deposit: 3000,
    icon: "🏍️",
  },
  "bajaj-pulsar-ns200": {
    name: "Bajaj Pulsar NS200",
    price: 800,
    deposit: 2500,
    icon: "🏍️",
  },
  "royal-enfield-hunter-350": {
    name: "Royal Enfield Hunter 350",
    price: 850,
    deposit: 3000,
    icon: "🏍️",
  },
  "honda-sp-125": {
    name: "Honda SP 125",
    price: 550,
    deposit: 1800,
    icon: "🏍️",
  },
  "maruti-suzuki-baleno": {
    name: "Maruti Suzuki Baleno",
    price: 2000,
    deposit: 5000,
    icon: "🚗",
  },
  "tata-punch": {
    name: "Tata Punch",
    price: 2200,
    deposit: 5000,
    icon: "🚙",
  },
  "maruti-suzuki-dzire": {
    name: "Maruti Suzuki Dzire",
    price: 1900,
    deposit: 5000,
    icon: "🚘",
  },
};

function CheckoutContent() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const searchParams = useSearchParams();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const pickupDate = searchParams.get("pickupDate") ?? "";
  const returnDate = searchParams.get("returnDate") ?? "";
  const vehicle = vehicles[id];

  if (!vehicle || !pickupDate || !returnDate) {
    return (
      <main className="min-h-screen bg-slate-50 p-10 text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Booking details not found
        </h1>
        <p className="mt-2 text-slate-600">
          Please select your vehicle and rental dates again.
        </p>
        <Link
          href={`/vehicles/${id}/book`}
          className="mt-4 inline-block text-blue-700 hover:underline"
        >
          Select your dates again
        </Link>
      </main>
    );
  }

  const pickup = new Date(`${pickupDate}T00:00:00`);
  const dropoff = new Date(`${returnDate}T00:00:00`);

  const rentalDays = Math.round(
    (dropoff.getTime() - pickup.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  if (!Number.isFinite(rentalDays) || rentalDays <= 0) {
    return (
      <main className="min-h-screen bg-slate-50 p-10 text-center">
        <h1 className="text-2xl font-bold">
          Invalid rental dates
        </h1>
        <p className="mt-2">
          Please select your dates again.
        </p>
        <Link
          href={`/vehicles/${id}/book`}
          className="mt-4 inline-block text-blue-700 underline"
        >
          Back to booking
        </Link>
      </main>
    );
  }

  const rentalTotal = rentalDays * vehicle.price;
  const totalDue = rentalTotal + vehicle.deposit;

  const money = (amount: number) =>
    `₹${amount.toLocaleString("en-IN")}`;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const bookingId = `TS-${Date.now()}`;

    const query = new URLSearchParams({
      bookingId,
      pickupDate,
      returnDate,
      name: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
    });

    window.location.href =
      `/vehicles/${id}/confirm?${query.toString()}`;
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <Link
          href={`/vehicles/${id}/book`}
          className="font-medium text-blue-700 hover:underline"
        >
          ← Back to dates
        </Link>

        <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
            TripSure Rentals
          </p>

          <h1 className="mt-3 text-3xl font-black text-slate-900">
            Review your booking
          </h1>

          <div className="mt-8 flex items-center gap-4 rounded-2xl bg-blue-50 p-5">
            <span className="text-5xl">{vehicle.icon}</span>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {vehicle.name}
              </h2>
              <p className="text-slate-700">
                {money(vehicle.price)} per day
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex justify-between gap-4">
              <span className="font-semibold text-slate-700">
                Pickup date
              </span>
              <span className="font-bold text-slate-900">
                {pickupDate}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="font-semibold text-slate-700">
                Return date
              </span>
              <span className="font-bold text-slate-900">
                {returnDate}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="font-semibold text-slate-700">
                Rental duration
              </span>
              <span className="font-bold text-slate-900">
                {rentalDays} {rentalDays === 1 ? "day" : "days"}
              </span>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-slate-200 pt-4">
            <div className="flex justify-between gap-4 py-2">
              <span className="font-medium text-slate-700">
                Rental ({rentalDays} × {money(vehicle.price)})
              </span>
              <span className="font-bold text-slate-900">
                {money(rentalTotal)}
              </span>
            </div>

            <div className="flex justify-between gap-4 py-2">
              <span className="font-medium text-slate-700">
                Security deposit
              </span>
              <span className="font-bold text-slate-900">
                {money(vehicle.deposit)}
              </span>
            </div>
          </div>

          <div className="mt-4 flex justify-between gap-4 rounded-xl border-2 border-blue-600 bg-blue-50 p-5 text-blue-950">
            <span className="font-bold">
              Estimated amount due
            </span>
            <span className="text-xl font-black">
              {money(totalDue)}
            </span>
          </div>

          <p className="mt-4 text-sm text-slate-600">
            The security deposit may be refundable according to
            the rental terms. This demo does not process payments
            or create a real reservation.
          </p>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-900">
              Customer Details
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              Enter your details to continue with your booking.
            </p>

            <form
              className="mt-6 space-y-5"
              onSubmit={handleSubmit}
            >
              <div>
                <label
                  htmlFor="customerName"
                  className="mb-2 block text-sm font-semibold text-slate-800"
                >
                  Full Name
                </label>
                <input
                  id="customerName"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold text-slate-800"
                >
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit phone number"
                  autoComplete="tel"
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  title="Enter a 10-digit phone number"
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-800"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-700 px-5 py-3 font-bold text-white transition hover:bg-blue-800"
              >
                Continue to Confirmation →
              </button>
            </form>
          </div>

          <Link
            href={`/vehicles/${id}/book`}
            className="mt-6 block rounded-xl border border-blue-700 px-5 py-3 text-center font-bold text-blue-700 hover:bg-blue-50"
          >
            Change dates
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <main className="p-10 text-center">
          Loading checkout...
        </main>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
