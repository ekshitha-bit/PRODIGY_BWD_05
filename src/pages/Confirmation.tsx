import { useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function Confirmation() {
  const [params] = useSearchParams();
  const roomType = params.get("room") || "Room";
  const checkIn = params.get("checkIn") || "";
  const checkOut = params.get("checkOut") || "";

  return (
    <div className="hotel-container py-16 sm:py-24">
      <div className="max-w-lg mx-auto">
        <div className="confirmation-card">
          <CheckCircle className="mx-auto h-16 w-16 text-success" />
          <h1 className="text-2xl font-semibold mt-4">Booking Confirmed!</h1>
          <p className="text-muted-foreground mt-2">
            Thank you for booking with Serene Stays.
          </p>
          <hr className="my-6 border-border" />
          <div className="space-y-2 text-sm">
            <p><span className="font-medium">Room Type:</span> {roomType}</p>
            <p><span className="font-medium">Check-in:</span> {checkIn}</p>
            <p><span className="font-medium">Check-out:</span> {checkOut}</p>
          </div>
          <Link to="/">
            <Button className="mt-8">Back to Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
