import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getRoomById, bookRoom } from "@/lib/store";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function BookRoom() {
  const { roomId } = useParams();
  const room = getRoomById(Number(roomId));
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const today = new Date().toISOString().split("T")[0];
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  if (!room) {
    return (
      <div className="hotel-container py-16 text-center">
        <h1 className="text-2xl font-semibold mb-4">Room not found</h1>
        <Link to="/rooms"><Button>Back to Rooms</Button></Link>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="hotel-container py-16 text-center">
        <h1 className="text-2xl font-semibold mb-4">Please log in to book a room</h1>
        <Link to="/login"><Button>Go to Login</Button></Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkOut <= checkIn) {
      toast({ title: "Invalid dates", description: "Check-out must be after check-in.", variant: "destructive" });
      return;
    }
    const result = bookRoom(room.id, checkIn, checkOut);
    if (result.success && result.booking) {
      navigate(`/confirmation?room=${encodeURIComponent(room.room_type)}&checkIn=${checkIn}&checkOut=${checkOut}`);
    } else {
      toast({ title: "Booking failed", description: result.message, variant: "destructive" });
    }
  };

  return (
    <div className="hotel-container py-12 sm:py-16">
      <div className="max-w-2xl mx-auto">
        <div className="room-card overflow-hidden">
          <img src={room.image_url} alt={room.room_type} className="w-full aspect-[16/9] object-cover" />
          <div className="p-6 sm:p-8">
            <h1 className="text-2xl font-semibold mb-2">{room.room_type}</h1>
            <p className="text-muted-foreground mb-4">{room.description}</p>
            <p className="text-lg font-semibold mb-6">
              ${room.price.toFixed(2)} <span className="text-sm font-normal text-muted-foreground">/ night</span>
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="checkIn">Check-in Date</Label>
                <Input id="checkIn" type="date" min={today} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required className="mt-1" />
              </div>
              <div>
                <Label htmlFor="checkOut">Check-out Date</Label>
                <Input id="checkOut" type="date" min={checkIn || today} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} required className="mt-1" />
              </div>
              <Button type="submit" className="w-full">Complete Booking</Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
