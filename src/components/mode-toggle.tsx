import { useTheme } from "@/components/theme-provider";
import {
  ThemeToggleButton,
  useThemeTransition,
} from "@/components/ui/shadcn-io/theme-toggle-button";

export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const { startTransition } = useThemeTransition();

  const currentTheme =
    theme === "system" ? "light" : (theme as "light" | "dark");
  const handleThemeToggle = () => {
    const newTheme = currentTheme === "light" ? "dark" : "light";
    startTransition(() => {
      setTheme(newTheme);
    });
  };

  return (
    <ThemeToggleButton
      theme={currentTheme}
      onClick={handleThemeToggle}
      variant='circle-blur'
      start='top-right'
    />
  );
}
