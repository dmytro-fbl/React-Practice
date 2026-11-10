import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { DashboardPage } from "./pages/DashboardPage";
import { TrackDetailPage } from "./pages/TrackDetailPage";
import { useTheme } from "./hooks/useTheme";


export const App: React.FC = () => {
  const { isDark } = useTheme();
  return (
    <BrowserRouter>
      <main
        className={`min-h-screen p-8 transition-colors duration-200 ${isDark ? "dark bg-slate-950 text-slate-100" : "bg-gray-50 text-gray-900"
          }`}
      >
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/track/:id" element={<TrackDetailPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
};
export default App;