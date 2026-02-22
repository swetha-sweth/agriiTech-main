import DashboardLayout from "@/components/DashboardLayout";
import { useState, useRef } from "react";
import { Upload, ShieldAlert, ImageIcon } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const crops = ["Rice", "Wheat", "Cotton", "Tomato", "Potato", "Sugarcane"];

type DiseaseResult = {
  status: "danger" | "warning";
  name: string;
  confidence: number;
  causes: string;
  prevention: string;
  pesticides: { name: string; dosage: string; method: string; interval: string }[];
  severity: { label: string; value: number }[];
};

const diseaseDB: Record<string, DiseaseResult[]> = {
  Rice: [
    {
      status: "danger", name: "Blast Disease", confidence: 87,
      causes: "Caused by Magnaporthe oryzae fungus. Favoured by high humidity, excess nitrogen, and poor drainage.",
      prevention: "Use resistant varieties (e.g., CO-51), avoid excess nitrogen, ensure proper spacing, treat seeds with fungicide.",
      pesticides: [
        { name: "Tricyclazole 75% WP", dosage: "0.6 g/liter water", method: "Foliar spray", interval: "Spray at tillering and panicle initiation" },
        { name: "Isoprothiolane 40% EC", dosage: "1.5 ml/liter water", method: "Foliar spray", interval: "2 sprays at 15-day intervals" },
        { name: "Carbendazim 50% WP", dosage: "1 g/liter water", method: "Foliar spray", interval: "Spray at first symptoms, repeat after 10 days" },
      ],
      severity: [{ label: "Infected", value: 35 }, { label: "At Risk", value: 25 }, { label: "Healthy", value: 40 }],
    },
    {
      status: "warning", name: "Brown Spot", confidence: 72,
      causes: "Caused by Bipolaris oryzae. Common in nutrient-deficient soils. Brown oval lesions on leaves.",
      prevention: "Balanced fertilization, proper water management, seed treatment with fungicide, use resistant varieties.",
      pesticides: [
        { name: "Mancozeb 75% WP", dosage: "2.5 g/liter water", method: "Foliar spray", interval: "3 sprays at 10-day intervals" },
        { name: "Carbendazim 50% WP", dosage: "1 g/liter water", method: "Foliar spray", interval: "Spray at first symptoms" },
      ],
      severity: [{ label: "Infected", value: 20 }, { label: "At Risk", value: 35 }, { label: "Healthy", value: 45 }],
    },
  ],
  Wheat: [
    {
      status: "danger", name: "Rust Disease (Yellow/Brown)", confidence: 82,
      causes: "Caused by Puccinia species. Wind-borne spores spread rapidly in cool, humid conditions.",
      prevention: "Plant resistant varieties, early sowing, remove alternate hosts, avoid late irrigation.",
      pesticides: [
        { name: "Propiconazole 25% EC", dosage: "1 ml/liter water", method: "Foliar spray", interval: "Spray at flag leaf stage, repeat after 15 days" },
        { name: "Tebuconazole 25.9% EC", dosage: "1 ml/liter water", method: "Foliar spray", interval: "1-2 sprays at 15-day intervals" },
      ],
      severity: [{ label: "Infected", value: 40 }, { label: "At Risk", value: 30 }, { label: "Healthy", value: 30 }],
    },
  ],
  Cotton: [
    {
      status: "danger", name: "Boll Rot & Bacterial Blight", confidence: 78,
      causes: "Multiple fungi/bacteria. Triggered by excessive moisture and close spacing.",
      prevention: "Proper spacing, good drainage, avoid late-season irrigation, seed treatment.",
      pesticides: [
        { name: "Copper Oxychloride 50% WP", dosage: "2.5 g/liter water", method: "Foliar spray", interval: "Spray at first symptoms, 3 sprays at 10-day intervals" },
        { name: "Carbendazim 50% WP", dosage: "1 g/liter water", method: "Foliar spray", interval: "Spray at boll formation stage" },
      ],
      severity: [{ label: "Infected", value: 30 }, { label: "At Risk", value: 35 }, { label: "Healthy", value: 35 }],
    },
  ],
  Tomato: [
    {
      status: "danger", name: "Early Blight", confidence: 91,
      causes: "Caused by Alternaria solani. Warm, humid conditions promote rapid spread. Dark concentric rings on leaves.",
      prevention: "Crop rotation (3 years), remove infected plants, mulching, use resistant varieties, proper staking.",
      pesticides: [
        { name: "Mancozeb 75% WP", dosage: "2.5 g/liter water", method: "Foliar spray", interval: "Start at first symptoms, 4-5 sprays at 10-day intervals" },
        { name: "Chlorothalonil 75% WP", dosage: "2 g/liter water", method: "Foliar spray", interval: "Spray every 7-10 days during humid weather" },
        { name: "Azoxystrobin 23% SC", dosage: "1 ml/liter water", method: "Foliar spray", interval: "Alternate with Mancozeb, 2-3 sprays" },
      ],
      severity: [{ label: "Infected", value: 45 }, { label: "At Risk", value: 20 }, { label: "Healthy", value: 35 }],
    },
  ],
  Potato: [
    {
      status: "danger", name: "Late Blight", confidence: 89,
      causes: "Caused by Phytophthora infestans. Requires cool, moist conditions. Water-soaked lesions on leaves.",
      prevention: "Resistant varieties, proper drainage, avoid overhead irrigation, destroy infected crop debris.",
      pesticides: [
        { name: "Metalaxyl + Mancozeb (Ridomil Gold)", dosage: "2.5 g/liter water", method: "Foliar spray", interval: "First spray at 45 days, repeat 3-4 times at 10-day intervals" },
        { name: "Cymoxanil 8% + Mancozeb 64% WP", dosage: "3 g/liter water", method: "Foliar spray", interval: "Spray at first symptoms, 3 sprays at 7-day intervals" },
      ],
      severity: [{ label: "Infected", value: 50 }, { label: "At Risk", value: 25 }, { label: "Healthy", value: 25 }],
    },
  ],
  Sugarcane: [
    {
      status: "danger", name: "Red Rot", confidence: 85,
      causes: "Caused by Colletotrichum falcatum. Spread through infected setts and soil. Reddening of internal tissue.",
      prevention: "Use disease-free seed material, hot water treatment (50°C for 2 hrs), resistant varieties.",
      pesticides: [
        { name: "Carbendazim 50% WP (sett treatment)", dosage: "2 g/liter water — soak setts for 15 min", method: "Sett dip treatment", interval: "Before planting" },
        { name: "Thiophanate-methyl 70% WP", dosage: "1 g/liter water", method: "Foliar spray + soil drench", interval: "Apply at early symptoms" },
      ],
      severity: [{ label: "Infected", value: 38 }, { label: "At Risk", value: 22 }, { label: "Healthy", value: 40 }],
    },
  ],
};

