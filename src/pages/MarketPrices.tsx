import DashboardLayout from "@/components/DashboardLayout";
import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const priceData: Record<string, Record<string, { today: number; yesterday: number; trend: { date: string; price: number }[]; bestMarket: string }>> = {
  Rice: {
    Karnataka: { today: 2150, yesterday: 2100, trend: [{ date: "Mon", price: 2050 }, { date: "Tue", price: 2080 }, { date: "Wed", price: 2100 }, { date: "Thu", price: 2090 }, { date: "Fri", price: 2120 }, { date: "Sat", price: 2100 }, { date: "Sun", price: 2150 }], bestMarket: "Hubli APMC" },
    Maharashtra: { today: 2200, yesterday: 2180, trend: [{ date: "Mon", price: 2100 }, { date: "Tue", price: 2120 }, { date: "Wed", price: 2150 }, { date: "Thu", price: 2160 }, { date: "Fri", price: 2170 }, { date: "Sat", price: 2180 }, { date: "Sun", price: 2200 }], bestMarket: "Pune APMC" },
    "Tamil Nadu": { today: 2300, yesterday: 2250, trend: [{ date: "Mon", price: 2180 }, { date: "Tue", price: 2200 }, { date: "Wed", price: 2220 }, { date: "Thu", price: 2240 }, { date: "Fri", price: 2250 }, { date: "Sat", price: 2250 }, { date: "Sun", price: 2300 }], bestMarket: "Thanjavur APMC" },
    "Andhra Pradesh": { today: 2180, yesterday: 2150, trend: [{ date: "Mon", price: 2080 }, { date: "Tue", price: 2100 }, { date: "Wed", price: 2120 }, { date: "Thu", price: 2130 }, { date: "Fri", price: 2140 }, { date: "Sat", price: 2150 }, { date: "Sun", price: 2180 }], bestMarket: "Guntur Market" },
    "West Bengal": { today: 2050, yesterday: 2020, trend: [{ date: "Mon", price: 1950 }, { date: "Tue", price: 1970 }, { date: "Wed", price: 1990 }, { date: "Thu", price: 2000 }, { date: "Fri", price: 2010 }, { date: "Sat", price: 2020 }, { date: "Sun", price: 2050 }], bestMarket: "Burdwan Mandi" },
    Punjab: { today: 2250, yesterday: 2220, trend: [{ date: "Mon", price: 2150 }, { date: "Tue", price: 2170 }, { date: "Wed", price: 2190 }, { date: "Thu", price: 2200 }, { date: "Fri", price: 2210 }, { date: "Sat", price: 2220 }, { date: "Sun", price: 2250 }], bestMarket: "Amritsar Mandi" },
    "Uttar Pradesh": { today: 2120, yesterday: 2090, trend: [{ date: "Mon", price: 2020 }, { date: "Tue", price: 2040 }, { date: "Wed", price: 2060 }, { date: "Thu", price: 2070 }, { date: "Fri", price: 2080 }, { date: "Sat", price: 2090 }, { date: "Sun", price: 2120 }], bestMarket: "Lucknow Mandi" },
  },
  Wheat: {
    Karnataka: { today: 2400, yesterday: 2350, trend: [{ date: "Mon", price: 2300 }, { date: "Tue", price: 2320 }, { date: "Wed", price: 2340 }, { date: "Thu", price: 2330 }, { date: "Fri", price: 2350 }, { date: "Sat", price: 2350 }, { date: "Sun", price: 2400 }], bestMarket: "Belgaum Market" },
    "Uttar Pradesh": { today: 2500, yesterday: 2480, trend: [{ date: "Mon", price: 2400 }, { date: "Tue", price: 2420 }, { date: "Wed", price: 2450 }, { date: "Thu", price: 2460 }, { date: "Fri", price: 2470 }, { date: "Sat", price: 2480 }, { date: "Sun", price: 2500 }], bestMarket: "Lucknow Mandi" },
    Punjab: { today: 2550, yesterday: 2520, trend: [{ date: "Mon", price: 2450 }, { date: "Tue", price: 2470 }, { date: "Wed", price: 2490 }, { date: "Thu", price: 2500 }, { date: "Fri", price: 2510 }, { date: "Sat", price: 2520 }, { date: "Sun", price: 2550 }], bestMarket: "Ludhiana Mandi" },
    Haryana: { today: 2480, yesterday: 2460, trend: [{ date: "Mon", price: 2380 }, { date: "Tue", price: 2400 }, { date: "Wed", price: 2420 }, { date: "Thu", price: 2440 }, { date: "Fri", price: 2450 }, { date: "Sat", price: 2460 }, { date: "Sun", price: 2480 }], bestMarket: "Karnal Mandi" },
    "Madhya Pradesh": { today: 2450, yesterday: 2420, trend: [{ date: "Mon", price: 2350 }, { date: "Tue", price: 2370 }, { date: "Wed", price: 2390 }, { date: "Thu", price: 2400 }, { date: "Fri", price: 2410 }, { date: "Sat", price: 2420 }, { date: "Sun", price: 2450 }], bestMarket: "Indore Mandi" },
    Rajasthan: { today: 2420, yesterday: 2400, trend: [{ date: "Mon", price: 2320 }, { date: "Tue", price: 2340 }, { date: "Wed", price: 2360 }, { date: "Thu", price: 2370 }, { date: "Fri", price: 2380 }, { date: "Sat", price: 2400 }, { date: "Sun", price: 2420 }], bestMarket: "Jaipur Mandi" },
  },
  Cotton: {
    Karnataka: { today: 6800, yesterday: 6750, trend: [{ date: "Mon", price: 6600 }, { date: "Tue", price: 6650 }, { date: "Wed", price: 6700 }, { date: "Thu", price: 6720 }, { date: "Fri", price: 6730 }, { date: "Sat", price: 6750 }, { date: "Sun", price: 6800 }], bestMarket: "Raichur Market" },
    Gujarat: { today: 7100, yesterday: 7050, trend: [{ date: "Mon", price: 6900 }, { date: "Tue", price: 6940 }, { date: "Wed", price: 6970 }, { date: "Thu", price: 7000 }, { date: "Fri", price: 7020 }, { date: "Sat", price: 7050 }, { date: "Sun", price: 7100 }], bestMarket: "Rajkot APMC" },
    Maharashtra: { today: 6950, yesterday: 6900, trend: [{ date: "Mon", price: 6750 }, { date: "Tue", price: 6790 }, { date: "Wed", price: 6820 }, { date: "Thu", price: 6850 }, { date: "Fri", price: 6870 }, { date: "Sat", price: 6900 }, { date: "Sun", price: 6950 }], bestMarket: "Nagpur APMC" },
    "Andhra Pradesh": { today: 6850, yesterday: 6820, trend: [{ date: "Mon", price: 6680 }, { date: "Tue", price: 6710 }, { date: "Wed", price: 6740 }, { date: "Thu", price: 6770 }, { date: "Fri", price: 6790 }, { date: "Sat", price: 6820 }, { date: "Sun", price: 6850 }], bestMarket: "Adilabad Market" },
    Haryana: { today: 6900, yesterday: 6870, trend: [{ date: "Mon", price: 6720 }, { date: "Tue", price: 6750 }, { date: "Wed", price: 6780 }, { date: "Thu", price: 6810 }, { date: "Fri", price: 6840 }, { date: "Sat", price: 6870 }, { date: "Sun", price: 6900 }], bestMarket: "Sirsa Mandi" },
  },
  Tomato: {
    Karnataka: { today: 1800, yesterday: 1750, trend: [{ date: "Mon", price: 1600 }, { date: "Tue", price: 1650 }, { date: "Wed", price: 1680 }, { date: "Thu", price: 1700 }, { date: "Fri", price: 1720 }, { date: "Sat", price: 1750 }, { date: "Sun", price: 1800 }], bestMarket: "Kolar APMC" },
    Maharashtra: { today: 1900, yesterday: 1850, trend: [{ date: "Mon", price: 1700 }, { date: "Tue", price: 1740 }, { date: "Wed", price: 1770 }, { date: "Thu", price: 1800 }, { date: "Fri", price: 1820 }, { date: "Sat", price: 1850 }, { date: "Sun", price: 1900 }], bestMarket: "Nashik APMC" },
    "Andhra Pradesh": { today: 1750, yesterday: 1720, trend: [{ date: "Mon", price: 1580 }, { date: "Tue", price: 1610 }, { date: "Wed", price: 1640 }, { date: "Thu", price: 1660 }, { date: "Fri", price: 1690 }, { date: "Sat", price: 1720 }, { date: "Sun", price: 1750 }], bestMarket: "Madanapalle Market" },
    "Tamil Nadu": { today: 1850, yesterday: 1810, trend: [{ date: "Mon", price: 1650 }, { date: "Tue", price: 1690 }, { date: "Wed", price: 1720 }, { date: "Thu", price: 1750 }, { date: "Fri", price: 1780 }, { date: "Sat", price: 1810 }, { date: "Sun", price: 1850 }], bestMarket: "Coimbatore APMC" },
  },
  Potato: {
    "Uttar Pradesh": { today: 1200, yesterday: 1180, trend: [{ date: "Mon", price: 1100 }, { date: "Tue", price: 1120 }, { date: "Wed", price: 1140 }, { date: "Thu", price: 1150 }, { date: "Fri", price: 1160 }, { date: "Sat", price: 1180 }, { date: "Sun", price: 1200 }], bestMarket: "Agra Mandi" },
    "West Bengal": { today: 1150, yesterday: 1130, trend: [{ date: "Mon", price: 1050 }, { date: "Tue", price: 1070 }, { date: "Wed", price: 1090 }, { date: "Thu", price: 1100 }, { date: "Fri", price: 1110 }, { date: "Sat", price: 1130 }, { date: "Sun", price: 1150 }], bestMarket: "Hooghly Market" },
    Punjab: { today: 1250, yesterday: 1220, trend: [{ date: "Mon", price: 1140 }, { date: "Tue", price: 1160 }, { date: "Wed", price: 1180 }, { date: "Thu", price: 1190 }, { date: "Fri", price: 1200 }, { date: "Sat", price: 1220 }, { date: "Sun", price: 1250 }], bestMarket: "Jalandhar Mandi" },
    Gujarat: { today: 1180, yesterday: 1160, trend: [{ date: "Mon", price: 1080 }, { date: "Tue", price: 1100 }, { date: "Wed", price: 1120 }, { date: "Thu", price: 1130 }, { date: "Fri", price: 1140 }, { date: "Sat", price: 1160 }, { date: "Sun", price: 1180 }], bestMarket: "Deesa APMC" },
    Bihar: { today: 1100, yesterday: 1080, trend: [{ date: "Mon", price: 1000 }, { date: "Tue", price: 1020 }, { date: "Wed", price: 1040 }, { date: "Thu", price: 1050 }, { date: "Fri", price: 1060 }, { date: "Sat", price: 1080 }, { date: "Sun", price: 1100 }], bestMarket: "Patna Mandi" },
  },
  Sugarcane: {
    "Uttar Pradesh": { today: 3500, yesterday: 3480, trend: [{ date: "Mon", price: 3400 }, { date: "Tue", price: 3420 }, { date: "Wed", price: 3440 }, { date: "Thu", price: 3450 }, { date: "Fri", price: 3460 }, { date: "Sat", price: 3480 }, { date: "Sun", price: 3500 }], bestMarket: "Muzaffarnagar Mandi" },
    Maharashtra: { today: 3200, yesterday: 3180, trend: [{ date: "Mon", price: 3100 }, { date: "Tue", price: 3120 }, { date: "Wed", price: 3140 }, { date: "Thu", price: 3150 }, { date: "Fri", price: 3160 }, { date: "Sat", price: 3180 }, { date: "Sun", price: 3200 }], bestMarket: "Kolhapur APMC" },
    Karnataka: { today: 3100, yesterday: 3080, trend: [{ date: "Mon", price: 3000 }, { date: "Tue", price: 3020 }, { date: "Wed", price: 3040 }, { date: "Thu", price: 3050 }, { date: "Fri", price: 3060 }, { date: "Sat", price: 3080 }, { date: "Sun", price: 3100 }], bestMarket: "Belgaum APMC" },
    Punjab: { today: 3400, yesterday: 3370, trend: [{ date: "Mon", price: 3300 }, { date: "Tue", price: 3320 }, { date: "Wed", price: 3340 }, { date: "Thu", price: 3350 }, { date: "Fri", price: 3360 }, { date: "Sat", price: 3370 }, { date: "Sun", price: 3400 }], bestMarket: "Phagwara Mandi" },
    Gujarat: { today: 3150, yesterday: 3130, trend: [{ date: "Mon", price: 3050 }, { date: "Tue", price: 3070 }, { date: "Wed", price: 3090 }, { date: "Thu", price: 3100 }, { date: "Fri", price: 3110 }, { date: "Sat", price: 3130 }, { date: "Sun", price: 3150 }], bestMarket: "Surat APMC" },
  },
};

