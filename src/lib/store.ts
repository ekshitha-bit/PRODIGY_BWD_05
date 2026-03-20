// Mock data store for the hotel booking app
// In production, this would connect to a real database via Lovable Cloud

import roomDeluxeKing from "@/assets/room-deluxe-king.jpg";
import roomStandardQueen from "@/assets/room-standard-queen.jpg";
import roomExecutiveSuite from "@/assets/room-executive-suite.jpg";

// Types
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Room {
  id: number;
  room_type: string;
  price: number;
  available: boolean;
  image_url: string;
  description: string;
}

export interface Booking {
  id: number;
  user_id: number;
  room_id: number;
  room_type: string;
  check_in: string;
  check_out: string;
  booking_date: string;
}

// Sample rooms data
export const rooms: Room[] = [
  {
    id: 1,
    room_type: "Deluxe King",
    price: 250.0,
    available: true,
    image_url: roomDeluxeKing,
    description: "Experience comfort and luxury in our Deluxe King room. Features a king-size bed, city views, and modern amenities.",
  },
  {
    id: 2,
    room_type: "Standard Queen",
    price: 150.0,
    available: true,
    image_url: roomStandardQueen,
    description: "A cozy and modern room with a queen-size bed. Perfect for solo travelers or couples on a budget.",
  },
  {
    id: 3,
    room_type: "Executive Suite",
    price: 375.0,
    available: true,
    image_url: roomExecutiveSuite,
    description: "Our premium suite with a separate living area, panoramic windows, and luxury furnishings for an unforgettable stay.",
  },
];

// In-memory store (resets on refresh — use Lovable Cloud for persistence)
let users: User[] = [];
let bookings: Booking[] = [];
let currentUser: User | null = null;
let nextUserId = 1;
let nextBookingId = 1;

// Auth functions
export function register(name: string, email: string, password: string): { success: boolean; message: string } {
  if (users.find((u) => u.email === email)) {
    return { success: false, message: "Email address already exists." };
  }
  const user: User = { id: nextUserId++, name, email };
  users.push(user);
  // Store password hash in real app — skipped for mock
  return { success: true, message: "Registration successful!" };
}

export function login(email: string, _password: string): { success: boolean; user?: User; message: string } {
  const user = users.find((u) => u.email === email);
  if (!user) {
    return { success: false, message: "Email not found. Please register first." };
  }
  currentUser = user;
  return { success: true, user, message: "Login successful!" };
}

export function logout() {
  currentUser = null;
}

export function getCurrentUser(): User | null {
  return currentUser;
}

// Room functions
export function getAvailableRooms(): Room[] {
  return rooms.filter((r) => r.available);
}

export function getRoomById(id: number): Room | undefined {
  return rooms.find((r) => r.id === id);
}

// Booking functions
export function bookRoom(roomId: number, checkIn: string, checkOut: string): { success: boolean; booking?: Booking; message: string } {
  if (!currentUser) {
    return { success: false, message: "Please log in to book a room." };
  }
  const room = getRoomById(roomId);
  if (!room || !room.available) {
    return { success: false, message: "Room is not available." };
  }

  const booking: Booking = {
    id: nextBookingId++,
    user_id: currentUser.id,
    room_id: roomId,
    room_type: room.room_type,
    check_in: checkIn,
    check_out: checkOut,
    booking_date: new Date().toISOString(),
  };
  bookings.push(booking);
  return { success: true, booking, message: "Booking confirmed!" };
}

export function getUserBookings(): Booking[] {
  if (!currentUser) return [];
  return bookings.filter((b) => b.user_id === currentUser!.id);
}
