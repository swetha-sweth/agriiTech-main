import DashboardLayout from "@/components/DashboardLayout";
import { useState } from "react";

const soilTypes = ["Sandy", "Clay", "Loamy", "Black", "Red", "Alluvial"];

const FertilizerRecommendation = () => {
  const [nitrogen, setNitrogen] = useState("");
  const [phosphorus, setPhosphorus] = useState("");
  const [potassium, setPotassium] = useState("");
  const [soil, setSoil] = useState("");
  const [result, setResult] = useState<null | { fertilizer: string; quantity: string; timing: string }[]>(null);

  const recommend = () => {
    const n = parseFloat(nitrogen) || 0;
    const p = parseFloat(phosphorus) || 0;
    const k = parseFloat(potassium) || 0;
    const recs: { fertilizer: string; quantity: string; timing: string }[] = [];

    if (n < 280) recs.push({ fertilizer: "Urea (46% N)", quantity: `${Math.round((280 - n) * 2.17)} kg/hectare`, timing: "Apply in 2-3 split doses: at sowing, tillering, and panicle initiation" });
    if (p < 22) recs.push({ fertilizer: "DAP (46% P₂O₅)", quantity: `${Math.round((22 - p) * 3.6)} kg/hectare`, timing: "Apply full dose as basal at time of sowing" });
    if (k < 280) recs.push({ fertilizer: "MOP (60% K₂O)", quantity: `${Math.round((280 - k) * 1.67)} kg/hectare`, timing: "Apply 50% basal + 50% at flowering stage" });

    if (recs.length === 0) recs.push({ fertilizer: "No additional fertilizer needed", quantity: "Soil NPK levels are adequate", timing: "Monitor regularly" });

    setResult(recs);
  };

  return (
    <DashboardLayout>
      <h1 className="font-heading text-3xl font-bold text-foreground mb-6">Smart Fertilizer Recommendation</h1>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card border rounded-2xl p-6">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Soil NPK Values</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Nitrogen (N) – kg/ha</label>
              <input type="number" value={nitrogen} onChange={(e) => setNitrogen(e.target.value)} className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. 200" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Phosphorus (P) – kg/ha</label>
              <input type="number" value={phosphorus} onChange={(e) => setPhosphorus(e.target.value)} className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. 15" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Potassium (K) – kg/ha</label>
              <input type="number" value={potassium} onChange={(e) => setPotassium(e.target.value)} className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. 180" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Soil Type</label>
              <select value={soil} onChange={(e) => setSoil(e.target.value)} className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="">Select soil type...</option>
                {soilTypes.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <button onClick={recommend} className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
              Get Recommendation
            </button>
          </div>
        </div>

        {result && (
          <div className="space-y-4">
            {result.map((r, i) => (
              <div key={i} className="bg-card border rounded-2xl p-6">
                <h3 className="font-heading text-lg font-semibold text-foreground">{r.fertilizer}</h3>
                <div className="mt-3 space-y-2">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Quantity</p>
                    <p className="text-sm text-foreground">{r.quantity}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Timing</p>
                    <p className="text-sm text-foreground">{r.timing}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default FertilizerRecommendation;
