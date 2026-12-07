import React, { useEffect } from "react";
import { Outlet } from "react-router";
import { useAppSelector } from "../store";
import { selectIsDark } from "../store/slices/themeSlice";

export const MainLayout: React.FC = () => {
  const isDark = useAppSelector(selectIsDark);

  useEffect(() => {
    const root = document.getElementById("root");
    if (root) {
      root.classList.toggle("dark", isDark);
    }
  }, [isDark]);

  return (
    <main className="min-h-screen p-8 bg-bg text-text-primary font-sans transition-colors duration-200">
      <Outlet />
    </main>
  );
};

export default MainLayout;
