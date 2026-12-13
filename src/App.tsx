import { Routes, Route } from "react-router";

import LandingPage from "@/pages/LandingPage";

import "./App.css";
import PalettePage from "@/pages/PalettePage";
import ReleasePage from "@/pages/ReleasePage";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/releases" element={<ReleasePage />} />
        <Route path="/palette" element={<PalettePage />} />
      </Routes>
    </>
  );
}

export default App;