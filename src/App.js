import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Lessons from "./pages/Lessons";
import Practice from "./pages/Practice";
import Tests from "./pages/Tests";
import Settings from "./pages/Settings";
import WeakKeyDetection from "./pages/WeakKeyDetection";
import FreehandPractice from "./pages/FreehandPractice";
const App = () => {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />
        <Route
  path="/weak-keys"
  element={<WeakKeyDetection />}
/>

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/lessons" element={<Lessons />} />
        <Route path="/practice" element={<Practice />} />
        <Route
  path="/freehand-practice"
  element={<FreehandPractice />}
/>
        <Route path="/tests" element={<Tests />} />
        <Route path="/settings" element={<Settings />} />

        <Route
          path="*"
          element={<h1>404 - Page Not Found</h1>}
        />
      </Routes>
    </div>
  );
};

export default App;
