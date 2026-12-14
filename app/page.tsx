"use client";

import { useState } from "react";

const vehicles = [
  { name: "Scooters", icon: "🛵", description: "Easy rides around the city" },
  { name: "Motorcycles", icon: "🏍️", description: "For the open road" },
  { name: "Cars", icon: "🚗", description: "Comfortable trips together" },
];

const validCities = [
  "Chennai",
  "Coimbatore",
  "Ooty",
  "Madurai",
  "Salem",
  "Erode",
  "Tiruppur",
  "Tiruchirappalli",
  "Bengaluru",
  "Hyderabad",
  "Kochi",
  "Pondicherry",
  "Mumbai",
  "Delhi",
];

export default function Home() {
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");

  function handleSearch() {
    const city = destination.trim();

    if (!city) {
      setError("Please enter your destination city.");
      return;
    }

    const matchedCity = validCities.find(
      (validCity) => validCity.toLowerCase() === city.toLowerCase()
    );

    if (!matchedCity) {
      setError(
        "City not available. Please enter a valid city like Chennai, Coimbatore or Ooty."
      );
      return;
    }

    const today = new Date();
    const todayString = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    if (startDate && startDate < todayString) {
      setError("Pickup date cannot be in the past.");
      return;
    }

    if (endDate && !startDate) {
      setError("Please select a pickup date first.");
      return;
    }

    if (startDate && endDate && endDate <= startDate) {
      setError("Return date must be after the pickup date.");
      return;
    }

    setError("");

    const params = new URLSearchParams({
      destination: matchedCity,
      ...(startDate && { startDate }),
      ...(endDate && { endDate }),
    });

    window.location.href = `/vehicles?${params.toString()}`;
  }

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-200">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-2xl font-black tracking-tight text-blue-700">
            TripSure<span className="text-slate-900">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#vehicles" className="hover:text-blue-700">Explore vehicles</a>
            <a href="#why-us" className="hover:text-blue-700">Why TripSure?</a>
          </div>

          <a
            href="#search"
            className="rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Find a ride
          </a>
        </nav>
      </header>

      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-slate-900" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-200">
              Your journey, made simpler
            </p>

            <h1 className="max-w-xl text-5xl font-black leading-tight tracking-tight text-white md:text-6xl">
              Find your ride.
              <span className="block text-blue-400">Own the journey.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
              Discover scooters, bikes and cars for your next trip.
              Compare your options and understand the price before you book.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-200">
              <span className="rounded-full bg-white/10 px-4 py-2">✓ Clear pricing</span>
              <span className="rounded-full bg-white/10 px-4 py-2">✓ Compare rides</span>
              <span className="rounded-full bg-white/10 px-4 py-2">✓ Travel confidently</span>
            </div>
          </div>

          <div id="search" className="rounded-3xl bg-white p-6 shadow-2xl md:p-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
              Start exploring
            </p>

            <h2 className="mt-2 text-2xl font-bold">Where are you heading?</h2>

            <p className="mt-2 text-sm text-slate-500">
              Find a ride that fits your trip.
            </p>

            <form
              className="mt-7 space-y-5"
              onSubmit={(event) => {
                event.preventDefault();
                handleSearch();
              }}
            >
              <div>
                <label htmlFor="destination" className="mb-2 block text-sm font-semibold">
                  Destination city
                </label>

                <input
                  id="destination"
                  value={destination}
                  onChange={(event) => {
                    setDestination(event.target.value);
                    setError("");
                  }}
                  list="valid-cities"
                  placeholder="e.g. Coimbatore, Ooty, Chennai"
                  autoComplete="off"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3.5 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />

                <datalist id="valid-cities">
                  {validCities.map((city) => (
                    <option key={city} value={city} />
                  ))}
                </datalist>

                {error && (
                  <p className="mt-2 text-sm font-medium text-red-600" role="alert">
                    {error}
                  </p>
                )}

                <p className="mt-2 text-xs text-slate-400">
                  Available cities: Chennai, Coimbatore, Ooty, Madurai and more.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="startDate" className="mb-2 block text-sm font-semibold">
                    Pickup date
                  </label>

                  <input
                    id="startDate"
                    type="date"
                    min={undefined}
                    value={startDate}
                    onChange={(event) => {
                      setStartDate(event.target.value);

                      if (endDate && event.target.value && endDate <= event.target.value) {
                        setEndDate("");
                      }

                      setError("");
                    }}
                    className="w-full min-w-0 rounded-xl border border-slate-200 px-3 py-3.5 text-sm outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="endDate" className="mb-2 block text-sm font-semibold">
                    Return date
                  </label>

                  <input
                    id="endDate"
                    type="date"
                    min={startDate || undefined}
                    value={endDate}
                    onChange={(event) => {
                      setEndDate(event.target.value);
                      setError("");
                    }}
                    className="w-full min-w-0 rounded-xl border border-slate-200 px-3 py-3.5 text-sm outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-700 px-5 py-4 font-bold text-white transition hover:bg-blue-800"
              >
                Search rides →
              </button>
            </form>

            <p className="mt-4 text-center text-xs text-slate-400">
              Explore your options. Travel with confidence.
            </p>
          </div>
        </div>
      </section>

      <section id="vehicles" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
            Choose your ride
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
            Every journey has a ride.
          </h2>

          <p className="mt-3 max-w-2xl text-slate-600">
            From quick city trips to weekend adventures, start with the vehicle
            that suits your plans.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {vehicles.map((vehicle) => (
            <article
              key={vehicle.name}
              className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-4xl">
                {vehicle.icon}
              </div>

              <h3 className="mt-5 text-xl font-bold">{vehicle.name}</h3>

              <p className="mt-2 text-sm text-slate-600">{vehicle.description}</p>

              <button
                type="button"
                onClick={() => {
                  document.getElementById("search")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-6 font-semibold text-blue-700 hover:text-blue-900"
              >
                Explore options →
              </button>
            </article>
          ))}
        </div>
      </section>

      <section id="why-us" className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
          <div>
            <p className="text-3xl">💰</p>
            <h3 className="mt-4 font-bold">Know the price</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Our goal is to make rental charges, deposits and extra fees easier to compare.
            </p>
          </div>

          <div>
            <p className="text-3xl">🔎</p>
            <h3 className="mt-4 font-bold">Compare your options</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Find the vehicle type that best matches your destination and plans.
            </p>
          </div>

          <div>
            <p className="text-3xl">🛡️</p>
            <h3 className="mt-4 font-bold">Book with confidence</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              We aim to make rental details and provider information clear before you commit.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-slate-500 sm:flex-row">
          <p>© 2026 TripSure Rentals</p>
          <p>Find your ride. Know the price. Travel with confidence.</p>
        </div>
      </footer>
    </main>
  );
}