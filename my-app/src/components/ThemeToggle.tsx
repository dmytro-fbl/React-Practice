import { Sun, Moon } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store";
import { toggleTheme, selectIsDark } from "../store/slices/themeSlice";
import { Button } from "../ui";

export function ThemeToggle() {
  const isDark = useAppSelector(selectIsDark);
  const dispatch = useAppDispatch();

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={() => dispatch(toggleTheme())}
    >
      {isDark ? (
        <>
          <Sun className="w-3.5 h-3.5 text-yellow-400" />
          <span>Світла тема</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-text-muted" />
          <span>Темна тема</span>
        </>
      )}
    </Button>
  );
}
