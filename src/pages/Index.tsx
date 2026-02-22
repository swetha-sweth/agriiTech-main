import Navbar from "@/components/Navbar";
import heroFarm from "@/assets/hero-farm.jpg";
import farmerPortrait from "@/assets/farmer-portrait.jpg";
import smartFarming from "@/assets/smart-farming.jpg";
import cropField from "@/assets/crop-field.jpg";
import { Link } from "react-router-dom";
import { 
  Cloud, Bug, TrendingUp, Calculator, FlaskConical, 
  Landmark, Sprout, ArrowRight, Users 
} from "lucide-react";

const features = [
  { icon: Cloud, title: "Weather Dashboard", desc: "Real-time weather data with 7-day forecasts and rain alerts for your farm." },
  { icon: Bug, title: "Crop Disease Info", desc: "Identify crop diseases and get prevention methods and pesticide recommendations." },
  { icon: TrendingUp, title: "Market Prices", desc: "Live market prices, trends, and best market suggestions for your crops." },
  { icon: Calculator, title: "Profit Calculator", desc: "Calculate estimated yield, income, and net profit for your farm." },
  { icon: FlaskConical, title: "Fertilizer Guide", desc: "Smart fertilizer recommendations based on your soil's NPK levels." },
  { icon: Landmark, title: "Government Schemes", desc: "Access PM Kisan, Fasal Bima Yojana and other farmer welfare schemes." },
  { icon: Sprout, title: "Sustainable Farming", desc: "Organic farming guides, water conservation, and crop rotation tips." },
];

const team = [
  { name: "B K Swetha", role: "Team Leader" },
  { name: "Kannika", role: "Developer" },
  { name: "Bhumika K", role: "Developer" },
  { name: "Drakshayini U", role: "Developer" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroFarm} alt="Farm landscape" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="relative container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-primary-foreground leading-tight max-w-3xl">
            Modern Farming{" "}
            <em className="italic text-accent">Made Easy</em>
          </h1>
          <p className="mt-6 text-primary-foreground/80 max-w-xl text-lg">
            Practical digital tools and expert guidance to support farmers every season. 
            Data-driven insights and expert support for modern agriculture.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground px-7 py-3 rounded-full font-semibold hover:bg-primary-foreground/10 transition-colors"
            >
              Explore Services
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4">
          <p className="text-sm text-muted-foreground tracking-widest uppercase mb-4">About us</p>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground leading-tight">
                Where Farming{" "}
                <br />
                Meets <em className="italic">Technology</em>
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                AGRITECH is a smart farming assistant built exclusively for farmers. We combine 
                agricultural expertise with modern digital tools to help farmers make better crop 
                decisions, monitor weather, check market prices, calculate profits, improve soil 
                health, and access government schemes — all in one platform.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our mission is to empower every farmer with practical, data-driven guidance for 
                everyday farming decisions. Built with the MERN stack, AGRITECH provides a clean, 
                minimal, and professional experience.
              </p>
              <Link
                to="/signup"
                className="mt-8 inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                More About Us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src={farmerPortrait} alt="Farmer" className="rounded-2xl object-cover h-64 w-full" />
              <img src={smartFarming} alt="Smart farming" className="rounded-2xl object-cover h-64 w-full mt-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground">
              Digital Farming{" "}
              <em className="italic">Solutions</em>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Helping farmers with expert guidance, smart tools, and real-time insights.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-card rounded-2xl p-6 border hover:shadow-lg transition-shadow group"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <f.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Smart Farming{" "}
            <em className="italic">Advantages</em>
          </h2>
          <p className="text-primary-foreground/70 max-w-md mb-12">
            Helping farmers save time, increase yield, and make smarter decisions with our digital solutions.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="rounded-2xl overflow-hidden">
              <img src={cropField} alt="Higher yield" className="w-full h-48 object-cover rounded-2xl" />
              <h3 className="font-heading text-xl italic mt-4">Higher Yield</h3>
              <p className="text-sm text-primary-foreground/70 mt-2">Get crop guidance to maximize production every season.</p>
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img src={smartFarming} alt="Time saving" className="w-full h-48 object-cover rounded-2xl" />
              <h3 className="font-heading text-xl italic mt-4">Time Saving</h3>
              <p className="text-sm text-primary-foreground/70 mt-2">Digital tools help monitor farm data easily and efficiently.</p>
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img src={farmerPortrait} alt="Better decisions" className="w-full h-48 object-cover rounded-2xl" />
              <h3 className="font-heading text-xl italic mt-4">Better Decisions</h3>
              <p className="text-sm text-primary-foreground/70 mt-2">Data-driven insights for every farming decision you make.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Our <em className="italic">Team</em>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-12">
            The passionate people behind AGRITECH – dedicated to empowering farmers.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="bg-card border rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="font-heading text-xl font-bold mb-2">AgriTech</p>
          <p className="text-sm text-primary-foreground/60">Smart Farming Assistant — Built with ❤️ for Farmers</p>
          <p className="text-xs text-primary-foreground/40 mt-4">© 2026 AgriTech. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
