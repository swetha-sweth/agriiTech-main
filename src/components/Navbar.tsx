import { Link } from "react-router-dom";
import { Leaf, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="font-heading text-xl font-bold text-primary">AgriTech</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Home</Link>
          <a href="#about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">About</a>
          <a href="#features" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Services</a>
          <a href="#team" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Team</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/login" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Login</Link>
          <Link to="/signup" className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity">
            Get Started
          </Link>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-b px-4 py-4 space-y-3">
          <Link to="/" className="block text-sm font-medium text-foreground" onClick={() => setOpen(false)}>Home</Link>
          <a href="#about" className="block text-sm font-medium text-foreground" onClick={() => setOpen(false)}>About</a>
          <a href="#features" className="block text-sm font-medium text-foreground" onClick={() => setOpen(false)}>Services</a>
          <a href="#team" className="block text-sm font-medium text-foreground" onClick={() => setOpen(false)}>Team</a>
          <Link to="/login" className="block text-sm font-medium text-foreground" onClick={() => setOpen(false)}>Login</Link>
          <Link to="/signup" className="block bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-semibold text-center" onClick={() => setOpen(false)}>Get Started</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
