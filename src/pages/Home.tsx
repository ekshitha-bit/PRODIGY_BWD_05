import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/lib/store";
import heroImage from "@/assets/hero-hotel.jpg";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[480px] sm:h-[540px] flex items-center justify-center overflow-hidden">
        <img
          src={heroImage}
          alt="Luxury hotel resort at sunset"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary-foreground leading-tight">
            Find Your Perfect Stay
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-primary-foreground/80 max-w-lg mx-auto">
            Book with us for an unforgettable experience.
          </p>
          <Link to="/rooms">
            <Button size="lg" className="mt-8 px-8 py-3 text-base">
              Explore Rooms
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="hotel-container py-16 sm:py-20">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-10">
          Featured Rooms
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.slice(0, 3).map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </section>
    </>
  );
}
