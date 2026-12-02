import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { UniverseProvider } from "./context/UniverseContext";
import { AppLayout } from "./components/AppLayout";
import { WelcomePage } from "./pages/WelcomePage";
import { DashboardPage } from "./pages/DashboardPage";
import { ArcadePage } from "./pages/ArcadePage";
import { MemoriesPage } from "./pages/MemoriesPage";
import { SchoolDaysPage } from "./pages/SchoolDaysPage";
import { RewardsPage } from "./pages/RewardsPage";
import { LetterPage } from "./pages/LetterPage";
import { SurprisePage } from "./pages/SurprisePage";

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <UniverseProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route
              path="/home"
              element={
                <AppLayout>
                  <DashboardPage />
                </AppLayout>
              }
            />
            <Route
              path="/arcade"
              element={
                <AppLayout>
                  <ArcadePage />
                </AppLayout>
              }
            />
            <Route
              path="/memories"
              element={
                <AppLayout>
                  <MemoriesPage />
                </AppLayout>
              }
            />
            <Route
              path="/school-days"
              element={
                <AppLayout>
                  <SchoolDaysPage />
                </AppLayout>
              }
            />
            <Route
              path="/rewards"
              element={
                <AppLayout>
                  <RewardsPage />
                </AppLayout>
              }
            />
            <Route
              path="/letter"
              element={
                <AppLayout>
                  <LetterPage />
                </AppLayout>
              }
            />
            <Route
              path="/surprise"
              element={
                <AppLayout>
                  <SurprisePage />
                </AppLayout>
              }
            />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </BrowserRouter>
      </UniverseProvider>
    </MotionConfig>
  );
}

export default App;
