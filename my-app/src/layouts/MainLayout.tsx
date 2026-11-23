import React, { useEffect } from "react";
import { Outlet } from "react-router";
import { useAppSelector } from "../store";
import { selectIsDark } from "../store/slices/themeSlice";

export const MainLayout: React.FC = () => {
  const isDark = useAppSelector(selectIsDark);

  useEffect(() => {
    const root = document.getElementById("root");
    if (root) {
      if (isDark) {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    }
  }, [isDark]);

  return (
    <main
      className={`min-h-screen p-8 transition-colors duration-200 ${
        isDark ? "dark bg-slate-950 text-slate-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      <Outlet />
    </main>
  );
};

export default MainLayout;
