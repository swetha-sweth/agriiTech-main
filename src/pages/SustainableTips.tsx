import DashboardLayout from "@/components/DashboardLayout";
import { useState } from "react";
import { Leaf, Droplets, RotateCcw, Bug } from "lucide-react";

type Tip = { title: string; desc: string; details: string[] };

const categories: { key: string; label: string; icon: React.ElementType; tips: Tip[] }[] = [
  {
    key: "organic", label: "Organic Farming", icon: Leaf, tips: [
      { title: "Composting", desc: "Convert farm waste into nutrient-rich compost.", details: ["Collect crop residues, animal manure, kitchen waste", "Layer green (nitrogen) and brown (carbon) materials", "Turn pile every 2 weeks, keep moist", "Ready in 2-3 months"] },
      { title: "Green Manuring", desc: "Grow nitrogen-fixing crops to improve soil.", details: ["Grow dhaincha, sunhemp, or cowpea before main crop", "Plough into soil at flowering stage", "Adds 20-30 kg nitrogen per hectare", "Improves soil structure and water retention"] },
      { title: "Vermicomposting", desc: "Use earthworms to produce high-quality manure.", details: ["Set up vermicompost beds with cow dung base", "Add Eisenia fetida (red wiggler) worms", "Feed with semi-decomposed organic waste", "Harvest vermicompost every 45-60 days"] },
    ]
  },
  {
    key: "water", label: "Water Conservation", icon: Droplets, tips: [
      { title: "Drip Irrigation", desc: "Save up to 60% water with targeted delivery.", details: ["Install drip lines along crop rows", "Use timer for automated scheduling", "Reduces weed growth and disease", "Government subsidy available (50-90%)"] },
      { title: "Mulching", desc: "Cover soil to reduce evaporation.", details: ["Use straw, dried leaves, or plastic mulch", "Apply 3-4 inch layer around plants", "Reduces water loss by 25-30%", "Controls weeds and regulates soil temperature"] },
      { title: "Rainwater Harvesting", desc: "Collect and store monsoon water for dry season.", details: ["Build farm ponds with polyethylene lining", "Install rooftop collection systems", "Use stored water for supplemental irrigation", "MGNREGA support available for farm ponds"] },
    ]
  },
  {
    key: "rotation", label: "Crop Rotation", icon: RotateCcw, tips: [
      { title: "Rice-Wheat System", desc: "Classic rotation for Indo-Gangetic plains.", details: ["Kharif: Rice (June-Oct)", "Rabi: Wheat (Nov-Apr)", "Include one legume every 3rd year", "Maintains soil health and breaks disease cycles"] },
      { title: "Cotton-Chickpea", desc: "Profitable rotation for black soil regions.", details: ["Kharif: Cotton (June-Nov)", "Rabi: Chickpea (Nov-Mar)", "Chickpea fixes nitrogen for next cotton crop", "Reduces need for nitrogen fertilizers by 25%"] },
    ]
  },
  {
    key: "pest", label: "Natural Pest Control", icon: Bug, tips: [
      { title: "Neem-based Solutions", desc: "Use neem oil and neem cake for pest control.", details: ["Neem oil spray (3-5 ml/liter water) for sucking pests", "Neem cake in soil controls root grubs", "Apply in evening to avoid sunburn on leaves", "Effective against 200+ pest species"] },
      { title: "Companion Planting", desc: "Use beneficial plant combinations.", details: ["Marigold borders repel nematodes", "Basil near tomatoes deters whiteflies", "Garlic interplanting reduces aphids", "Sunflowers attract predatory insects"] },
      { title: "Pheromone Traps", desc: "Species-specific pest monitoring and control.", details: ["Install 5-8 traps per acre", "Replace lures every 3-4 weeks", "Effective for bollworm, fruit fly, stem borer", "Use to monitor pest levels and time sprays"] },
    ]
  },
];

const SustainableTips = () => {
  const [activeCategory, setActiveCategory] = useState("organic");
  const [seasonFilter, setSeasonFilter] = useState("all");

  const active = categories.find((c) => c.key === activeCategory);

  return (
    <DashboardLayout>
      <h1 className="font-heading text-3xl font-bold text-foreground mb-6">Sustainable Farming Tips</h1>

      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => setActiveCategory(c.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === c.key ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-secondary"
            }`}
          >
            <c.icon className="h-4 w-4" />
            {c.label}
          </button>
        ))}
      </div>

      <div className="flex gap-2 mb-6">
        {["all", "kharif", "rabi", "zaid"].map((s) => (
          <button
            key={s}
            onClick={() => setSeasonFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${
              seasonFilter === s ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
            }`}
          >
            {s === "all" ? "All Seasons" : s}
          </button>
        ))}
      </div>

      {active && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {active.tips.map((tip) => (
            <div key={tip.title} className="bg-card border rounded-2xl p-6">
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{tip.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{tip.desc}</p>
              <ul className="space-y-2">
                {tip.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                    <span className="text-primary mt-1">•</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default SustainableTips;