const PIE_COLORS = ["hsl(0 70% 55%)", "hsl(42 87% 55%)", "hsl(152 44% 40%)"];

const CropDisease = () => {
  const [selectedCrop, setSelectedCrop] = useState("");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [result, setResult] = useState<DiseaseResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setUploadedImage(ev.target?.result as string);
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const analyze = () => {
    if (!selectedCrop || !uploadedImage) return;
    setAnalyzing(true);
    setTimeout(() => {
      const entries = diseaseDB[selectedCrop];
      if (entries) {
        const dangerResult = entries.find((e) => e.status === "danger") || entries[0];
        setResult(dangerResult);
      }
      setAnalyzing(false);
    }, 1500);
  };

  return (
    <DashboardLayout>
      <h1 className="font-heading text-3xl font-bold text-foreground mb-6">Crop Disease Detection</h1>

      {/* Upload & Select Section */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Image Upload */}
        <div className="bg-card border rounded-2xl p-6">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Upload Crop Image</h3>
          <input type="file" ref={fileRef} accept="image/*" onChange={handleUpload} className="hidden" />

          {uploadedImage ? (
            <div className="relative">
              <img src={uploadedImage} alt="Uploaded crop" className="w-full h-56 object-cover rounded-xl" />
              <button
                onClick={() => fileRef.current?.click()}
                className="absolute bottom-3 right-3 bg-background/80 backdrop-blur text-foreground px-3 py-1.5 rounded-lg text-xs font-medium border hover:bg-background transition-colors"
              >
                Change Image
              </button>
            </div>
          ) : (
            <button
              onClick={() => fileRef.current?.click()}
              className="w-full h-56 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-3 text-muted-foreground hover:border-primary hover:text-primary transition-colors"
            >
              <Upload className="h-10 w-10" />
              <span className="text-sm font-medium">Click to upload crop image</span>
              <span className="text-xs">JPG, PNG up to 10MB</span>
            </button>
          )}
        </div>

        {/* Crop Selection & Analyze */}
        <div className="bg-card border rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Select Crop & Analyze</h3>
            <label className="block text-sm font-medium text-foreground mb-2">Crop Type</label>
            <select
              value={selectedCrop}
              onChange={(e) => { setSelectedCrop(e.target.value); setResult(null); }}
              className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Choose a crop...</option>
              {crops.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <button
            onClick={analyze}
            disabled={!selectedCrop || !uploadedImage || analyzing}
            className="mt-6 w-full bg-primary text-primary-foreground py-3 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {analyzing ? (
              <>
                <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <ImageIcon className="h-4 w-4" />
                Analyze Image
              </>
            )}
          </button>
        </div>
      </div>

      {/* Results — always shows risk */}
      {result && (
        <div className="space-y-6 animate-fade-in">
          {/* Status Banner — always danger/warning */}
          <div className="rounded-2xl p-6 flex items-start gap-4 bg-red-50 border border-red-200">
            <ShieldAlert className="h-8 w-8 text-red-600 mt-1 flex-shrink-0" />
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="font-heading text-2xl font-bold text-red-800">
                  {result.status === "danger" ? "Disease Detected ⚠️" : "Risk Warning ⚠️"}
                </h2>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-200 text-red-800">
                  {result.confidence}% Confidence
                </span>
              </div>
              <p className="text-lg font-semibold mt-1 text-red-700">{result.name}</p>
              <p className="text-sm mt-2 text-red-700/80">{result.causes}</p>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Pie Chart - Severity */}
            <div className="bg-card border rounded-2xl p-6">
              <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Crop Health Breakdown</h3>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={result.severity} dataKey="value" nameKey="label" cx="50%" cy="50%" outerRadius={80} innerRadius={45} paddingAngle={3} label={({ label, value }) => `${label}: ${value}%`}>
                    {result.severity.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-4 mt-2">
                {result.severity.map((s, i) => (
                  <div key={s.label} className="flex items-center gap-1.5 text-xs">
                    <span className="w-3 h-3 rounded-full" style={{ background: PIE_COLORS[i] }} />
                    {s.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Bar Chart - Pesticide effectiveness */}
            <div className="bg-card border rounded-2xl p-6">
              <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Pesticide Effectiveness</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={result.pesticides.map((p, i) => ({ name: `P${i + 1}`, effectiveness: 70 + Math.floor(Math.random() * 25), label: p.name.split(" ")[0] }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(80 15% 88%)" />
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="effectiveness" fill="hsl(152 44% 30%)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Prevention */}
          <div className="bg-secondary rounded-2xl p-6">
            <h3 className="font-heading text-lg font-semibold text-secondary-foreground mb-2">Prevention & Care</h3>
            <p className="text-sm text-muted-foreground">{result.prevention}</p>
          </div>

          {/* Pesticide Recommendations Table */}
          <div className="bg-card border rounded-2xl p-6">
            <h3 className="font-heading text-lg font-semibold text-foreground mb-4">💊 Pesticide Recommendations</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Pesticide</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Dosage</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Method</th>
                    <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Timing / Interval</th>
                  </tr>
                </thead>
                <tbody>
                  {result.pesticides.map((p, i) => (
                    <tr key={i} className="border-b last:border-0">
                      <td className="py-3 px-4 font-medium text-foreground">{p.name}</td>
                      <td className="py-3 px-4 text-foreground">{p.dosage}</td>
                      <td className="py-3 px-4 text-foreground">{p.method}</td>
                      <td className="py-3 px-4 text-muted-foreground">{p.interval}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default CropDisease;
