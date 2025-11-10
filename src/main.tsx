import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 text-gray-800">
        <Nav />
        <main className="max-w-3xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/apply" element={<ApplicationPage />} />
            <Route path="/review" element={<ReviewPage />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
