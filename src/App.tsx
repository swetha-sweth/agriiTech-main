import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import WeatherDashboard from "./pages/WeatherDashboard";
import CropDisease from "./pages/CropDisease";
import MarketPrices from "./pages/MarketPrices";
import ProfitCalculator from "./pages/ProfitCalculator";
import FertilizerRecommendation from "./pages/FertilizerRecommendation";
import GovernmentSchemes from "./pages/GovernmentSchemes";
import SustainableTips from "./pages/SustainableTips";
import Profile from "./pages/Profile";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/weather" element={<WeatherDashboard />} />
          <Route path="/dashboard/crop-disease" element={<CropDisease />} />
          <Route path="/dashboard/market-prices" element={<MarketPrices />} />
          <Route path="/dashboard/profit-calculator" element={<ProfitCalculator />} />
          <Route path="/dashboard/fertilizer" element={<FertilizerRecommendation />} />
          <Route path="/dashboard/schemes" element={<GovernmentSchemes />} />
          <Route path="/dashboard/sustainable" element={<SustainableTips />} />
          <Route path="/dashboard/profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
