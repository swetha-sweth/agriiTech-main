import DashboardLayout from "@/components/DashboardLayout";
import { useState } from "react";

const cropYieldData: Record<string, { yieldPerAcre: number; pricePerQuintal: number }> = {
  Rice: { yieldPerAcre: 20, pricePerQuintal: 2150 },
  Wheat: { yieldPerAcre: 18, pricePerQuintal: 2400 },
  Cotton: { yieldPerAcre: 8, pricePerQuintal: 6800 },
  Tomato: { yieldPerAcre: 80, pricePerQuintal: 1500 },
  Sugarcane: { yieldPerAcre: 350, pricePerQuintal: 310 },
  Potato: { yieldPerAcre: 100, pricePerQuintal: 1200 },
};

const ProfitCalculator = () => {
  const [crop, setCrop] = useState("");
  const [landSize, setLandSize] = useState("");
  const [seedCost, setSeedCost] = useState("");
  const [fertCost, setFertCost] = useState("");
  const [laborCost, setLaborCost] = useState("");
  const [result, setResult] = useState<null | { yield: number; income: number; totalCost: number; profit: number }>(null);

  const calculate = () => {
    if (!crop || !landSize) return;
    const data = cropYieldData[crop];
    if (!data) return;
    const acres = parseFloat(landSize) || 0;
    const seed = parseFloat(seedCost) || 0;
    const fert = parseFloat(fertCost) || 0;
    const labor = parseFloat(laborCost) || 0;
    const estYield = data.yieldPerAcre * acres;
    const income = estYield * data.pricePerQuintal;
    const totalCost = seed + fert + labor;
    setResult({ yield: estYield, income, totalCost, profit: income - totalCost });
  };

  return (
    <DashboardLayout>
      <h1 className="font-heading text-3xl font-bold text-foreground mb-6">Farm Profit Calculator</h1>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card border rounded-2xl p-6">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Enter Details</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Crop Type</label>
              <select value={crop} onChange={(e) => setCrop(e.target.value)} className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="">Select crop...</option>
                {Object.keys(cropYieldData).map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Land Size (acres)</label>
              <input type="number" value={landSize} onChange={(e) => setLandSize(e.target.value)} className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. 5" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Seed Cost (₹)</label>
              <input type="number" value={seedCost} onChange={(e) => setSeedCost(e.target.value)} className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. 5000" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Fertilizer Cost (₹)</label>
              <input type="number" value={fertCost} onChange={(e) => setFertCost(e.target.value)} className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. 8000" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Labor Cost (₹)</label>
              <input type="number" value={laborCost} onChange={(e) => setLaborCost(e.target.value)} className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. 15000" />
            </div>
            <button onClick={calculate} className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
              Calculate Profit
            </button>
          </div>
        </div>

        {result && (
          <div className="bg-card border rounded-2xl p-6">
            <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Results</h3>
            <div className="space-y-4">
              <div className="bg-muted rounded-xl p-4">
                <p className="text-xs text-muted-foreground">Estimated Yield</p>
                <p className="text-2xl font-bold text-foreground">{result.yield} quintals</p>
              </div>
              <div className="bg-muted rounded-xl p-4">
                <p className="text-xs text-muted-foreground">Expected Income</p>
                <p className="text-2xl font-bold text-foreground">₹{result.income.toLocaleString()}</p>
              </div>
              <div className="bg-muted rounded-xl p-4">
                <p className="text-xs text-muted-foreground">Total Investment</p>
                <p className="text-2xl font-bold text-foreground">₹{result.totalCost.toLocaleString()}</p>
              </div>
              <div className={`rounded-xl p-4 ${result.profit >= 0 ? "bg-green-50" : "bg-red-50"}`}>
                <p className="text-xs text-muted-foreground">Net {result.profit >= 0 ? "Profit" : "Loss"}</p>
                <p className={`text-3xl font-bold ${result.profit >= 0 ? "text-green-700" : "text-red-700"}`}>
                  ₹{Math.abs(result.profit).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ProfitCalculator;
