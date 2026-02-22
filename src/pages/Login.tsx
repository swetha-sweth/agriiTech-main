import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Leaf, Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Get stored user from signup or use defaults
    const storedUser = localStorage.getItem("agritech_user");
    if (storedUser) {
      // User exists — just log them in
      localStorage.setItem("agritech_logged_in", "true");
    } else {
      // No signup yet — create a default user from login email
      const user = { name: email.split("@")[0], email, phone: "", location: "" };
      localStorage.setItem("agritech_user", JSON.stringify(user));
      localStorage.setItem("agritech_logged_in", "true");
    }
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-card rounded-2xl border p-8 shadow-sm">
        <div className="flex items-center gap-2 justify-center mb-8">
          <Leaf className="h-7 w-7 text-primary" />
          <span className="font-heading text-2xl font-bold text-primary">AgriTech</span>
        </div>
        <h2 className="font-heading text-2xl font-bold text-center text-foreground mb-2">Welcome Back</h2>
        <p className="text-sm text-muted-foreground text-center mb-8">Login to access your farm dashboard</p>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="farmer@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Password</label>
            <div className="relative">
              <input type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary pr-10" placeholder="••••••••" />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <button type="submit" className="block w-full bg-primary text-primary-foreground py-2.5 rounded-lg text-sm font-semibold text-center hover:opacity-90 transition-opacity">
            Login
          </button>
        </form>
        <p className="text-sm text-center text-muted-foreground mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-primary font-semibold hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
