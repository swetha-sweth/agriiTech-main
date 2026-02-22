import DashboardLayout from "@/components/DashboardLayout";
import { useState } from "react";
import { Cloud, Droplets, Wind, Thermometer, AlertTriangle, MapPin } from "lucide-react";

type CityWeather = {
  temp: number;
  feelsLike: number;
  humidity: number;
  wind: number;
  condition: string;
  rainAlert: string;
  forecast: { day: string; temp: number; icon: string; rain: string }[];
  suggestion: string;
};

const cityData: Record<string, CityWeather> = {
  Bangalore: {
    temp: 32, feelsLike: 35, humidity: 65, wind: 12, condition: "Partly Cloudy",
    rainAlert: "Heavy rainfall expected on Wednesday–Thursday. Delay sowing activities. Good time for harvesting if crops are mature.",
    forecast: [
      { day: "Mon", temp: 32, icon: "☀️", rain: "0%" }, { day: "Tue", temp: 30, icon: "⛅", rain: "20%" },
      { day: "Wed", temp: 28, icon: "🌧️", rain: "70%" }, { day: "Thu", temp: 27, icon: "🌧️", rain: "80%" },
      { day: "Fri", temp: 29, icon: "⛅", rain: "30%" }, { day: "Sat", temp: 31, icon: "☀️", rain: "10%" },
      { day: "Sun", temp: 33, icon: "☀️", rain: "5%" },
    ],
    suggestion: "Avoid sowing on Wed-Thu due to heavy rainfall. Best sowing window: Friday-Saturday. If rice paddy is mature, harvest before Wednesday.",
  },
  Mumbai: {
    temp: 34, feelsLike: 38, humidity: 78, wind: 18, condition: "Humid & Hazy",
    rainAlert: "Monsoon showers likely from Thursday. Prepare drainage channels. Cover harvested grain immediately.",
    forecast: [
      { day: "Mon", temp: 34, icon: "⛅", rain: "10%" }, { day: "Tue", temp: 33, icon: "⛅", rain: "15%" },
      { day: "Wed", temp: 32, icon: "🌦️", rain: "40%" }, { day: "Thu", temp: 30, icon: "🌧️", rain: "75%" },
      { day: "Fri", temp: 29, icon: "🌧️", rain: "85%" }, { day: "Sat", temp: 30, icon: "🌦️", rain: "50%" },
      { day: "Sun", temp: 31, icon: "⛅", rain: "25%" },
    ],
    suggestion: "Good window for sowing Mon-Wed before rains. Ensure proper drainage for existing crops. Harvest rice before Thursday rains.",
  },
  Delhi: {
    temp: 40, feelsLike: 44, humidity: 35, wind: 8, condition: "Hot & Sunny",
    rainAlert: "No rain expected this week. Ensure adequate irrigation for standing crops. Heat stress alert for livestock.",
    forecast: [
      { day: "Mon", temp: 40, icon: "☀️", rain: "0%" }, { day: "Tue", temp: 41, icon: "☀️", rain: "0%" },
      { day: "Wed", temp: 42, icon: "☀️", rain: "0%" }, { day: "Thu", temp: 39, icon: "⛅", rain: "5%" },
      { day: "Fri", temp: 38, icon: "⛅", rain: "10%" }, { day: "Sat", temp: 40, icon: "☀️", rain: "0%" },
      { day: "Sun", temp: 41, icon: "☀️", rain: "0%" },
    ],
    suggestion: "Irrigate crops early morning or late evening to reduce evaporation. Mulch around crops to retain moisture. Avoid transplanting during peak heat.",
  },
  Chennai: {
    temp: 36, feelsLike: 40, humidity: 72, wind: 15, condition: "Hot & Humid",
    rainAlert: "Coastal winds may bring scattered showers on Friday. Secure loose structures and cover drying produce.",
    forecast: [
      { day: "Mon", temp: 36, icon: "☀️", rain: "5%" }, { day: "Tue", temp: 35, icon: "☀️", rain: "5%" },
      { day: "Wed", temp: 34, icon: "⛅", rain: "15%" }, { day: "Thu", temp: 33, icon: "⛅", rain: "20%" },
      { day: "Fri", temp: 31, icon: "🌦️", rain: "55%" }, { day: "Sat", temp: 32, icon: "⛅", rain: "30%" },
      { day: "Sun", temp: 34, icon: "☀️", rain: "10%" },
    ],
    suggestion: "Ideal sowing period Mon-Thu. Prepare for light rains on Friday. Good conditions for paddy transplanting early this week.",
  },
  Hyderabad: {
    temp: 37, feelsLike: 39, humidity: 45, wind: 10, condition: "Clear Sky",
    rainAlert: "Dry spell continues. Groundwater levels low. Plan irrigation carefully and prioritize water-efficient crops.",
    forecast: [
      { day: "Mon", temp: 37, icon: "☀️", rain: "0%" }, { day: "Tue", temp: 38, icon: "☀️", rain: "0%" },
      { day: "Wed", temp: 36, icon: "☀️", rain: "5%" }, { day: "Thu", temp: 35, icon: "⛅", rain: "10%" },
      { day: "Fri", temp: 34, icon: "⛅", rain: "15%" }, { day: "Sat", temp: 36, icon: "☀️", rain: "5%" },
      { day: "Sun", temp: 37, icon: "☀️", rain: "0%" },
    ],
    suggestion: "Dry conditions — use drip irrigation. Good time for sowing millets and sorghum. Avoid water-heavy crops like paddy.",
  },
  Kolkata: {
    temp: 33, feelsLike: 37, humidity: 80, wind: 14, condition: "Overcast",
    rainAlert: "Thunderstorms expected Tuesday-Wednesday. Secure nursery beds and postpone fertilizer application.",
    forecast: [
      { day: "Mon", temp: 33, icon: "⛅", rain: "20%" }, { day: "Tue", temp: 30, icon: "⛈️", rain: "80%" },
      { day: "Wed", temp: 29, icon: "🌧️", rain: "70%" }, { day: "Thu", temp: 31, icon: "🌦️", rain: "40%" },
      { day: "Fri", temp: 32, icon: "⛅", rain: "20%" }, { day: "Sat", temp: 33, icon: "☀️", rain: "10%" },
      { day: "Sun", temp: 34, icon: "☀️", rain: "5%" },
    ],
    suggestion: "Delay sowing until Thursday. Harvest jute if mature before Tuesday storms. Best sowing window: Friday-Sunday.",
  },
  Jaipur: {
    temp: 42, feelsLike: 45, humidity: 20, wind: 6, condition: "Extremely Hot",
    rainAlert: "No rainfall expected. Extreme heat advisory — protect workers and animals. Desert conditions persist.",
    forecast: [
      { day: "Mon", temp: 42, icon: "☀️", rain: "0%" }, { day: "Tue", temp: 43, icon: "☀️", rain: "0%" },
      { day: "Wed", temp: 41, icon: "☀️", rain: "0%" }, { day: "Thu", temp: 44, icon: "☀️", rain: "0%" },
      { day: "Fri", temp: 42, icon: "☀️", rain: "0%" }, { day: "Sat", temp: 41, icon: "⛅", rain: "5%" },
      { day: "Sun", temp: 40, icon: "⛅", rain: "10%" },
    ],
    suggestion: "Only drought-resistant crops viable. Use shade nets for vegetable nurseries. Irrigate twice daily in early morning and late evening.",
  },
  Lucknow: {
    temp: 38, feelsLike: 41, humidity: 50, wind: 9, condition: "Warm & Partly Cloudy",
    rainAlert: "Light pre-monsoon showers possible on weekend. Good opportunity for wheat harvesting this week.",
    forecast: [
      { day: "Mon", temp: 38, icon: "☀️", rain: "0%" }, { day: "Tue", temp: 37, icon: "⛅", rain: "10%" },
      { day: "Wed", temp: 36, icon: "⛅", rain: "15%" }, { day: "Thu", temp: 35, icon: "⛅", rain: "20%" },
      { day: "Fri", temp: 34, icon: "🌦️", rain: "35%" }, { day: "Sat", temp: 33, icon: "🌦️", rain: "45%" },
      { day: "Sun", temp: 34, icon: "⛅", rain: "25%" },
    ],
    suggestion: "Complete wheat harvesting by Thursday. Prepare fields for kharif season. Good time to apply basal fertilizer before weekend rains.",
  },
  Pune: {
    temp: 35, feelsLike: 37, humidity: 55, wind: 11, condition: "Warm & Clear",
    rainAlert: "Pre-monsoon activity building. Scattered showers possible from Friday. Prepare nursery beds for transplanting.",
    forecast: [
      { day: "Mon", temp: 35, icon: "☀️", rain: "5%" }, { day: "Tue", temp: 34, icon: "☀️", rain: "5%" },
      { day: "Wed", temp: 33, icon: "⛅", rain: "15%" }, { day: "Thu", temp: 32, icon: "⛅", rain: "25%" },
      { day: "Fri", temp: 30, icon: "🌦️", rain: "50%" }, { day: "Sat", temp: 29, icon: "🌧️", rain: "60%" },
      { day: "Sun", temp: 31, icon: "⛅", rain: "30%" },
    ],
    suggestion: "Sow early-maturing vegetables Mon-Wed. Weekend rains favorable for transplanting paddy. Prepare bunds and channels.",
  },
  Ahmedabad: {
    temp: 41, feelsLike: 43, humidity: 30, wind: 7, condition: "Hot & Dry",
    rainAlert: "Dry conditions expected all week. Conserve water and use mulching to reduce soil moisture loss.",
    forecast: [
      { day: "Mon", temp: 41, icon: "☀️", rain: "0%" }, { day: "Tue", temp: 42, icon: "☀️", rain: "0%" },
      { day: "Wed", temp: 40, icon: "☀️", rain: "0%" }, { day: "Thu", temp: 41, icon: "☀️", rain: "0%" },
      { day: "Fri", temp: 39, icon: "⛅", rain: "5%" }, { day: "Sat", temp: 40, icon: "☀️", rain: "0%" },
      { day: "Sun", temp: 41, icon: "☀️", rain: "0%" },
    ],
    suggestion: "Focus on groundnut and castor — heat tolerant. Use drip irrigation. Avoid sowing water-intensive crops until monsoon arrives.",
  },
};

