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
            
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;