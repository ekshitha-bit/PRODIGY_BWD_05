import RoomCard from "@/components/RoomCard";
import { getAvailableRooms } from "@/lib/store";

export default function Rooms() {
  const availableRooms = getAvailableRooms();

  return (
    <div className="hotel-container py-12 sm:py-16">
      <h1 className="text-3xl font-semibold mb-8">Available Rooms</h1>
      {availableRooms.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      ) : (
        <div className="bg-card text-card-foreground rounded-2xl p-8 text-center">
          <p>No rooms are currently available. Please check back later.</p>
        </div>
      )}
    </div>
  );
}
