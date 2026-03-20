import { getUserBookings } from "@/lib/store";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function MyBookings() {
  const { user } = useAuth();
  const bookings = getUserBookings();

  if (!user) {
    return (
      <div className="hotel-container py-16 text-center">
        <h1 className="text-2xl font-semibold mb-4">Please log in to view bookings</h1>
        <Link to="/login"><Button>Go to Login</Button></Link>
      </div>
    );
  }

  return (
    <div className="hotel-container py-12 sm:py-16">
      <h1 className="text-3xl font-semibold mb-8">My Bookings</h1>
      {bookings.length > 0 ? (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b.id} className="room-card p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="font-semibold text-foreground">{b.room_type}</h3>
                <p className="text-sm text-muted-foreground">
                  {b.check_in} → {b.check_out}
                </p>
              </div>
              <span className="text-xs font-medium bg-success/10 text-success px-3 py-1 rounded-full w-fit">
                Confirmed
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-card rounded-2xl p-8 text-center">
          <p className="text-muted-foreground">You haven't made any bookings yet.</p>
          <Link to="/rooms"><Button className="mt-4">Browse Rooms</Button></Link>
        </div>
      )}
    </div>
  );
}
