import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="hotel-container flex h-16 items-center justify-between">
        {/* Brand */}
        <Link to="/" className="text-xl font-bold tracking-tight text-foreground">
          Serene Stays
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1 sm:gap-2">
          <Link to="/">
            <Button variant="ghost" size="sm">Home</Button>
          </Link>
          <Link to="/rooms">
            <Button variant="ghost" size="sm">Rooms</Button>
          </Link>

          {user ? (
            <>
              <Link to="/bookings">
                <Button variant="ghost" size="sm">My Bookings</Button>
              </Link>
              <span className="hidden sm:inline text-sm text-muted-foreground px-2">
                Hi, {user.name}
              </span>
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Register</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
