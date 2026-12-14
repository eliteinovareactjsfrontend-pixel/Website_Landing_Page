import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/common/Header";
import Background from "./components/common/Background";
import HomePage from "./pages/HomePage";

// Temporary placeholder page. Replace each one with your real page component later.
const Page = ({ title }) => (
  <section className="mx-auto max-w-5xl px-6 py-20 text-white">
    <h2 className="text-3xl font-bold">{title}</h2>
  </section>
);

function App() {
  return (
    <BrowserRouter>
      {/* one common background for the whole site */}
      <Background />

       <div className="relative z-10">
        <Header />

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/website" element={<Page title="Website" />} />
            <Route path="/mobile-app" element={<Page title="Mobile App" />} />
            <Route path="/maintenance" element={<Page title="Maintenance" />} />
            <Route path="/website-maintenance" element={<Page title="Website Maintenance" />} />
            <Route path="/application-maintenance" element={<Page title="Application Maintenance" />} />
            <Route path="/technical-support" element={<Page title="Technical Support" />} />
            <Route path="/seo" element={<Page title="SEO" />} />
            <Route path="/about" element={<Page title="About Us" />} />
            <Route path="/blog" element={<Page title="Blog" />} />
            <Route path="/contact" element={<Page title="Contact Us" />} />
            <Route path="/privacy-policy" element={<Page title="Privacy Policy" />} />
            <Route path="*" element={<Page title="404 - Page Not Found" />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;