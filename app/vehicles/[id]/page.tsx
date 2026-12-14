
import Link from "next/link";
import { Suspense } from "react";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    destination?: string;
    pickupDate?: string;
    returnDate?: string;
  }>;
};

const vehicles = [
  { id: "honda-activa-6g", name: "Honda Activa 6G", type: "Scooter", price: 450, deposit: 1500, icon: "🛵", seats: "2 people", transmission: "Automatic" },
  { id: "royal-enfield-classic-350", name: "Royal Enfield Classic 350", type: "Motorcycle", price: 900, deposit: 3000, icon: "🏍️", seats: "2 people", transmission: "Manual" },
  { id: "tvs-jupiter", name: "TVS Jupiter", type: "Scooter", price: 400, deposit: 1200, icon: "🛵", seats: "2 people", transmission: "Automatic" },
  { id: "maruti-swift", name: "Maruti Swift", type: "Car", price: 1800, deposit: 5000, icon: "🚗", seats: "5 people", transmission: "Manual" },
  { id: "yamaha-fz", name: "Yamaha FZ", type: "Motorcycle", price: 650, deposit: 2000, icon: "🏍️", seats: "2 people", transmission: "Manual" },
  { id: "hyundai-i10", name: "Hyundai i10", type: "Car", price: 1600, deposit: 4000, icon: "🚙", seats: "5 people", transmission: "Manual" },
  { id: "tvs-ntorq-125", name: "TVS Ntorq 125", type: "Scooter", price: 500, deposit: 1500, icon: "🛵", seats: "2 people", transmission: "Automatic" },
  { id: "suzuki-access-125", name: "Suzuki Access 125", type: "Scooter", price: 450, deposit: 1500, icon: "🛵", seats: "2 people", transmission: "Automatic" },
  { id: "honda-dio", name: "Honda Dio", type: "Scooter", price: 400, deposit: 1200, icon: "🛵", seats: "2 people", transmission: "Automatic" },
  { id: "yamaha-r15-v4", name: "Yamaha R15 V4", type: "Motorcycle", price: 1000, deposit: 3000, icon: "🏍️", seats: "2 people", transmission: "Manual" },
  { id: "bajaj-pulsar-ns200", name: "Bajaj Pulsar NS200", type: "Motorcycle", price: 800, deposit: 2500, icon: "🏍️", seats: "2 people", transmission: "Manual" },
  { id: "royal-enfield-hunter-350", name: "Royal Enfield Hunter 350", type: "Motorcycle", price: 850, deposit: 3000, icon: "🏍️", seats: "2 people", transmission: "Manual" },
  { id: "honda-sp-125", name: "Honda SP 125", type: "Motorcycle", price: 550, deposit: 1800, icon: "🏍️", seats: "2 people", transmission: "Manual" },
  { id: "maruti-suzuki-baleno", name: "Maruti Suzuki Baleno", type: "Car", price: 2000, deposit: 5000, icon: "🚗", seats: "5 people", transmission: "Manual" },
  { id: "tata-punch", name: "Tata Punch", type: "Car", price: 2200, deposit: 5000, icon: "🚙", seats: "5 people", transmission: "Manual" },
  { id: "maruti-suzuki-dzire", name: "Maruti Suzuki Dzire", type: "Car", price: 1900, deposit: 5000, icon: "🚘", seats: "5 people", transmission: "Manual" },
];

function formatDate(date: string) {
  if (!date) return "Not selected";

  const parsed = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function VehicleDetailsPage({ params, searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <main className="p-10 text-center">
          Loading vehicle details...
        </main>
      }
    >
      <VehicleDetails params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function VehicleDetails({ params, searchParams }: Props) {
  const { id } = await params;
  const query = await searchParams;

  const vehicle = vehicles.find((item) => item.id === id);

  const destination = query.destination ?? "";
  const pickupDate = query.pickupDate ?? "";
  const returnDate = query.returnDate ?? "";

  const bookingQuery = new URLSearchParams();

  if (destination) bookingQuery.set("destination", destination);
  if (pickupDate) bookingQuery.set("pickupDate", pickupDate);
  if (returnDate) bookingQuery.set("returnDate", returnDate);

  const bookingUrl = `/vehicles/${id}/checkout${
  bookingQuery.size ? `?${bookingQuery.toString()}` : ""
}`;

  const backQuery = new URLSearchParams();

  if (destination) backQuery.set("destination", destination);
  if (pickupDate) backQuery.set("startDate", pickupDate);
  if (returnDate) backQuery.set("endDate", returnDate);

  const backUrl = `/vehicles${
    backQuery.size ? `?${backQuery.toString()}` : ""
  }`;

  if (!vehicle) {
    return (
      <main className="min-h-screen p-10 text-center">
        <h1 className="text-3xl font-bold">Vehicle not found</h1>
        <Link
          href={backUrl}
          className="mt-4 inline-block text-blue-600 hover:underline"
        >
          ← Back to vehicles
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <Link href={backUrl} className="text-blue-600 hover:underline">
          ← Back to vehicles
        </Link>

        <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
          <div className="flex h-48 items-center justify-center rounded-2xl bg-blue-50 text-8xl">
            {vehicle.icon}
          </div>

          <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-blue-600">
            TripSure Rentals · {vehicle.type}
          </p>

          <h1 className="mt-3 text-3xl font-bold text-slate-900">
            {vehicle.name}
          </h1>

          <p className="mt-3 text-slate-600">
            Everything you need to know before booking your ride.
          </p>

          <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <h2 className="text-lg font-bold text-slate-900">
              Your Trip Details
            </h2>

            {destination && (
              <div className="mt-3">
                <p className="text-sm text-slate-500">Destination</p>
                <p className="font-semibold text-slate-900">
                  {destination}
                </p>
              </div>
            )}

            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500">Pickup Date</p>
                <p className="font-semibold text-slate-900">
                  {formatDate(pickupDate)}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Return Date</p>
                <p className="font-semibold text-slate-900">
                  {formatDate(returnDate)}
                </p>
              </div>
            </div>

            {(!pickupDate || !returnDate) && (
              <p className="mt-3 text-sm text-amber-700">
                Trip dates URL-la varala. Home page-la dates select pannitu
                vehicle-a choose pannunga.
              </p>
            )}
          </div>

          <Link
            href={bookingUrl}
            className="mt-6 block rounded-xl bg-blue-700 px-5 py-3 text-center font-bold text-white transition hover:bg-blue-800"
          >
            Book This Vehicle →
          </Link>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Rental price</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                ₹{vehicle.price.toLocaleString("en-IN")}
                <span className="text-sm font-normal text-slate-500">
                  {" "}/ day
                </span>
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Security deposit</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                ₹{vehicle.deposit.toLocaleString("en-IN")}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Seating capacity</p>
              <p className="mt-1 font-semibold text-slate-900">
                {vehicle.seats}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Transmission</p>
              <p className="mt-1 font-semibold text-slate-900">
                {vehicle.transmission}
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <p className="font-semibold text-slate-900">
              Ready for your next journey?
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Your selected trip dates will be carried forward to booking.
            </p>

            <Link
              href={backUrl}
              className="mt-4 block rounded-xl bg-white px-5 py-3 text-center font-bold text-blue-700 transition hover:bg-blue-100"
            >
              Back to vehicles
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
