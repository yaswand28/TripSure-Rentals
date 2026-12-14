
export type Booking = {
  id: string;
  vehicleId: string;
  vehicleName: string;
  pickupDate: string;
  returnDate: string;
  customerName: string;
  phone: string;
  email: string;
  totalAmount: number;
  status: "Confirmed" | "Pending" | "Cancelled";
};

const STORAGE_KEY = "tripsure-bookings";

export function getBookings(): Booking[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const savedBookings = localStorage.getItem(STORAGE_KEY);
    return savedBookings ? (JSON.parse(savedBookings) as Booking[]) : [];
  } catch {
    return [];
  }
}

export function saveBooking(booking: Booking): void {
  const bookings = getBookings();

  if (bookings.some((item) => item.id === booking.id)) {
    return;
  }

  bookings.push(booking);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}
