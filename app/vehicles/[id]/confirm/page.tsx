
"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { saveBooking } from "@/lib/booking";

type Vehicle = {
  name: string;
  price: number;
  deposit: number;
  icon: string;
};

const vehicles: Record<string, Vehicle> = {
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

function ConfirmationContent() {
  const { id } = useParams<{ id: string }>();
  const params = useSearchParams();

  const [telegramStatus, setTelegramStatus] = useState("");
  const telegramRequestStarted = useRef(false);

  const vehicle = vehicles[id];

  const pickupDate = params.get("pickupDate") ?? "";
  const returnDate = params.get("returnDate") ?? "";
  const name = params.get("name") ?? "";
  const phone = params.get("phone") ?? "";
  const email = params.get("email") ?? "";
  const bookingId = params.get("bookingId") ?? "";

  const pickup = new Date(`${pickupDate}T00:00:00`);
  const dropoff = new Date(`${returnDate}T00:00:00`);

  const days =
    pickupDate && returnDate
      ? Math.round(
          (dropoff.getTime() - pickup.getTime()) /
            (1000 * 60 * 60 * 24)
        )
      : 0;

  const rentalTotal = vehicle
    ? Math.max(0, days) * vehicle.price
    : 0;

  const total = vehicle
    ? rentalTotal + vehicle.deposit
    : 0;

  // Save the booking in the browser.
  useEffect(() => {
    if (
      !bookingId ||
      !vehicle ||
      !pickupDate ||
      !returnDate ||
      !name.trim() ||
      !phone.trim() ||
      !email.trim() ||
      days <= 0
    ) {
      return;
    }

    saveBooking({
      id: bookingId,
      vehicleId: id,
      vehicleName: vehicle.name,
      pickupDate,
      returnDate,
      customerName: name,
      phone,
      email,
      totalAmount: total,
      status: "Confirmed",
    });
  }, [
    bookingId,
    id,
    vehicle,
    pickupDate,
    returnDate,
    name,
    phone,
    email,
    days,
    total,
  ]);

  // Send the booking notification to the configured Telegram chat.
  useEffect(() => {
    if (
      !bookingId ||
      !vehicle ||
      !pickupDate ||
      !returnDate ||
      !name.trim() ||
      !phone.trim() ||
      !email.trim() ||
      days <= 0
    ) {
      return;
    }

    if (telegramRequestStarted.current) return;

    const storageKey = `tripsure-telegram-${bookingId}`;

    try {
      if (sessionStorage.getItem(storageKey) === "sent") {
        setTelegramStatus(
          "Telegram notification was already sent for this booking."
        );
        telegramRequestStarted.current = true;
        return;
      }
    } catch {
      setTelegramStatus(
        "Unable to access browser session storage."
      );
      return;
    }

    telegramRequestStarted.current = true;
    setTelegramStatus("Sending Telegram notification...");

    async function sendTelegramNotification() {
      try {
        const response = await fetch(
          "/api/send-booking-telegram",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              customerName: name.trim(),
              customerPhone: phone.trim(),
              vehicleName: vehicle.name,
              pickupDate,
              returnDate,
            }),
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          setTelegramStatus(
            result.message ||
              "Booking saved, but Telegram notification failed."
          );
          return;
        }

        try {
          sessionStorage.setItem(storageKey, "sent");
        } catch {
          // Telegram succeeded even if session storage is unavailable.
        }

        setTelegramStatus(
          "Telegram booking notification sent successfully."
        );
      } catch {
        setTelegramStatus(
          "Booking saved, but Telegram request failed. Check the server."
        );
      }
    }

    void sendTelegramNotification();
  }, [
    bookingId,
    vehicle,
    pickupDate,
    returnDate,
    name,
    phone,
    email,
    days,
  ]);

  const money = (amount: number) =>
    `₹${amount.toLocaleString("en-IN")}`;

  if (
    !vehicle ||
    !pickupDate ||
    !returnDate ||
    !name.trim() ||
    !phone.trim() ||
    !email.trim() ||
    !bookingId ||
    days <= 0
  ) {
    return (
      <main className="min-h-screen bg-slate-50 p-10 text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Booking details are incomplete
        </h1>

        <p className="mt-3 text-slate-600">
          Please return to checkout and submit your details again.
        </p>

        <Link
          href={`/vehicles/${id}/book`}
          className="mt-5 inline-block font-bold text-blue-700 hover:underline"
        >
          Select dates again
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
              ✓
            </div>

            <p className="mt-5 text-sm font-bold uppercase tracking-widest text-green-700">
              TripSure Rentals
            </p>

            <h1 className="mt-2 text-3xl font-black text-slate-900">
              Booking Confirmed!
            </h1>

            <p className="mt-3 text-slate-600">
              Your demo booking details have been saved in this browser.
            </p>

            {telegramStatus && (
              <p
                className="mt-3 text-sm text-slate-600"
                role="status"
              >
                {telegramStatus}
              </p>
            )}

            <p className="mt-2 break-all text-xs text-slate-500">
              Booking ID: {bookingId}
            </p>
          </div>

          <div className="mt-8 rounded-2xl bg-slate-50 p-5">
            <p className="text-3xl">{vehicle.icon}</p>

            <h2 className="mt-2 text-xl font-bold text-slate-900">
              {vehicle.name}
            </h2>

            <p className="mt-1 text-slate-600">
              {days} {days === 1 ? "day" : "days"} rental
            </p>
          </div>

          <div className="mt-6 space-y-4 text-sm">
            <div className="flex justify-between gap-4">
              <span className="font-semibold text-slate-600">
                Customer
              </span>
              <span className="text-right font-bold text-slate-900">
                {name}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="font-semibold text-slate-600">
                Phone
              </span>
              <span className="text-right font-bold text-slate-900">
                {phone}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="font-semibold text-slate-600">
                Email
              </span>
              <span className="break-all text-right font-bold text-slate-900">
                {email}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="font-semibold text-slate-600">
                Pickup date
              </span>
              <span className="font-bold text-slate-900">
                {pickupDate}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="font-semibold text-slate-600">
                Return date
              </span>
              <span className="font-bold text-slate-900">
                {returnDate}
              </span>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-slate-200 pt-5">
            <div className="flex justify-between gap-4">
              <span className="text-slate-600">Rental cost</span>
              <span className="font-semibold text-slate-900">
                {money(rentalTotal)}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-slate-600">
                Security deposit
              </span>
              <span className="font-semibold text-slate-900">
                {money(vehicle.deposit)}
              </span>
            </div>

            <div className="flex justify-between gap-4 rounded-xl bg-blue-50 p-4">
              <span className="font-bold text-blue-900">
                Estimated total
              </span>
              <span className="text-xl font-black text-blue-900">
                {money(total)}
              </span>
            </div>
          </div>

          <p className="mt-5 text-sm text-slate-500">
            Demo project only. No real reservation or payment is processed.
          </p>

          <Link
            href="/vehicles"
            className="mt-6 block rounded-xl bg-blue-700 px-5 py-3 text-center font-bold text-white hover:bg-blue-800"
          >
            Browse Vehicles
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense
      fallback={
        <main className="p-10 text-center">
          Loading confirmation...
        </main>
      }
    >
      <ConfirmationContent />
    </Suspense>
  );
}
