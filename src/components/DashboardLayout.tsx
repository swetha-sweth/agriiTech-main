import { Link, useLocation } from "react-router-dom";
import { 
  Leaf, Cloud, Bug, TrendingUp, Calculator, FlaskConical, 
  Landmark, Sprout, User, LogOut, LayoutDashboard 
} from "lucide-react";

const sidebarLinks = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/dashboard/weather", label: "Weather", icon: Cloud },
  { to: "/dashboard/crop-disease", label: "Crop Disease", icon: Bug },
  { to: "/dashboard/market-prices", label: "Market Prices", icon: TrendingUp },
  { to: "/dashboard/profit-calculator", label: "Profit Calculator", icon: Calculator },
  { to: "/dashboard/fertilizer", label: "Fertilizer", icon: FlaskConical },
  { to: "/dashboard/schemes", label: "Gov Schemes", icon: Landmark },
  { to: "/dashboard/sustainable", label: "Sustainable Tips", icon: Sprout },
  { to: "/dashboard/profile", label: "Profile", icon: User },
];

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen">
      <aside className="hidden md:flex flex-col w-64 bg-sidebar text-sidebar-foreground">
        <div className="flex items-center gap-2 px-6 py-5 border-b border-sidebar-border">
          <Leaf className="h-6 w-6 text-sidebar-primary" />
          <span className="font-heading text-xl font-bold">AgriTech</span>
        </div>
        <nav className="flex-1 py-4 space-y-1 px-3">
          {sidebarLinks.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                }`}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="px-3 pb-4">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Link>
        </div>
      </aside>

      <main className="flex-1 bg-muted/30">
        {/* Mobile top bar */}
        <div className="md:hidden flex items-center gap-2 px-4 py-3 bg-primary text-primary-foreground">
          <Leaf className="h-5 w-5" />
          <span className="font-heading text-lg font-bold">AgriTech</span>
        </div>
        {/* Mobile nav */}
        <div className="md:hidden flex overflow-x-auto gap-1 px-2 py-2 bg-background border-b">
          {sidebarLinks.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                <link.icon className="h-3 w-3" />
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="p-4 md:p-8">{children}</div>
      </main>
    </div>
  );
};

export default DashboardLayout;
