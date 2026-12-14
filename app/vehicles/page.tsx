
"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const vehicles = [
  { name: "Honda Activa 6G", type: "Scooter", price: 450, deposit: 1500, icon: "🛵", seats: "2 people", transmission: "Automatic" },
  { name: "Royal Enfield Classic 350", type: "Motorcycle", price: 900, deposit: 3000, icon: "🏍️", seats: "2 people", transmission: "Manual" },
  { name: "TVS Jupiter", type: "Scooter", price: 400, deposit: 1200, icon: "🛵", seats: "2 people", transmission: "Automatic" },
  { name: "Maruti Swift", type: "Car", price: 1800, deposit: 5000, icon: "🚗", seats: "5 people", transmission: "Manual" },
  { name: "Yamaha FZ", type: "Motorcycle", price: 650, deposit: 2000, icon: "🏍️", seats: "2 people", transmission: "Manual" },
  { name: "Hyundai i10", type: "Car", price: 1600, deposit: 4000, icon: "🚙", seats: "5 people", transmission: "Manual" },
  { name: "TVS Ntorq 125", type: "Scooter", price: 500, deposit: 1500, icon: "🛵", seats: "2 people", transmission: "Automatic" },
  { name: "Suzuki Access 125", type: "Scooter", price: 450, deposit: 1500, icon: "🛵", seats: "2 people", transmission: "Automatic" },
  { name: "Honda Dio", type: "Scooter", price: 400, deposit: 1200, icon: "🛵", seats: "2 people", transmission: "Automatic" },
  { name: "Yamaha R15 V4", type: "Motorcycle", price: 1000, deposit: 3000, icon: "🏍️", seats: "2 people", transmission: "Manual" },
  { name: "Bajaj Pulsar NS200", type: "Motorcycle", price: 800, deposit: 2500, icon: "🏍️", seats: "2 people", transmission: "Manual" },
  { name: "Royal Enfield Hunter 350", type: "Motorcycle", price: 850, deposit: 3000, icon: "🏍️", seats: "2 people", transmission: "Manual" },
  { name: "Honda SP 125", type: "Motorcycle", price: 550, deposit: 1800, icon: "🏍️", seats: "2 people", transmission: "Manual" },
  { name: "Maruti Suzuki Baleno", type: "Car", price: 2000, deposit: 5000, icon: "🚗", seats: "5 people", transmission: "Manual" },
  { name: "Tata Punch", type: "Car", price: 2200, deposit: 5000, icon: "🚙", seats: "5 people", transmission: "Manual" },
  { name: "Maruti Suzuki Dzire", type: "Car", price: 1900, deposit: 5000, icon: "🚘", seats: "5 people", transmission: "Manual" },
];

function VehicleResults() {
  const [selectedType, setSelectedType] = useState("All");
  const [sortOrder, setSortOrder] = useState("recommended");

  const params = useSearchParams();
  const destination = params.get("destination") || "Your destination";
  const startDate = params.get("startDate") || "";
  const endDate = params.get("endDate") || "";

  const filteredVehicles = vehicles
    .filter((vehicle) =>
      selectedType === "All" || vehicle.type === selectedType
    )
    .sort((a, b) => {
      if (sortOrder === "low") return a.price - b.price;
      if (sortOrder === "high") return b.price - a.price;
      return 0;
    });

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-black text-blue-700">
            TripSure<span className="text-slate-900">.</span>
          </Link>
          <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-blue-700">
            ← Back to search
          </Link>
        </nav>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
          Your next journey
        </p>

        <h1 className="mt-3 text-3xl font-black md:text-4xl">
          Rides in {destination}
        </h1>

        <p className="mt-3 text-slate-600">
          {startDate || endDate
            ? `Pickup: ${startDate || "Not selected"} · Return: ${endDate || "Not selected"}`
            : "Explore vehicles for your trip."}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {["All", "Scooter", "Motorcycle", "Car"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedType(type)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                selectedType === type
                  ? "bg-blue-700 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-blue-400"
              }`}
            >
              {type === "All" ? "All vehicles" :
               type === "Scooter" ? "🛵 Scooters" :
               type === "Motorcycle" ? "🏍️ Motorcycles" : "🚗 Cars"}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
            {filteredVehicles.length} sample vehicles
          </span>
          <span className="rounded-full bg-white px-4 py-2 text-sm text-slate-600 ring-1 ring-slate-200">
            Prices shown in ₹ per day
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            Showing <strong>{filteredVehicles.length}</strong> sample vehicles
          </p>

          <label className="flex items-center gap-3 text-sm font-medium">
            Sort by
            <select
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-600"
            >
              <option value="recommended">Recommended</option>
              <option value="low">Price: Low to high</option>
              <option value="high">Price: High to low</option>
            </select>
          </label>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredVehicles.map((vehicle) => {
            const vehicleId = vehicle.name.toLowerCase().replaceAll(" ", "-");

            const detailParams = new URLSearchParams();
            if (destination) detailParams.set("destination", destination);
            if (startDate) detailParams.set("pickupDate", startDate);
            if (endDate) detailParams.set("returnDate", endDate);

            const query = detailParams.toString();
            const detailUrl = `/vehicles/${vehicleId}${query ? `?${query}` : ""}`;

            return (
              <article
                key={vehicle.name}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 text-7xl">
                  {vehicle.icon}
                </div>

                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {vehicle.type}
                  </p>
                  <h2 className="mt-2 text-xl font-bold">{vehicle.name}</h2>
                  <p className="mt-2 text-sm text-slate-500">
                    {vehicle.seats} · {vehicle.transmission}
                  </p>

                  <div className="my-5 border-t border-slate-100" />

                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-2xl font-black">₹{vehicle.price}</p>
                      <p className="text-xs text-slate-500">per day · sample price</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">₹{vehicle.deposit}</p>
                      <p className="text-xs text-slate-500">sample deposit</p>
                    </div>
                  </div>

                  <Link
                    href={detailUrl}
                    className="mt-5 block w-full rounded-xl bg-blue-700 px-4 py-3 text-center font-bold text-white transition hover:bg-blue-800"
                  >
                    View details →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          Demo notice: These vehicles, prices and deposits are illustrative
          examples, not confirmed offers from rental providers. Actual
          availability and booking will be connected in a later step.
        </p>
      </section>
    </main>
  );
}

export default function VehiclesPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading vehicles...</div>}>
      <VehicleResults />
    </Suspense>
  );
}
