import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Generate from "./pages/Generate";
import Library from "./pages/Library";

export default function App() {
  const [activePage, setActivePage] = useState("generate");

  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const [history, setHistory] = useState([]);

  // load history once
  useEffect(() => {
    const saved = localStorage.getItem("imageHistory");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  // save history
  useEffect(() => {
    localStorage.setItem("imageHistory", JSON.stringify(history));
  }, [history]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#020617] to-black text-white flex p-6 gap-6">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {activePage === "home" && <Home />}

      {activePage === "generate" && (
        <Generate
          loading={loading}
          image={image}
          setLoading={setLoading}
          setImage={setImage}
          setHistory={setHistory}
        />
      )}

      {activePage === "library" && (
        <Library
          history={history}
          setImage={setImage}
          setActivePage={setActivePage}
        />
      )}
    </div>
  );
}
