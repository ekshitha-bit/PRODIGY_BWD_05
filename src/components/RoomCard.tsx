import { type Room } from "@/lib/store";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface RoomCardProps {
  room: Room;
  showBookButton?: boolean;
}

export default function RoomCard({ room, showBookButton = true }: RoomCardProps) {
  return (
    <div className="room-card flex flex-col h-full">
      <img
        src={room.image_url}
        alt={room.room_type}
        className="w-full aspect-[4/3] object-cover"
        loading="lazy"
      />
      <div className="flex flex-col flex-1 p-6 gap-3">
        <h3 className="text-lg font-semibold text-foreground">{room.room_type}</h3>
        <p className="text-sm text-muted-foreground flex-1">{room.description}</p>
        <p className="text-foreground font-semibold">
          ${room.price.toFixed(2)} <span className="text-sm font-normal text-muted-foreground">/ night</span>
        </p>
        {showBookButton && (
          <Link to={`/book/${room.id}`}>
            <Button className="w-full mt-1">Book {room.room_type}</Button>
          </Link>
        )}
      </div>
    </div>
  );
}
