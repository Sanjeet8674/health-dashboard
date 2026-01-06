import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function DarkToggle() {
  const { dark, setDark } = useContext(ThemeContext);
  return (
    <button onClick={() => setDark(!dark)}
      className="px-4 py-2 rounded-full bg-indigo-600 text-white">
      {dark ? "☀ Light" : "🌙 Dark"}
    </button>
  );
}
