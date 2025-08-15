import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import NotFound from "./components/NotFound";
import PackDetail from "./pages/PackDetail";
import ErrorBoundary from "./components/ErrorBoundary";
import FAQ from "./pages/FAQ";
import Sold from "./pages/Sold";

export default function App() {
  return (
    <ErrorBoundary>
      <Header />
      <main className="container-fluid my-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/packs/:id" element={<PackDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/sold" element={<Sold />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </ErrorBoundary>
  );
}
