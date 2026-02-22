import DashboardLayout from "@/components/DashboardLayout";
import { Link } from "react-router-dom";
import { Cloud, Bug, TrendingUp, Calculator, FlaskConical, Landmark, Sprout, ArrowRight } from "lucide-react";

const cards = [
  { to: "/dashboard/weather", icon: Cloud, title: "Weather", desc: "Current conditions & forecast", color: "bg-blue-50 text-blue-600" },
  { to: "/dashboard/crop-disease", icon: Bug, title: "Crop Disease", desc: "Identify & prevent diseases", color: "bg-red-50 text-red-600" },
  { to: "/dashboard/market-prices", icon: TrendingUp, title: "Market Prices", desc: "Live crop market rates", color: "bg-green-50 text-green-600" },
  { to: "/dashboard/profit-calculator", icon: Calculator, title: "Profit Calculator", desc: "Estimate your farm profit", color: "bg-amber-50 text-amber-600" },
  { to: "/dashboard/fertilizer", icon: FlaskConical, title: "Fertilizer Guide", desc: "Smart NPK recommendations", color: "bg-purple-50 text-purple-600" },
  { to: "/dashboard/schemes", icon: Landmark, title: "Gov Schemes", desc: "PM Kisan & more", color: "bg-indigo-50 text-indigo-600" },
  { to: "/dashboard/sustainable", icon: Sprout, title: "Sustainable Tips", desc: "Organic & eco-friendly", color: "bg-emerald-50 text-emerald-600" },
];

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-foreground">Welcome, Farmer! 🌾</h1>
        <p className="text-muted-foreground mt-1">Access all your smart farming tools below.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {cards.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            className="bg-card border rounded-2xl p-5 hover:shadow-lg transition-shadow group"
          >
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${c.color}`}>
              <c.icon className="h-5 w-5" />
            </div>
            <h3 className="font-heading font-semibold text-foreground">{c.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{c.desc}</p>
            <div className="mt-3 flex items-center gap-1 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              Open <ArrowRight className="h-3 w-3" />
            </div>
          </Link>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
