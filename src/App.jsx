import { Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import HomePage from "@/pages/HomePage";
import SearchPage from "@/pages/SearchPage";
import PricingPage from "@/pages/PricingPage";
import PropertyPage from "@/pages/PropertyPage";
import NotFoundPage from "@/pages/NotFoundPage";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/property/:id" element={<PropertyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Toaster richColors position="top-center" />
    </>
  );
}
