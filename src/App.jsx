import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import HealthTracking from "./pages/HealthTracking";
import Assessments from "./pages/Assessments";
import RoadToWellness from "./pages/RoadToWellness";
import Discover from "./pages/Discover";
import Community from "./pages/Community";
import Settings from "./pages/Settings";
import { ThemeProvider } from "./context/ThemeContext";
import { HealthProvider } from "./context/HealthContext";

export default function App() {
  return (
    <ThemeProvider>
      <HealthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tracking" element={<HealthTracking />} />
              <Route path="/assessments" element={<Assessments />} />
              <Route path="/wellness" element={<RoadToWellness />} />
              <Route path="/community" element={<Community />} />
              <Route path="/discover" element={<Discover />} />
              <Route path="/settings" element={<Settings />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </HealthProvider>
    </ThemeProvider>
  );
}
