import React, { useState } from "react";
import { AppProvider, useApp } from "./contexts/AppContext";
import { Login } from "./components/Login";
import { Navbar } from "./components/Navbar";
import { Dashboard } from "./components/Dashboard";
import { Training } from "./components/Training";
import { Gallery } from "./components/Gallery";
import { Admin } from "./components/Admin";
import { Settings } from "./components/Settings";

// Novos componentes mock
import ExerciseAdmin from "src/features/exercises/ExerciseAdmin";
import Carousel from "src/features/gallery/Carousel";
import Calendar from "src/features/calendar/Calendar";
import Notifications from "src/features/notifications/Notifications";
import WorkoutStart from "src/features/workout/WorkoutStart";
import PlayerStats from "src/features/stats/PlayerStats";

function AppContent() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { currentTheme, isLoggedIn } = useApp();

  if (!isLoggedIn) {
    return <Login />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <Dashboard />

            {/* Exercícios e Carrossel */}
            <div className="grid md:grid-cols-2 gap-6">
              <ExerciseAdmin />
              <Carousel />
            </div>

            {/* Calendário e Notificações */}
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <Calendar />
              <Notifications />
            </div>

            {/* Workout e Estatísticas */}
            <div className="mt-6">
              <WorkoutStart />
            </div>
            <div className="mt-6">
              <PlayerStats />
            </div>
          </div>
        );
      case "training":
        return <Training />;
      case "gallery":
        return <Gallery />;
      case "admin":
        return <Admin />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${
        currentTheme?.colors.background || "from-gray-50 to-gray-100"
      } transition-all duration-500`}
    >
      <div className="container mx-auto px-4 py-8">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main>{renderContent()}</main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