const crops = Object.keys(priceData);

const MarketPrices = () => {
  const [crop, setCrop] = useState("");
  const [state, setState] = useState("");

  const states = crop ? Object.keys(priceData[crop] || {}) : [];
  const data = crop && state ? priceData[crop]?.[state] : null;
  const diff = data ? data.today - data.yesterday : 0;

  return (
    <DashboardLayout>
      <h1 className="font-heading text-3xl font-bold text-foreground mb-6">Live Market Prices</h1>

      <div className="bg-card border rounded-2xl p-6 mb-6 flex flex-wrap gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Select Crop</label>
          <select value={crop} onChange={(e) => { setCrop(e.target.value); setState(""); }} className="rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
            <option value="">Choose crop...</option>
            {crops.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Select State</label>
          <select value={state} onChange={(e) => setState(e.target.value)} className="rounded-lg border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" disabled={!crop}>
            <option value="">Choose state...</option>
            {states.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {data && (
        <>
          <div className="grid sm:grid-cols-4 gap-4 mb-6">
            <div className="bg-card border rounded-xl p-4">
              <p className="text-xs text-muted-foreground">Today's Price</p>
              <p className="text-2xl font-bold text-foreground">₹{data.today}/qtl</p>
            </div>
            <div className="bg-card border rounded-xl p-4">
              <p className="text-xs text-muted-foreground">Yesterday's Price</p>
              <p className="text-2xl font-bold text-foreground">₹{data.yesterday}/qtl</p>
            </div>
            <div className="bg-card border rounded-xl p-4">
              <p className="text-xs text-muted-foreground">Difference</p>
              <p className={`text-2xl font-bold ${diff >= 0 ? "text-green-600" : "text-red-600"}`}>
                {diff >= 0 ? "+" : ""}₹{diff}
              </p>
            </div>
            <div className="bg-card border rounded-xl p-4">
              <p className="text-xs text-muted-foreground">Best Market</p>
              <p className="text-lg font-bold text-foreground">{data.bestMarket}</p>
            </div>
          </div>

          <div className="bg-card border rounded-2xl p-6">
            <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Price Trend (Last 7 Days)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data.trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(80 15% 88%)" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="price" stroke="hsl(152 44% 18%)" strokeWidth={2} dot={{ fill: "hsl(152 44% 18%)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </DashboardLayout>
  );
};

export default MarketPrices;
