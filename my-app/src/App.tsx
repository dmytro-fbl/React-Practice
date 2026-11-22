import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { DashboardPage } from "./pages/DashboardPage";
import { TrackDetailPage } from "./pages/TrackDetailPage";
import { useAppSelector } from "./store";
import { FavoritesPage } from "./pages/FavoritesPage";


export const App: React.FC = () => {
  const isDark = useAppSelector((state) => state.theme.isDark);
  return (
    <BrowserRouter>
      <main
        className={`min-h-screen p-8 transition-colors duration-200 ${isDark ? "dark bg-slate-950 text-slate-100" : "bg-gray-50 text-gray-900"
          }`}
      >
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/track/:id" element={<TrackDetailPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="*" element={<Navigate to="/" replace />}/>
        </Routes>
      </main>
    </BrowserRouter>
  );
};
export default App;