const cities = Object.keys(cityData);

const WeatherDashboard = () => {
  const [selectedCity, setSelectedCity] = useState("Bangalore");
  const data = cityData[selectedCity];

  return (
    <DashboardLayout>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-heading text-3xl font-bold text-foreground">Weather Dashboard</h1>
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary" />
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="rounded-lg border bg-background px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {cities.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Current weather */}
      <div className="bg-card border rounded-2xl p-6 mb-6">
        <div className="flex flex-wrap items-center gap-8">
          <div>
            <p className="text-sm text-muted-foreground">Current Weather • {selectedCity}</p>
            <p className="text-5xl font-heading font-bold text-foreground mt-2">{data.temp}°C</p>
            <p className="text-muted-foreground mt-1">{data.condition}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 flex-1">
            <div className="bg-muted rounded-xl p-4 text-center">
              <Droplets className="h-5 w-5 text-blue-500 mx-auto mb-1" />
              <p className="text-xs text-muted-foreground">Humidity</p>
              <p className="font-semibold text-foreground">{data.humidity}%</p>
            </div>
            <div className="bg-muted rounded-xl p-4 text-center">
              <Wind className="h-5 w-5 text-sky-500 mx-auto mb-1" />
              <p className="text-xs text-muted-foreground">Wind</p>
              <p className="font-semibold text-foreground">{data.wind} km/h</p>
            </div>
            <div className="bg-muted rounded-xl p-4 text-center">
              <Thermometer className="h-5 w-5 text-orange-500 mx-auto mb-1" />
              <p className="text-xs text-muted-foreground">Feels Like</p>
              <p className="font-semibold text-foreground">{data.feelsLike}°C</p>
            </div>
          </div>
        </div>
      </div>

      {/* Rain Alert */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
        <div>
          <p className="font-semibold text-amber-800">Rain Alert</p>
          <p className="text-sm text-amber-700">{data.rainAlert}</p>
        </div>
      </div>

      {/* 7-day forecast */}
      <h2 className="font-heading text-xl font-semibold text-foreground mb-4">7-Day Forecast</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {data.forecast.map((d) => (
          <div key={d.day} className="bg-card border rounded-xl p-4 text-center">
            <p className="text-sm font-medium text-muted-foreground">{d.day}</p>
            <p className="text-2xl my-2">{d.icon}</p>
            <p className="text-lg font-semibold text-foreground">{d.temp}°C</p>
            <p className="text-xs text-muted-foreground">Rain: {d.rain}</p>
          </div>
        ))}
      </div>

      {/* Sowing suggestion */}
      <div className="bg-secondary rounded-2xl p-6 mt-6">
        <h3 className="font-heading text-lg font-semibold text-secondary-foreground">Sowing & Harvesting Suggestion</h3>
        <p className="text-sm text-muted-foreground mt-2">{data.suggestion}</p>
      </div>
    </DashboardLayout>
  );
};

export default WeatherDashboard;
