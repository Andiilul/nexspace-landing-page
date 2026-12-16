import { Routes, Route } from "react-router";

import LandingPage from "@/pages/LandingPage";

import "./App.css";
import ReleasePage from "@/pages/ReleasePage";
import NotFoundPage from "@/pages/_NotFoundPage";
import PalettePage from "@/pages/PalettePage";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/releases" element={<ReleasePage />} />
        <Route path="/palette" element={<PalettePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;