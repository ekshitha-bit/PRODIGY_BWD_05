export default function Footer() {
  return (
    <footer className="border-t bg-card py-8 mt-auto">
      <div className="hotel-container text-center">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Serene Stays. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
